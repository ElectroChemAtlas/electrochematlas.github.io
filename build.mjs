import {
  readFileSync as read,
  writeFileSync as write,
  mkdirSync as mkdir,
  rmSync as rm,
} from "node:fs";
import { join, relative } from "node:path";
import vm from "node:vm";
import {createHash} from "node:crypto";
import {buildIcons} from "./build-icons.mjs";
const files = ["science", "models", "content", "field", "curriculum", "illustrations", "data", "research", "research-data", "research-analysis", "research-methods", "research-workspace", "research-tasks", "ir-tafel", "ir-tafel-ui", "home", "library", "advanced", "origins", "origins-ui", "render", "shell", "client"];
const logo = read("assets/logo.svg", "utf8").trim();
const favicon = "data:image/svg+xml," + encodeURIComponent(logo);
const licenseBanner = "/*\n" + read("LICENSE", "utf8") + "\nEducational content: CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Brand assets and separately designated PWA, research workspace and homepage design and new library and advanced workspace files excluded. See LICENSING.md and RIGHTS.md.\n*/\n";
const scripts = files.map((f) => (f === "science" ? licenseBanner : "") + read("src/" + f + ".js", "utf8")),
  css = licenseBanner + read("src/style.css", "utf8");
const env = vm.createContext({});
vm.runInContext(scripts.slice(0, -1).join("\n"), env);
const { page, titleFor, topics, models, parts, ATLAS_VERSION } = vm.runInContext(
  "({page,titleFor,topics,models,parts,ATLAS_VERSION})",
  env,
);
const packageVersion=JSON.parse(read("package.json","utf8")).version;
const lock=JSON.parse(read("package-lock.json","utf8"));
const citationVersion=read("CITATION.cff","utf8").match(/^version:\s*(\S+)\s*$/m)?.[1];
if([packageVersion,lock.version,lock.packages[""].version,citationVersion].some(v=>v!==ATLAS_VERSION))throw Error("Inconsistent Atlas release metadata.");
const routes = [
  "",
  ...parts.map((s) => s.toLowerCase()),
  "search",
  "paths",
  "rights",
  "virtual-lab",
  "research",
  "audit",
  "materials","characterization","knowledge-map","surface-explorer","mechanism-library","advanced-lab","comparison",
  ...vm.runInContext("libMaterials.map(m=>'materials/'+m[0])",env),
  ...vm.runInContext("libMethods.map(m=>'characterization/'+m[0])",env),
  ...topics.map((t) => "learn/" + t.id),
  ...models.map((m) => "explore/" + m.id),
  "explore/ir-tafel",
  "explore/origins-activity","learn/active-sites-tof",
];
const siteOrigin="https://electrochematlas.github.io";
const canonicalURL=route=>siteOrigin+"/"+(route?route+"/":"");
const attr=s=>String(s).replace(/&/g,"&amp;").replace(/"/g,"&quot;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
const homeTitle="Interactive Electrochemistry Encyclopedia";
function pageMetadata(route,title){
 const topic=topics.find(t=>"learn/"+t.id===route),model=models.find(m=>"explore/"+m.id===route);
 const description=topic?.summary||model?.question||(route===""?"Explore electrochemistry through scientific lessons, interactive models, virtual experiments and local research analysis.":title+" — explore scientific resources and interactive electrochemistry education on ElectroChem Atlas.");
 const canonical=canonicalURL(route);
 return '<meta name="description" content="'+attr(description)+'"><link rel="canonical" href="'+canonical+'"><meta property="og:type" content="website"><meta property="og:title" content="'+attr(title+" · ElectroChem Atlas")+'"><meta property="og:description" content="'+attr(description)+'"><meta property="og:url" content="'+canonical+'"><meta property="og:image" content="'+siteOrigin+'/assets/icon-512.png"><meta name="twitter:card" content="summary">'+(route==="search"?'<meta name="robots" content="noindex,follow">':"");
}
function template(attrs, title, styles, html, js, pwa = "", metadata="") {
  return (
    '<!doctype html><html lang="en" ' +
    attrs +
    '><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="theme-color" content="#225d45"><title>' +
    title +
    " · ElectroChem Atlas</title>" +
    '<link rel="icon" type="image/svg+xml" href="' + favicon + '">' +
    styles + pwa + metadata +
    '</head><body><div id="app">' +
    html +
    "</div>" +
    js +
    "</body></html>"
  );
}
// dist is generated output; clean retired routes before publishing or rebuilding locally.
rm("dist", { recursive: true, force: true });
mkdir("dist/assets", { recursive: true });
buildIcons();
write("dist/favicon.svg", logo);
// Preserve the Search Console ownership verification file verbatim in every release.
write("dist/googled2e5da6be79bd23d.html", read("googled2e5da6be79bd23d.html"));
write("dist/assets/logo.svg", logo);
for (const name of ["LICENSE", "LICENSE-CONTENT.md", "LICENSING.md", "RIGHTS.md", "CITATION.cff"]) write("dist/" + name, read(name));
write("dist/assets/atlas.js", scripts.join("\n"));
const shellEntry='\n(()=>{const root=document.documentElement,base=new URL(root.dataset.base||"./",location.href),url=r=>new URL(r?r+"/":"",base).href;atlasRestoreTheme();atlasMountShell(root.dataset.route,document.title.replace(/ · ElectroChem Atlas$/,""),url);})();';
write("dist/assets/shell.js",read("src/shell.js","utf8")+shellEntry);
write("dist/assets/atlas.css", css);
write("dist/assets/pwa.js",read("src/pwa.js","utf8"));
for (const route of routes) {
  let dir = join("dist", route);
  mkdir(dir, { recursive: true });
  let base = (relative(dir, "dist") || ".") + "/";
  let url = (r) => base + (r ? r + "/" : "");
  write(
    join(dir, "index.html"),
    template(
      'data-route="' + route + '" data-base="' + base + '"',
      route===""?homeTitle:titleFor(route),
      '<link rel="stylesheet" href="' + base + 'assets/atlas.css">',
      page(route, url),
      '<script src="' + base + ((route===""||route==="rights")?'assets/shell.js':'assets/atlas.js')+'"></script><script src="' + base + 'assets/pwa.js" defer></script>',
      '<link rel="manifest" href="'+base+'site.webmanifest"><link rel="apple-touch-icon" sizes="180x180" href="'+base+'assets/apple-touch-icon.png"><meta name="apple-mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-title" content="ElectroChem Atlas"><meta name="application-name" content="ElectroChem Atlas">',
      pageMetadata(route,route===""?homeTitle:titleFor(route)),
    ),
  );
}
write("dist/sitemap.xml",'<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+[...new Set(routes)].filter(r=>r!=="search").map(r=>"<url><loc>"+canonicalURL(r)+"</loc></url>").join("")+"</urlset>\n");
write("dist/robots.txt","User-agent: *\nAllow: /\nSitemap: "+siteOrigin+"/sitemap.xml\n");
write(
  "dist/404.html",
  template(
    "",
    "Page unavailable",
    "<style>" + css + "</style>",
    '<main><h1>Page unavailable</h1><p>Open the chapter index from the atlas home page.</p><a href="' +
      (process.env.SITE_BASE || "/").replace(/\/?$/, "/") +
      '">Atlas home</a></main>',
    "",
  ),
);
write(
  "ElectroChem-Atlas.html",
  template(
    "data-single",
    "Overview",
    "<style>" + css + "</style>",
    page("", (r) => "#/" + r),
    "<script>" + scripts.join("\n") + "</script>",
  ),
);
write("dist/offline.html",read("ElectroChem-Atlas.html"));
const manifest={
 id:"./",name:"ElectroChem Atlas",short_name:"ElectroChem",description:"Interactive electrochemistry reference and laboratory learning tools.",
 start_url:"./",scope:"./",display:"standalone",background_color:"#fcfcf8",theme_color:"#225d45",lang:"en",
 launch_handler:{client_mode:"navigate-existing"},
 icons:[{src:"assets/icon-192.png",sizes:"192x192",type:"image/png",purpose:"any"},{src:"assets/icon-512.png",sizes:"512x512",type:"image/png",purpose:"any"},{src:"assets/maskable-512.png",sizes:"512x512",type:"image/png",purpose:"maskable"}]
};
write("dist/site.webmanifest",JSON.stringify(manifest,null,2));
write("dist/offline-unavailable.html",template("","Offline",'<style>'+css+'</style>','<main><h1>Page unavailable offline</h1><p>This address is not included in the downloaded release.</p><a href="'+(process.env.SITE_BASE||"/").replace(/\/?$/,"/")+'">Return to Atlas home</a></main>',""));
const published=[...routes.map(r=>r?r+"/":"./"),"404.html","offline.html","offline-unavailable.html","site.webmanifest","favicon.svg","assets/logo.svg","assets/atlas.js","assets/shell.js","assets/atlas.css","assets/pwa.js","assets/icon-192.png","assets/icon-512.png","assets/maskable-512.png","assets/apple-touch-icon.png","LICENSE","LICENSE-CONTENT.md","LICENSING.md","RIGHTS.md","CITATION.cff"];
const hash=createHash("sha256");
for(const p of published)hash.update(p).update(read("dist/"+(p.endsWith("/")?p+"index.html":p)));
const worker=read("src/pwa-worker.js","utf8");
hash.update(worker);
const version=hash.digest("hex").slice(0,20);
write("dist/sw.js",worker.replace("ATLAS_RELEASE",JSON.stringify({version,files:published})));
console.log(
  routes.length +
    " static routes, " +
    topics.length +
    " articles, " +
    models.length +
    " models, 404 and standalone edition built.",
);
