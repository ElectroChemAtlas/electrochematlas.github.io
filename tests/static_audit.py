"""Independent, standard-library audit of actual generated release.
Checks static initial HTML, not computed accessible names or full WCAG compliance.
Run after npm run build; no network and no extra dependencies."""
from collections import Counter
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit, unquote
import json
import re
import sys

VOID = set("area base br col embed hr img input link meta param source track wbr".split())
class Document(HTMLParser):
    def __init__(self, path):
        super().__init__(convert_charrefs=True)
        self.ids = Counter()
        self.labels = set()
        self.controls = []
        self.refs = []
        self.anchors = []
        self.images_without_alt = []
        self.stack = []
        self.h1 = 0
        self.feed(path.read_text(encoding="utf-8"))
        self.close()

    def handle_starttag(self, tag, raw):
        attrs = {k: v or "" for k, v in raw}
        if "id" in attrs:
            self.ids[attrs["id"]] += 1
        if tag == "h1":
            self.h1 += 1
        if tag == "label" and attrs.get("for"):
            self.labels.add(attrs["for"])
        for attr in ("aria-labelledby", "aria-describedby", "aria-controls"):
            self.refs.extend((attr, target) for target in attrs.get(attr, "").split())
        if tag == "img" and "alt" not in attrs:
            self.images_without_alt.append(attrs.get("src", ""))
        if tag in ("input","textarea","select") and attrs.get("type") != "hidden":
            self.controls.append((tag,attrs,any(s[0]=="label" for s in self.stack)))
        if tag not in VOID:
            self.stack.append((tag,attrs,[]))

    def handle_startendtag(self, tag, attrs):
        self.handle_starttag(tag, attrs)
        if tag not in VOID:
            self.handle_endtag(tag)

    def handle_data(self, data):
        for tag,attrs,parts in self.stack:
            if tag in ("a","button"):
                parts.append(data)

    def handle_endtag(self, tag):
        for i in range(len(self.stack)-1,-1,-1):
            if self.stack[i][0] == tag:
                for t,a,parts in self.stack[i:]:
                    if t == "a" and "href" in a:
                        self.anchors.append((a,"".join(parts).strip()))
                    elif t == "button":
                        self.controls.append((t,a,bool("".join(parts).strip())))
                del self.stack[i:]
                return

def audit(root):
    root=root.resolve()
    verification="googled2e5da6be79bd23d.html"
    assert (root/verification).read_bytes() == b"google-site-verification: googled2e5da6be79bd23d.html", "Missing or altered Search Console verification file"
    assert verification not in (root/"sitemap.xml").read_text(encoding="utf-8"), "Ownership verification must not appear in sitemap"
    docs={p:Document(p) for p in sorted(root.rglob("index.html"))}
    assert docs, "No generated static routes"
    errors=[]
    counts=Counter()
    external=set()
    for path,doc in docs.items():
        name=str(path.relative_to(root))
        def problem(message):
            errors.append(name+": "+message)
        if doc.h1 != 1:
            problem("expected exactly one H1")
        for id,n in doc.ids.items():
            if not id or n!=1:
                problem("empty or duplicate ID "+repr(id))
        for attr,target in doc.refs:
            if target not in doc.ids:
                problem(attr+" refers to absent ID "+target)
        for tag,a,has_label in doc.controls:
            counts["controls"]+=1
            if not (has_label or a.get("aria-label") or a.get("aria-labelledby") or (tag!="button" and a.get("id") in doc.labels)):
                problem("no static label for "+tag+" "+a.get("id",a.get("name","")))
        for src in doc.images_without_alt:
            problem("missing image alt: "+src)
        for attrs,name_text in doc.anchors:
            counts["links"]+=1
            href=attrs["href"]
            url=urlsplit(href)
            if not (name_text or attrs.get("aria-label") or attrs.get("aria-labelledby") or attrs.get("title")):
                problem("empty static link label "+href)
            if url.scheme or url.netloc:
                counts["external_links"]+=1
                external.add(href)
                continue
            counts["internal_links"]+=1
            target=(path.parent/unquote(url.path)).resolve() if url.path else path
            if not target.is_relative_to(root):
                problem("path escapes generated release "+href)
                continue
            if target.is_dir():
                target=target/"index.html"
            if not target.is_file():
                problem("unpublished target "+href)
                continue
            if url.fragment and target in docs:
                counts["fragment_links"]+=1
                if unquote(url.fragment) not in docs[target].ids:
                    problem("unresolved static fragment "+href)
    worker=(root/"sw.js").read_text(encoding="utf-8")
    match=re.search(r"const \{version,files\}=(\{[^\n]+\});",worker)
    assert match, "Missing release-specific cache inventory"
    cache=json.loads(match[1])["files"]
    assert len(cache)==len(set(cache)), "Duplicate cache paths"
    cached=set()
    for item in cache:
        target=(root/item).resolve()
        if target.is_dir():
            target=target/"index.html"
        assert target.is_relative_to(root) and target.is_file(), "Missing cache file "+item
        cached.add(target)
    assert set(docs)<=cached, "Published route missing from offline cache"
    print(json.dumps({"static_routes":len(docs),**counts,"unique_external_urls":len(external),"cached_files":len(cache),"violations":len(errors)},indent=2))
    if errors:
        raise AssertionError("\n".join(errors))
if __name__=="__main__":
    audit(Path(sys.argv[1] if len(sys.argv)>1 else "dist"))
