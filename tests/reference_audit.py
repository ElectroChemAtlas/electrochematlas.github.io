"""Report DOI redirects and bibliographic identity hints separately.
No arbitrary publisher links are fetched. Publisher full text remains unverified.
Network failures are reported, not silently counted as success.
"""
import concurrent.futures,csv,json,re,unicodedata,urllib.error,urllib.parse,urllib.request
from html.parser import HTMLParser
from pathlib import Path
class SourceParser(HTMLParser):
    def __init__(self):super().__init__(convert_charrefs=True);self.source=None;self.href=None;self.label=None;self.rows=[]
    def handle_starttag(self,tag,attrs):
        a=dict(attrs)
        if tag=="p":self.source=a.get("id","") if a.get("id","").startswith("source-") else None;self.href=None
        if tag=="a" and self.source and self.href is None:self.href=a.get("href","");self.label=[]
    def handle_data(self,data):
        if self.label is not None:self.label.append(data)
    def handle_endtag(self,tag):
        if tag=="a" and self.label is not None:self.rows.append((self.source,self.href,"".join(self.label).strip()));self.label=None
        if tag=="p":self.source=None;self.href=None;self.label=None
class NoRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self,*args,**kwargs):return None
opener=urllib.request.build_opener(NoRedirect())
headers={"User-Agent":"ElectroChemAtlas-bibliographic-check/1.0 (public metadata audit)"}
def fetch(url,method="GET",redirect=False):
    request=urllib.request.Request(url,method=method,headers=headers)
    try:
        with (urllib.request.urlopen(request,timeout=12) if redirect else opener.open(request,timeout=12)) as r:return r.status,r.read(1_000_000),r.headers.get("Location","")
    except urllib.error.HTTPError as e:return e.code,b"",e.headers.get("Location","")
    except (OSError,ValueError) as e:return "network_error",b"",""
def tokens(x):
    return set(re.findall(r"[a-z0-9]+",unicodedata.normalize("NFKC",x).lower()))-{"a","an","the","of","and","for","in","to","on","by","with"}
def inspect(doi,items):
    suffix=urllib.parse.quote(doi,safe="/")
    status,_,location=fetch("https://doi.org/"+suffix,"HEAD")
    if status==405:status,_,location=fetch("https://doi.org/"+suffix)
    registry="Crossref"
    code,body,_=fetch("https://api.crossref.org/works/"+suffix,redirect=True)
    metadata={}
    if code==200:
        try:
            m=json.loads(body)["message"]
            metadata={"title":(m.get("title") or [""])[0],"year":(m.get("published",{}).get("date-parts") or [[None]])[0][0],"doi":m.get("DOI","")}
        except (ValueError,KeyError,IndexError,TypeError):metadata={}
    if not metadata:
        registry="DataCite"
        code,body,_=fetch("https://api.datacite.org/dois/"+suffix,redirect=True)
        if code==200:
            try:
                m=json.loads(body)["data"]["attributes"]
                metadata={"title":(m.get("titles") or [{}])[0].get("title",""),"year":m.get("publicationYear"),"doi":m.get("doi","")}
            except (ValueError,KeyError,IndexError,TypeError):metadata={}
    title=metadata.get("title","")
    out=[]
    for source,url,label in items:
        a,b=tokens(label),tokens(title);score=len(a&b)/min(len(a),len(b)) if a and b else None
        registered=metadata.get("doi","").lower()==doi
        out.append({"source_id":source,"atlas_label":label,"url":url,"doi":doi,"doi_http_status":status,"doi_redirect_target":location,"registry":registry if metadata else "unverified","registry_http_status":code,"registry_doi_matches":registered,"registered_title":title,"registered_year":metadata.get("year"),"title_overlap_hint":round(score,3) if score is not None else None,"identity_status":"metadata_match_hint" if registered and score is not None and score>=.6 else "manual_review_required","publisher_full_text":"not_checked"})
    return out
parser=SourceParser();parser.feed(Path("dist/reference/index.html").read_text(encoding="utf-8"))
assert parser.rows,"No canonical Reference entries found"
groups={};rows=[]
for source,url,label in parser.rows:
    u=urllib.parse.urlsplit(url)
    doi=urllib.parse.unquote(u.path.lstrip("/")).lower().rstrip("/") if u.hostname in ("doi.org","dx.doi.org") else ""
    if not re.fullmatch(r"10\.\d{4,9}/\S+",doi):rows.append({"source_id":source,"atlas_label":label,"url":url,"identity_status":"non_doi_manual_review","publisher_full_text":"not_checked"});continue
    groups.setdefault(doi,[]).append((source,url,label))
assert groups,"DOI inventory is empty"
with concurrent.futures.ThreadPoolExecutor(max_workers=4) as pool:
    for found in pool.map(lambda item:inspect(*item),sorted(groups.items())):rows.extend(found)
fields=sorted({k for row in rows for k in row})
out=Path("audit-output");out.mkdir(exist_ok=True)
with (out/"reference-audit.csv").open("w",encoding="utf-8",newline="") as f:
    writer=csv.DictWriter(f,fieldnames=fields);writer.writeheader();writer.writerows(rows)
(out/"reference-audit.json").write_text(json.dumps(rows,ensure_ascii=False,indent=2),encoding="utf-8")
from collections import Counter
print("Canonical entries:",len(rows),"unique DOI:",len(groups),"identity hints:",dict(Counter(r["identity_status"] for r in rows)))
print("Publisher full text not checked. Manual review required for incomplete/mismatched metadata.")
