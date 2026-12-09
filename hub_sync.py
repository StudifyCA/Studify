"""Collects official notices and PDF links for the CS, CMA, College, Govt-exam and NEET/JEE hubs into hub-data.json.
Runs on GitHub Actions (needs internet). Each source is optional; a failing site is skipped."""
import json, re, sys, time, urllib.request, urllib.parse, html as H
from html.parser import HTMLParser

UA = {"User-Agent": "Mozilla/5.0 (compatible; StudifyBot/1.0)"}
def get(url):
    try:
        with urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=40) as r:
            return r.read().decode("utf-8", "ignore")
    except Exception as e:
        print("skip", url, e, file=sys.stderr); return ""

class A(HTMLParser):
    def __init__(self): super().__init__(); self.a=None; self.out=[]
    def handle_starttag(self, tag, at):
        at=dict(at)
        if tag=="a" and at.get("href"): self.a={"u":at["href"],"t":""}
    def handle_data(self, d):
        if self.a is not None: self.a["t"]+=d
    def handle_endtag(self, tag):
        if tag=="a" and self.a is not None:
            self.a["t"]=re.sub(r"\s+"," ",H.unescape(self.a["t"])).strip(); self.out.append(self.a); self.a=None

def links(url):
    t=get(url)
    if not t: return []
    p=A(); p.feed(t)
    res=[]
    for a in p.out:
        u=urllib.parse.urljoin(url,a["u"])
        if u.startswith("http"): res.append({"t":a["t"],"u":u})
    return res

def nice(a):
    t=a["t"]
    if len(t)<6 or t.lower() in ("click here","download","view","pdf","read more","here"):
        t=urllib.parse.unquote(a["u"].rsplit("/",1)[-1]).rsplit(".",1)[0].replace("_"," ").replace("-"," ")
    return t[:180]

NEWS=re.compile(r"notice|circular|exam|result|admit|date ?sheet|schedule|notification|answer key|registration|syllabus|advertisement|recruitment|vacanc|time ?table|calendar|mtp|rtp|study|material|workbook|guideline|paper|question", re.I)
def collect(url, pdf_only=False, depth=1, limit=30):
    seen=set(); res=[]; sub=[]
    host=urllib.parse.urlparse(url).netloc
    for a in links(url):
        if a["u"] in seen: continue
        isp=a["u"].lower().split("?")[0].endswith(".pdf")
        if isp or (not pdf_only and len(a["t"])>=18 and NEWS.search(a["t"])):
            seen.add(a["u"]); res.append({"t":nice(a),"u":a["u"],"p":isp})
        elif depth and urllib.parse.urlparse(a["u"]).netloc==host and NEWS.search(a["t"]) and len(sub)<8:
            sub.append(a["u"])
    for s in sub:
        if len(res)>=limit: break
        for a in links(s):
            if a["u"] in seen: continue
            if a["u"].lower().split("?")[0].endswith(".pdf"):
                seen.add(a["u"]); res.append({"t":nice(a),"u":a["u"],"p":True})
    return res[:limit]

SRC={
 "cs":[("ICSI study material (PDF)","https://www.icsi.edu/academic-corner/study-material/",True),
       ("ICSI guideline answers (PDF)","https://www.icsi.edu/guideline-answers/",True),
       ("ICSI latest notices","https://www.icsi.edu/home/",False)],
 "cma":[("ICMAI MTPs and RTPs (PDF)","https://icmai.in/studentswebsite/mtp.php",True),
        ("ICMAI study material and workbooks (PDF)","https://icmai.in/studentswebsite/bos.php",True),
        ("ICMAI student notices","https://icmai.in/studentswebsite/",False)],
 "med_eng":[("NTA notices","https://nta.ac.in/",False),
            ("NEET UG papers and notices","https://neet.nta.nic.in/",False),
            ("JEE Main papers and notices","https://jeemain.nta.nic.in/",False),
            ("NCERT textbooks","https://ncert.nic.in/textbook.php",True)],
 "gov":[("UPSC previous question papers (PDF)","https://upsc.gov.in/examinations/previous-question-papers",True),
        ("UPSC latest notices","https://upsc.gov.in/",False),
        ("SSC notices","https://ssc.gov.in/",False),
        ("IBPS notices","https://www.ibps.in/",False),
        ("RPSC (Rajasthan) notices","https://rpsc.rajasthan.gov.in/",False)],
 "college":[("UGC notices","https://www.ugc.gov.in/",False),
            ("AICTE notices","https://www.aicte-india.org/",False),
            ("NPTEL courses","https://nptel.ac.in/",False)],
}
out={"updated":time.strftime("%Y-%m-%d %H:%M UTC",time.gmtime())}
for hub,lst in SRC.items():
    out[hub]=[]
    for title,url,pdf in lst:
        items=collect(url,pdf_only=pdf)
        out[hub].append({"s":title,"src":url,"i":items})
        print(hub,title,len(items),file=sys.stderr)
json.dump(out,open("hub-data.json","w"),ensure_ascii=False,indent=1)
print("ok")
