"""Finds every NCERT chapter PDF for the school subjects in Studify and writes school-pdfs.json.
Runs on GitHub Actions (needs internet). Only keeps URLs that really exist (HTTP 200 + PDF)."""
import json, sys, urllib.request

BASE = "https://ncert.nic.in/textbook/pdf/"
BOOKS = {
 "SC_PH11": ["keph1", "keph2"], "SC_CH11": ["kech1", "kech2"], "SC_BI11": ["kebo1"], "SC_MA11": ["kemh1"],
 "SC_PH12": ["leph1", "leph2"], "SC_CH12": ["lech1", "lech2"], "SC_BI12": ["lebo1"], "SC_MA12": ["lemh1", "lemh2"],
 "SC_HS11": ["kehs1"], "SC_PS11": ["keps1", "keps2"], "SC_GE11": ["kegy1", "kegy2"], "SC_SO11": ["kesy1", "kesy2"], "SC_PY11": ["kepy1"],
 "SC_HS12": ["lehs1", "lehs2", "lehs3"], "SC_PS12": ["leps1", "leps2"], "SC_GE12": ["legy1", "legy2"], "SC_SO12": ["lesy1", "lesy2"], "SC_PY12": ["lepy1"],
 "SC_AC11": ["keac1", "keac2"], "SC_BS11": ["kebs1", "kebs2"], "SC_EC11": ["keec1", "keec2"],
 "SC_HI11": ["khar1", "khvt1", "khab1"], "SC_HI12": ["lhar1", "lhvt1", "lhab1"],
 "SC_AC12": ["leac1", "leac2"], "SC_BS12": ["lebs1", "lebs2"], "SC_EC12": ["leec1", "leec2"],
}
def ok(url):
    try:
        req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
        with urllib.request.urlopen(req, timeout=30) as r:
            return r.status == 200 and b"%PDF" in r.read(8)
    except Exception:
        return False

out = {}
for paper, books in BOOKS.items():
    items = []
    for b in books:
        n = 1
        while n <= 30:
            u = f"{BASE}{b}{n:02d}.pdf"
            if not ok(u):
                break
            items.append({"b": b, "n": n, "u": u})
            n += 1
    if items:
        out[paper] = items
    print(paper, len(items), file=sys.stderr)
json.dump(out, open("school-pdfs.json", "w"), indent=1)
print("papers with PDFs:", len(out))
