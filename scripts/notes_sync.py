# Generates AI study notes (papers/notes/index.json + papers/notes/<id>.json)
# for ALL courses & levels defined in index.html.
# Needs GitHub secret GEMINI_API_KEY (and Node.js in CI to read syllabus from index.html).
import hashlib, json, os, re, subprocess, sys, time, urllib.error, urllib.request

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
INDEX_HTML = os.path.join(ROOT, "index.html")
NOTES_DIR = os.path.join(ROOT, "papers", "notes")
INDEX_JSON = os.path.join(NOTES_DIR, "index.json")

KEY = os.environ.get("GEMINI_API_KEY", "").strip()
BASE = os.environ.get("GEMINI_BASE", "https://generativelanguage.googleapis.com")
FILTER_COURSE = (os.environ.get("NOTES_COURSE", "all") or "all").strip().lower()
FORCE_REBUILD = (os.environ.get("NOTES_FORCE", "false") or "").strip().lower() in ("1", "true", "yes")
MAX_NOTES = int(os.environ.get("NOTES_MAX", "40") or "40")
MAX_SECONDS = int(os.environ.get("NOTES_MAX_SECONDS", "2700") or "2700")
T0 = time.time()

MODELS = []
QUOTA = {"v": False}
FATAL = {"v": False, "ok": False}


def say(*a):
    print(*a, flush=True)


def pick_models():
    """Discover usable Gemini flash models via ListModels (model names change over time)."""
    names = []
    try:
        with urllib.request.urlopen("%s/v1beta/models?key=%s&pageSize=200" % (BASE, KEY), timeout=60) as r:
            j = json.loads(r.read().decode("utf-8", "ignore"))
        for m in j.get("models", []):
            n = (m.get("name") or "").replace("models/", "")
            if "generateContent" not in (m.get("supportedGenerationMethods") or []):
                continue
            if "flash" not in n or any(b in n for b in ("image", "tts", "live", "audio", "embed", "robotics", "computer", "-8b", "thinking")):
                continue
            names.append(n)
    except Exception as e:
        say("model list failed:", str(e)[:140])

    def sort_key(n):
        v = re.search(r"(\d+(?:\.\d+)?)", n)
        return (-(float(v.group(1)) if v else 0), "lite" in n, "preview" in n or "exp" in n, n)

    env_model = os.environ.get("AI_MODEL", "").strip()
    out = ([env_model] if env_model else []) + ["gemini-flash-latest"] + sorted(set(names), key=sort_key)[:5]
    seen = []
    for m in out:
        if m and m not in seen:
            seen.append(m)
    return seen


def extract_syllabus_from_html():
    """Use Node to read COURSES, PAPERS, LEVELS, SYL, SUB directly from index.html."""
    js = r"""
const fs = require('fs');
const html = fs.readFileSync(process.argv[1], 'utf8');
const m = html.match(/<script>([\s\S]*?)<\/script>/i);
if (!m) throw new Error('No script tag in index.html');
const s = m[1];
const b1 = s.slice(s.indexOf('var COURSES={'), s.indexOf('var I18N='));
const b2 = s.slice(s.indexOf('var SUB={'), s.indexOf('function mkCh('));
if (!b1 || !b2) throw new Error('Could not locate syllabus blocks in index.html');
const data = new Function(b1 + '\n' + b2 + '\nreturn {COURSES,PAPERS,LEVELS,SYL,SUB};')();
process.stdout.write(JSON.stringify(data));
"""
    res = subprocess.run(["node", "-e", js, INDEX_HTML], capture_output=True, text=True, encoding="utf-8", check=True)
    return json.loads(res.stdout)


def make_id(paper_key, level, chapter, unit):
    raw = "%s|%s|%s|%s" % (paper_key, level, chapter, unit)
    h = hashlib.sha256(raw.encode("utf-8")).hexdigest()[:8]
    slug = re.sub(r"[^a-z0-9]+", "-", ("%s-%s" % (paper_key, unit or chapter)).lower()).strip("-")
    slug = slug[:48].strip("-") or "note"
    return "%s-%s" % (slug, h)


def make_sig(item):
    raw = "|".join([
        item["courseId"], item["level"], item["course"],
        item["paperKey"], item["paper"], item["chapter"], item["unit"]
    ])
    return hashlib.sha256(raw.encode("utf-8")).hexdigest()[:12]


def build_catalog(data):
    """Build ordered list of all syllabus units across all courses, round-robin interleaved by course."""
    courses = data.get("COURSES", {})
    levels = data.get("LEVELS", {})
    papers = data.get("PAPERS", {})
    syl = data.get("SYL", {})
    sub = data.get("SUB", {})

    per_course = {}
    seen_keys = set()
    # Priority order for course creation; round-robin picks 1 from each active course per cycle
    course_order = [cid for cid in ["ca", "cs", "cma", "school", "med_eng", "gov", "college"] if cid in courses]
    for cid in courses:
        if cid not in course_order:
            course_order.append(cid)

    for cid in course_order:
        if FILTER_COURSE != "all" and cid != FILTER_COURSE:
            continue
        c = courses[cid]
        items = []
        for lid in c.get("levels", []):
            L = levels.get(lid)
            if not L:
                continue
            lvl_name = L.get("name", lid)
            # Keep CA level strings compatible with legacy viewNT ("Foundation", "Intermediate", "Final")
            disp_course = {"foundation": "Foundation", "inter": "Intermediate", "final": "Final"}.get(lid, lvl_name) if cid == "ca" else lvl_name
            for g in L.get("groups", {}).values():
                for pk in g.get("p", []):
                    p_info = papers.get(pk, {})
                    p_short = p_info.get("short") or pk
                    p_name = p_info.get("n") or pk
                    if cid == "ca" and re.match(r"^P\d+$", p_short):
                        disp_paper = "Paper %s: %s" % (p_short[1:], p_name)
                    else:
                        disp_paper = "%s %s" % (p_short, p_name) if p_short != p_name else p_name
                    ch_list = syl.get(pk, [])
                    for ch_entry in ch_list:
                        ch_name = ch_entry if isinstance(ch_entry, str) else (ch_entry.get("name") or "")
                        if not ch_name:
                            continue
                        sub_units = sub.get(ch_name)
                        units = sub_units if sub_units else [ch_name]
                        for u in units:
                            dedup = (cid, lid, pk, ch_name, u)
                            if dedup in seen_keys:
                                continue
                            seen_keys.add(dedup)
                            item = {
                                "id": make_id(pk, lid, ch_name, u),
                                "courseId": cid,
                                "courseName": c.get("name", cid),
                                "level": lid,
                                "course": disp_course,
                                "paperKey": pk,
                                "paper": disp_paper,
                                "chapter": ch_name,
                                "unit": u,
                            }
                            item["sig"] = make_sig(item)
                            items.append(item)
        if items:
            per_course[cid] = items

    # Interleave courses round-robin so every stream gets notes incrementally in each run
    interleaved = []
    idx = 0
    while True:
        added = False
        for cid in course_order:
            lst = per_course.get(cid)
            if lst and idx < len(lst):
                interleaved.append(lst[idx])
                added = True
        if not added:
            break
        idx += 1
    return interleaved


def jload(path, default):
    try:
        with open(path, "r", encoding="utf-8") as f:
            return json.load(f)
    except Exception:
        return default


def jsave(path, obj):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    tmp = path + ".tmp"
    with open(tmp, "w", encoding="utf-8") as f:
        json.dump(obj, f, ensure_ascii=False, separators=(",", ":"))
    os.replace(tmp, path)


def build_prompt(item):
    is_sub = item["unit"] != item["chapter"]
    topic_label = ("%s (%s)" % (item["unit"], item["chapter"])) if is_sub else item["chapter"]
    return (
        "You are an expert teacher creating clear, zero-to-hero study notes for Indian students.\n"
        "Course: %s | Level: %s | Subject: %s\n"
        "Chapter/Unit: %s\n\n"
        "Write simple, accurate, exam-oriented study notes. Output ONLY valid JSON (no markdown, no intro text) "
        "matching this exact schema:\n"
        '{"note":"1-line chapter summary",'
        '"topics":[{"id":"t1","title":"Short topic heading","section":"Section/Act/Formula/Chapter ref or empty string",'
        '"explain":["Simple point 1 (easy words)","Simple point 2","Simple point 3"],'
        '"flow":{"title":"Step-by-step flow","steps":["Step 1","Step 2","Step 3"]},'
        '"example":"One concrete short example or numerical",'
        '"remember":["Key exam point 1","Key exam point 2"],'
        '"mistakes":["Common student mistake to avoid"],'
        '"quiz":[{"q":"Short practice MCQ?","o":["Option A","Option B","Option C","Option D"],"a":0,"why":"1-line reason"}]}]}\n'
        "Rules: 3 to 5 topics covering all core concepts; explain in plain English; keep quiz options distinct (4 options, a in 0..3)."
    ) % (item["courseName"], item["course"], item["paper"], topic_label)


def call_gemini(prompt):
    last = ""
    soft = False
    got429 = False
    for m in MODELS:
        body = {
            "contents": [{"role": "user", "parts": [{"text": prompt}]}],
            "generationConfig": {
                "temperature": 0.25,
                "maxOutputTokens": 8192,
                "responseMimeType": "application/json",
            },
        }
        data = json.dumps(body).encode("utf-8")
        for attempt in range(2):
            try:
                req = urllib.request.Request(
                    "%s/v1beta/models/%s:generateContent?key=%s" % (BASE, m, KEY),
                    data=data,
                    headers={"Content-Type": "application/json"},
                )
                with urllib.request.urlopen(req, timeout=180) as r:
                    j = json.loads(r.read().decode("utf-8", "ignore"))
                parts = ((j.get("candidates") or [{}])[0].get("content") or {}).get("parts") or []
                txt = "".join(p.get("text", "") for p in parts)
                if txt.strip():
                    FATAL["ok"] = True
                    return txt
                last = "empty response"
                break
            except urllib.error.HTTPError as e:
                msg = re.sub(r"\s+", " ", e.read().decode("utf-8", "ignore"))[:240]
                last = "[%s] HTTP %s %s" % (m, e.code, msg)
                say("  try", m, "->", last[-140:])
                if e.code not in (401, 403, 404):
                    soft = True
                if e.code == 429:
                    got429 = True
                    if attempt == 0:
                        time.sleep(20)
                        continue
                    break
                if e.code in (403, 404):
                    break
                time.sleep(4)
            except Exception as e:
                last = str(e)[:140]
                soft = True
                time.sleep(4)
    say("  AI failed:", last)
    if got429:
        QUOTA["v"] = True
    if not soft and not FATAL["ok"]:
        FATAL["v"] = True
    return None


def normalize_note(raw, item):
    t = raw.strip()
    t = re.sub(r"^```(?:json)?|```$", "", t, flags=re.M).strip()
    try:
        obj = json.loads(t)
    except Exception:
        i, j = t.find("{"), t.rfind("}")
        if i < 0 or j <= i:
            return None
        try:
            obj = json.loads(t[i:j + 1])
        except Exception:
            return None
    if not isinstance(obj, dict) or not isinstance(obj.get("topics"), list) or not obj["topics"]:
        return None

    topics = []
    for idx, tp in enumerate(obj["topics"]):
        if not isinstance(tp, dict):
            continue
        title = str(tp.get("title") or "").strip()
        if not title:
            continue
        ex = tp.get("explain")
        if isinstance(ex, list):
            explain = [str(x).strip() for x in ex if str(x).strip()]
        elif ex:
            explain = [str(ex).strip()]
        else:
            explain = []
        if not explain:
            continue
        fl = tp.get("flow")
        flow = None
        if isinstance(fl, dict) and isinstance(fl.get("steps"), list):
            steps = [str(x).strip() for x in fl["steps"] if str(x).strip()]
            if steps:
                flow = {"title": str(fl.get("title") or "Concept flow").strip(), "steps": steps}
        elif isinstance(fl, list):
            steps = [str(x).strip() for x in fl if str(x).strip()]
            if steps:
                flow = {"title": "Concept flow", "steps": steps}
        rem = [str(x).strip() for x in (tp.get("remember") or []) if str(x).strip()] if isinstance(tp.get("remember"), list) else []
        mis = [str(x).strip() for x in (tp.get("mistakes") or []) if str(x).strip()] if isinstance(tp.get("mistakes"), list) else []
        quiz = []
        if isinstance(tp.get("quiz"), list):
            for q in tp["quiz"]:
                if not isinstance(q, dict):
                    continue
                qq = str(q.get("q") or "").strip()
                opts = [str(o).strip() for o in (q.get("o") or []) if str(o).strip()]
                if not qq or len(opts) < 2:
                    continue
                try:
                    ans = int(q.get("a", 0))
                except Exception:
                    ans = 0
                if ans < 0 or ans >= len(opts):
                    ans = 0
                quiz.append({"q": qq, "o": opts[:4], "a": ans, "why": str(q.get("why") or "").strip()})
        topics.append({
            "id": str(tp.get("id") or ("t%d" % (idx + 1))),
            "title": title,
            "section": str(tp.get("section") or "").strip(),
            "explain": explain,
            "flow": flow,
            "example": str(tp.get("example") or "").strip(),
            "remember": rem,
            "mistakes": mis,
            "quiz": quiz,
        })
    if not topics:
        return None
    return {
        "id": item["id"],
        "courseId": item["courseId"],
        "level": item["level"],
        "course": item["course"],
        "paperKey": item["paperKey"],
        "paper": item["paper"],
        "chapter": item["chapter"],
        "unit": item["unit"],
        "sig": item["sig"],
        "note": str(obj.get("note") or ("Simple exam-oriented notes for " + item["unit"])).strip(),
        "topics": topics,
    }


def main():
    os.makedirs(NOTES_DIR, exist_ok=True)
    data = extract_syllabus_from_html()
    catalog = build_catalog(data)
    say("Syllabus units across scope (%s): %d" % (FILTER_COURSE, len(catalog)))

    existing = jload(INDEX_JSON, [])
    if not isinstance(existing, list):
        existing = []

    by_id = {}
    by_legacy = {}
    for entry in existing:
        if not isinstance(entry, dict) or not entry.get("id"):
            continue
        eid = entry["id"]
        by_id[eid] = entry
        lk = (entry.get("course", ""), entry.get("paper", ""), entry.get("chapter", ""), entry.get("unit", ""))
        by_legacy[lk] = entry

    valid_sigs = {item["sig"]: item for item in catalog}
    valid_legacy = {(it["course"], it["paper"], it["chapter"], it["unit"]): it for it in catalog}

    # Preserve existing notes that still match syllabus; detect missing or outdated ones
    todo = []
    final_index = {}
    for entry in existing:
        if not isinstance(entry, dict) or not entry.get("id"):
            continue
        eid = entry["id"]
        note_path = os.path.join(NOTES_DIR, eid + ".json")
        if not os.path.isfile(note_path):
            continue
        # Keep non-filtered entries untouched when running with a course filter
        if FILTER_COURSE != "all" and entry.get("courseId") and entry.get("courseId") != FILTER_COURSE:
            final_index[eid] = entry
            continue
        sig = entry.get("sig")
        lk = (entry.get("course", ""), entry.get("paper", ""), entry.get("chapter", ""), entry.get("unit", ""))
        if sig and sig in valid_sigs:
            final_index[eid] = entry
        elif not sig and lk in valid_legacy:
            # Upgrade legacy index entry with courseId/level/paperKey/sig without regenerating
            m = valid_legacy[lk]
            entry["courseId"] = m["courseId"]
            entry["level"] = m["level"]
            entry["paperKey"] = m["paperKey"]
            entry["sig"] = m["sig"]
            final_index[eid] = entry
        elif not entry.get("courseId"):
            # Unmapped legacy CA file (preserve so existing CA notes never break)
            final_index[eid] = entry

    for item in catalog:
        lk = (item["course"], item["paper"], item["chapter"], item["unit"])
        matched = None
        if item["id"] in final_index:
            matched = final_index[item["id"]]
        elif lk in by_legacy and by_legacy[lk].get("id") in final_index:
            matched = final_index[by_legacy[lk]["id"]]

        if matched and not FORCE_REBUILD:
            if matched.get("sig") == item["sig"] or not matched.get("sig"):
                continue
        todo.append(item)

    say("Already ready: %d | Need generation/update: %d" % (len(final_index), len(todo)))

    if not todo:
        jsave(INDEX_JSON, list(final_index.values()))
        say("Everything is up to date!")
        return

    if not KEY:
        say("GEMINI_API_KEY not set - keeping existing index only")
        if existing:
            jsave(INDEX_JSON, list(final_index.values()))
        return

    MODELS[:] = pick_models()
    say("Models to try:", ", ".join(MODELS))
    if not MODELS:
        say("No Gemini models available.")
        return

    made = 0
    for item in todo:
        if made >= MAX_NOTES:
            say("Reached MAX_NOTES (%d) for this run - remaining will continue next run." % MAX_NOTES)
            break
        if time.time() - T0 > MAX_SECONDS:
            say("Reached time budget - remaining will continue next run.")
            break
        if QUOTA["v"] or FATAL["v"]:
            break

        say("[%d/%d] %s | %s -> %s" % (made + 1, min(len(todo), MAX_NOTES), item["course"], item["paper"], item["unit"]))
        raw = call_gemini(build_prompt(item))
        if not raw:
            continue
        note_obj = normalize_note(raw, item)
        if not note_obj:
            say("  invalid JSON structure from AI - skipping for retry later")
            continue

        note_path = os.path.join(NOTES_DIR, item["id"] + ".json")
        jsave(note_path, note_obj)
        final_index[item["id"]] = {
            "id": item["id"],
            "courseId": item["courseId"],
            "level": item["level"],
            "course": item["course"],
            "paperKey": item["paperKey"],
            "paper": item["paper"],
            "chapter": item["chapter"],
            "unit": item["unit"],
            "topics": len(note_obj["topics"]),
            "sig": item["sig"],
        }
        made += 1
        if made % 5 == 0:
            jsave(INDEX_JSON, list(final_index.values()))
        time.sleep(1.5)

    jsave(INDEX_JSON, list(final_index.values()))
    say("Done. Generated/updated %d note(s). Total in index: %d" % (made, len(final_index)))


if __name__ == "__main__":
    main()
