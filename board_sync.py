"""Collects board notices (CBSE, RBSE) and CBSE sample/previous papers into board-data.json.
Runs on GitHub Actions (needs internet). Every source is optional: a failing site is skipped."""
import json, re, sys, time, urllib.request, urllib.parse, html as H
import xml.etree.ElementTree as ET
from html.parser import HTMLParser

UA = {"User-Agent": "Mozilla/5.0 (compatible; StudifyBot/1.0)"}
def get(url):
    try:
        with urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=40) as r:
            return r.read().decode("utf-8", "ignore")
    except Exception as e:
        print("skip", url, e, file=sys.stderr)
        return ""

class Links(HTMLParser):
    """Collects <a> links with their text, plus the first cell text of the table row they sit in."""
    def __init__(self):
        super().__init__(); self.rows=[]; self.cur=None; self.a=None; self.cells=[]; self.cell=None; self.out=[]
    def handle_starttag(self, tag, at):
        at=dict(at)
        if tag=="tr": self.cells=[]
        if tag in("td","th"): self.cell=""
        if tag=="a" and at.get("href"): self.a={"u":at["href"],"t":""}
    def handle_data(self, d):
        if self.a is not None: self.a["t"]+=d
        if self.cell is not None: self.cell+=d
    def handle_endtag(self, tag):
        if tag=="a" and self.a is not None:
            self.a["t"]=re.sub(r"\s+"," ",H.unescape(self.a["t"])).strip()
            self.a["row"]=self.cells[0].strip() if self.cells else ""
            self.out.append(self.a); self.a=None
        if tag=="tr": self.cells=[]
        if tag in("td","th") and self.cell is not None:
            self.cells.append(re.sub(r"\s+"," ",H.unescape(self.cell)).strip()); self.cell=None

def links(url):
    t=get(url)
    if not t: return []
    p=Links(); p.feed(t)
    for a in p.out: a["u"]=urllib.parse.urljoin(url,a["u"])
    return p.out

KW=re.compile(r"date ?sheet|exam|circular|result|admit|notice|practical|registration|LOC|sample|syllabus|scheme|supplementary|compartment|improvement|datesheet|time ?table|परीक्षा|परिणाम|प्रवेश|टाइम", re.I)
def news(url, limit=25):
    seen=set(); res=[]
    for a in links(url):
        t=a["t"]
        if len(t)<18 or a["u"] in seen or a["u"].startswith("javascript"): continue
        if not (KW.search(t) or a["u"].lower().endswith(".pdf")): continue
        seen.add(a["u"]); res.append({"t":t[:200],"u":a["u"]})
        if len(res)>=limit: break
    return res

out={"updated":time.strftime("%Y-%m-%d %H:%M UTC",time.gmtime()),"news":{},"pyq":[]}
out["news"]["cbse"]=news("https://www.cbse.gov.in/cbsenew/cbse.html")
out["news"]["rbse"]=news("https://rajeduboard.rajasthan.gov.in/")
out["news"]["cbse_exam"]=news("https://www.cbse.gov.in/cbsenew/examination.html")
def rss(q, limit=10):
    t=get("https://news.google.com/rss/search?q="+urllib.parse.quote(q)+"&hl=en-IN&gl=IN&ceid=IN:en"); res=[]
    try:
        for it in ET.fromstring(t).iter("item"):
            ti=(it.findtext("title") or "").strip(); li=(it.findtext("link") or "").strip()
            if ti and li: res.append({"t":ti[:200],"u":li})
            if len(res)>=limit: break
    except Exception as e: print("rss fail",q,e,file=sys.stderr)
    return res
out["news"]["rbse_news"]=rss("RBSE Rajasthan board 10th 12th date sheet exam notice")
out["news"]["cbse_news"]=rss("CBSE board exam 2027 date sheet notice")

PAGES=[]
for y in ("2026-27","2025-26","2024-25","2023-24","2022-23"):
    PAGES+= [("X",y,f"https://cbseacademic.nic.in/SQP_CLASSX_{y}.html"),("XII",y,f"https://cbseacademic.nic.in/SQP_CLASSXII_{y}.html")]
for cls,y,u in PAGES:
    for a in links(u):
        if not a["u"].lower().endswith(".pdf"): continue
        low=(a["u"]+" "+a["t"]).lower()
        kind="Marking Scheme" if ("-ms" in low or "_ms" in low or "marking" in low or "अंकन" in low) else "Question Paper"
        out["pyq"].append({"c":cls,"y":y,"s":a["row"] or a["t"],"k":kind,"hi":("_hi" in low or "हिंदी" in a["t"]),"u":a["u"]})
    print(cls,y,sum(1 for p in out["pyq"] if p["c"]==cls and p["y"]==y),file=sys.stderr)
json.dump(out,open("board-data.json","w"),ensure_ascii=False,indent=1)
print({k:len(v) for k,v in out["news"].items()},"pyq",len(out["pyq"]))
