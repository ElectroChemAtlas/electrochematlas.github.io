import {
  readFileSync as read,
  writeFileSync as write,
  mkdirSync as mkdir,
} from "node:fs";
import { join, relative } from "node:path";
import vm from "node:vm";
const files = ["science", "models", "content", "field", "curriculum", "illustrations", "data", "render", "client"];
const logo = read("assets/logo.svg", "utf8").trim();
const favicon = "data:image/svg+xml," + encodeURIComponent(logo);
const licenseBanner = "/*\n" + read("LICENSE", "utf8") + "\nEducational content: CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Brand assets excluded. See LICENSING.md.\n*/\n";
const scripts = files.map((f) => (f === "science" ? licenseBanner : "") + read("src/" + f + ".js", "utf8")),
  css = licenseBanner + read("src/style.css", "utf8");
const env = vm.createContext({});
vm.runInContext(scripts.slice(0, -1).join("\n"), env);
const { page, titleFor, topics, models, parts } = vm.runInContext(
  "({page,titleFor,topics,models,parts})",
  env,
);
const routes = [
  "",
  ...parts.map((s) => s.toLowerCase()),
  "search",
  "paths",
  ...topics.map((t) => "learn/" + t.id),
  ...models.map((m) => "explore/" + m.id),
];
function template(attrs, title, styles, html, js) {
  return (
    '<!doctype html><html lang="en" ' +
    attrs +
    '><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="theme-color" content="#225d45"><title>' +
    title +
    " · ElectroChem Atlas</title>" +
    '<link rel="icon" type="image/svg+xml" href="' + favicon + '">' +
    styles +
    '</head><body><div id="app">' +
    html +
    "</div>" +
    js +
    "</body></html>"
  );
}
mkdir("dist/assets", { recursive: true });
write("dist/favicon.svg", logo);
write("dist/assets/logo.svg", logo);
for (const name of ["LICENSE", "LICENSE-CONTENT.md", "LICENSING.md"]) write("dist/" + name, read(name));
write("dist/assets/atlas.js", scripts.join("\n"));
write("dist/assets/atlas.css", css);
for (const route of routes) {
  let dir = join("dist", route);
  mkdir(dir, { recursive: true });
  let base = (relative(dir, "dist") || ".") + "/";
  let url = (r) => base + (r ? r + "/" : "");
  write(
    join(dir, "index.html"),
    template(
      'data-route="' + route + '" data-base="' + base + '"',
      titleFor(route),
      '<link rel="stylesheet" href="' + base + 'assets/atlas.css">',
      page(route, url),
      '<script src="' + base + 'assets/atlas.js"></script>',
    ),
  );
}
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
console.log(
  routes.length +
    " static routes, " +
    topics.length +
    " articles, " +
    models.length +
    " models, 404 and standalone edition built.",
);
