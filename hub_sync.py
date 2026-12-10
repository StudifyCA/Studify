"""Collects official notices and PDF links for the CS, CMA, College, Govt-exam and NEET/JEE hubs into hub-data.json.
Runs on GitHub Actions (needs internet). Each source is optional; a failing site is skipped."""
import ssl
def _ctx(url):
    # The owner approved this: ncert.nic.in sends an incomplete certificate chain. We only read public pages
    # and check the PDF header; nothing from them is ever run.
    return ssl._create_unverified_context() if "ncert.nic.in" in url else None
import json, re, sys, time, urllib.request, urllib.parse, html as H
import xml.etree.ElementTree as ET
from html.parser import HTMLParser

UA = {"User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36", "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,application/pdf,*/*;q=0.8", "Accept-Language": "en-IN,en;q=0.9"}
def get(url):
    try:
        with urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=40, context=_ctx(url)) as r:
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

def rss(q, limit=12):
    """Google News search feed: headlines from trusted news outlets (no direct downloads, only news links)."""
    url="https://news.google.com/rss/search?q="+urllib.parse.quote(q)+"&hl=en-IN&gl=IN&ceid=IN:en"
    t=get(url); res=[]
    if not t: return res
    try:
        for it in ET.fromstring(t).iter("item"):
            ti=(it.findtext("title") or "").strip(); li=(it.findtext("link") or "").strip()
            if ti and li: res.append({"t":ti[:200],"u":li,"p":False})
            if len(res)>=limit: break
    except Exception as e:
        print("rss fail",q,e,file=sys.stderr)
    return res

NEWSQ={"cs":["ICSI CS Executive Professional exam notice","CSEET exam date ICSI"],
 "cma":["ICMAI CMA exam notice","CMA Foundation Inter Final exam date ICMAI"],
 "med_eng":["NEET UG NTA notice","JEE Main NTA notice"],
 "gov":["UPSC notification","SSC exam notice","IBPS exam notice","RPSC Rajasthan notice"],
 "college":["UGC notice university","CUET UG NTA notice"]}

SRC={
 "cs":[("ICSI study material list (PDF)","https://www.icsi.edu/media/webmodules/StudyMaterials.html",True),
       ("ICSI Executive Programme material (PDF)","https://www.icsi.edu/academic-portal/new-syllabus-2022/executive-programme/",True),
       ("ICSI Executive study material 2024 (PDF)","https://www.icsi.edu/academic-portal/new-syllabus-2022/executive-programme/study-material-executive-programme-2024/",True),
       ("ICSI Professional Programme material (PDF)","https://www.icsi.edu/academic-portal/new-syllabus-2022/professional-programme/",True),
       ("CS Executive study material (PW, links to ICSI PDFs)","https://www.pw.live/cs/exams/cs-executive-study-material-december-2026",True),
       ("CS Professional study material (PW, links to ICSI PDFs)","https://www.pw.live/cs/exams/icsi-cs-professional-study-material-2025",True),
       ("ICSI study material overview (PW)","https://www.pw.live/cs/exams/icsi-study-material",True),
       ("ICSI study material 2023 syllabus (PDF)","https://icsi.edu/academic-portal/new-syllabus-2022/study-material-2023/",True),
       ("ICSI study material (relevant material)","https://www.icsi.edu/student_rpn/academic-portal/relevant_material/study_material/",True),
       ("ICSI guideline answers (PDF)","https://www.icsi.edu/guideline-answers/",True)],
 "cma":[("ICMAI student notifications (PDF)","https://icmai.in/ClntStudents/Student_Notifications",True),
        ("ICMAI student news and updates","https://www.icmai.in/ClntStudents/StudentNewsandUpdate",False),
        ("ICMAI updates and announcements","https://www.icmai.in/ClntStudents/UpdateandAnnouncements",False),
        ("ICMAI study material archive (PDF)","https://icmai.in/ClntStudents/StudyMaterialsArchives",True),
        ("ICMAI student advisories","https://icmai.in/ClntStudents/Student_Advisories",True),
        ("ICMAI e-learning resources","https://icmai.in/ClntStudents/ELearning_Knowledge_Resources",False)],
 "med_eng":[("NTA notices","https://nta.ac.in/",False),
            ("NEET UG papers and notices","https://neet.nta.nic.in/",False),
            ("JEE Main papers and notices","https://jeemain.nta.nic.in/",False),
            ("NTA exam portal","https://exams.nta.ac.in/NEET/",False),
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
    for q in NEWSQ.get(hub,[]):
        items=rss(q)
        if items: out[hub].append({"s":"News: "+q,"src":"news.google.com","i":items})
json.dump(out,open("hub-data.json","w"),ensure_ascii=False,indent=1)
print("ok")
