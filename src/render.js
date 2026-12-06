const esc = (s) =>
  String(s).replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
const article = (id) => topics.find((t) => t.id === id),
  tool = (id) => models.find((t) => t.id === id);
const artPath = (id) => "learn/" + id,
  toolPath = (id) => "explore/" + id;
const parts = ["Learn", "Explore", "Lab", "Analyze", "Reference", "Reactions"];
const icons = {
  Home: "⌂",
  Learn: "▤",
  Explore: "∿",
  Lab: "⚗",
  Analyze: "⌁",
  Reference: "≡",
  Reactions: "⇌",
};
const titleFor = (route) =>
  route === ""
    ? "Overview"
    : route.startsWith("learn/")
      ? article(route.slice(6))?.title
      : route.startsWith("explore/")
        ? tool(route.slice(8))?.title
        : parts.find((x) => x.toLowerCase() === route) ||
          { search: "Search", paths: "Learning paths", rights: "Rights and attribution", "virtual-lab":"Virtual laboratory", research:"Research analysis", audit:"Scientific review register" }[route];
function page(route, url) {
  const a = (r, s, cls = "") =>
    '<a class="' + cls + '" href="' + url(r) + '">' + s + "</a>";
  const al = (id) => a(artPath(id), article(id).title),
    tl = (id) => a(toolPath(id), tool(id).title);
  const kicker = (s) => '<div class="kicker">' + s + "</div>";
  const heading = (label, name, desc) =>
    kicker(label) + "<h1>" + name + '</h1><p class="lead">' + desc + "</p>";
  const rows = (arr) =>
    '<div class="rows">' +
    arr
      .map(([r, title, desc, meta]) =>
        a(
          r,
          "<div><strong>" +
            title +
            "</strong><p>" +
            desc +
            "</p></div><small>" +
            meta +
            " ↗</small>",
          "row",
        ),
      )
      .join("") +
    "</div>";
  const search =
    '<form class="search" role="search"><span aria-hidden="true">⌕</span><input aria-label="Search the atlas" name="q" placeholder="Search topics, equations, and tools…" autocomplete="off"><button>Search</button></form>';
  const chaptersUI = chapters
    .map(
      (c, i) =>
        '<details class="chapter" id="chapter-'+(i+1)+'"><summary><span>' +
        String(i + 1).padStart(2, "0") +
        "</span>" +
        c +
        " <small>"+topics.filter(t=>t.ch===i+1).length+"</small></summary>" +
        topics
          .filter((t) => t.ch === i + 1)
          .map((t) => "<p>" + al(t.id) + "</p>")
          .join("") +
        "</details>",
    )
    .join("");
  const diagram =
    '<svg class="cellfig" viewBox="0 0 310 176" role="img" aria-label="Rotating disk cross section: oxygen-bearing solution flows toward the disk then radially outward"><defs><pattern id="grid" width="17" height="17" patternUnits="userSpaceOnUse"><path d="M17 0H0V17" fill="none" stroke="#92bbab" stroke-opacity=".3"/></pattern></defs><rect width="310" height="176" rx="8" fill="url(#grid)"/><g stroke="#31594e" stroke-width="2"><path d="M143 12h26v59h-26z" fill="#acc6b7"/><path d="M91 68 Q155 46 220 68v24Q155 118 91 92z" fill="#cadbd1"/><ellipse cx="155" cy="69" rx="64" ry="15" fill="#eff3e8"/><ellipse cx="155" cy="69" rx="38" ry="8" fill="#769e8e"/><path d="M140 69q15 4 31 0" fill="none"/></g><g stroke="#398b79" stroke-width="2" fill="none"><path d="M149 164q0-47-58-48l-26-2m8-5-8 5 7 6M161 164q0-47 58-48l26-2m-8-5 8 5-7 6M155 156v-41m-4 7 4-7 4 7M132 28c-25-10 26-21 45-9m-6-6 7 6-10 2"/></g><g font-family="monospace" font-size="10" fill="#31594e"><text x="191" y="33">rotation ω</text><text x="21" y="91">disk</text><path d="M50 87h39" stroke="#31594e"/><text x="178" y="157">O₂ supply</text></g></svg>';
  let body = "";
  if (route === "") {
    body =
      heading(
        "ELECTROCHEMISTRY ENCYCLOPEDIA",
        "ElectroChem Atlas",
        "Learn the principles, explore the equations, and interpret the experiment.",
      ) +
      search +
      '<div class="overview-credit">An independent scientific education project maintained by <a href="https://drpouyahosseini.github.io/">Dr. Pouya Hosseini</a>.</div>'+
      '<div class="overview-stats"><span><strong>'+topics.length+'</strong> lessons</span><span><strong>'+models.length+'</strong> interactive tools</span><span><strong>'+reactionCatalog.length+'</strong> reactions</span><span><strong>'+protocols.length+'</strong> protocols</span><span><strong>'+paths.length+'</strong> learning paths</span></div>' +
      '<section class="feature atlas-intro"><div>'+kicker("LEARNING THROUGH PHYSICAL MODELS")+'<h2>From the interface to the experiment</h2><p>Explore thermodynamics, kinetics, transport, reaction mechanisms, spectroscopy and data interpretation in one connected reference.</p>'+a("paths","Choose a learning path →","solid")+'</div><div class="home-shortcuts">'+a("learn/potential","Equilibrium & thermodynamics")+a("learn/interface","Electrode–electrolyte interfaces")+a("learn/cv-method","Voltammetry & measurement")+a("reactions","Electrocatalytic reaction library")+'</div></section>' +
      '<div class="sectionhead"><h2>Reaction encyclopedia</h2>'+a("reactions","All reactions →")+'</div><div class="reaction-grid">'+reactionCatalog.slice(0,6).map(([id,abbr,label,desc])=>a(artPath(id),'<small>'+esc(abbr)+'</small><strong>'+esc(label)+'</strong><span>'+esc(desc)+'</span>',"reaction-card")).join("")+'</div>' +
      '<p class="home-orr">'+a("learn/orr-chemistry","Start the ORR sequence →")+' · '+a("learn/oer","Explore OER →")+' · '+a("learn/her","Explore HER →")+'</p>' +
      '<section class="ws-entry-grid"><div><h2>Virtual electrochemical laboratory</h2><p>Six integrated synthetic experiments, with adjustable physical parameters and measurement artifacts.</p>'+a("virtual-lab","Open virtual laboratory →","solid")+'</div><div><h2>Research analysis workspace</h2><p>Eight local analysis workflows, fit residuals, numerical exports and traceable processing.</p>'+a("research","Open research workspace →","solid")+'</div></section>'+
      '<div class="sectionhead"><h2>Interactive workbench</h2>' +
      a("explore", "All " + models.length + " tools →") +
      '</div><div class="toolgrid">' +
      [
        ["nernst", "E", "Equilibrium"],
        ["cv", "∿", "Voltammetry"],
        ["eis", "Ω", "Impedance"],
      ]
        .map(([id, s, k]) =>
          a(
            toolPath(id),
            '<b class="toolicon">' +
              s +
              "</b><small>" +
              k +
              "</small><strong>" +
              tool(id).title +
              "</strong><span>Open tool →</span>",
            "toolcard",
          ),
        )
        .join("") +
      "</div>" +
      (!url("").startsWith("#/")?'<section class="install-panel" id="install"><div><h2>Install ElectroChem Atlas</h2><p>Open the Atlas from your phone or desktop home screen. The library is available offline after initial preparation.</p><p id="install-status" class="model-scope">Use your browser’s installation or Add to Home Screen command.</p><p id="offline-status" role="status" class="model-scope"></p></div><div class="install-actions"><button type="button" class="solid" id="install-atlas">Install / Add to Home Screen</button><a href="'+url("")+'offline.html">Open standalone offline edition ↓</a></div></section>':"")+
      '<div class="sectionhead"><h2>Browse chapters</h2>' +
      a("paths", "Introductory learning path →") +
      '</div><div class="chapgrid">' +
      chaptersUI +
      "</div>";
  } else if (route === "learn")
    body =
      heading(
        "LEARN",
        "Chapters",
        "Browse 14 chapters or follow a guided reading sequence.",
      ) +
      a("paths", "Choose a learning path →", "solid") +
      '<div class="chapgrid lower">' +
      chaptersUI +
      "</div>";
  else if (route === "reactions")
    body=heading("REACTIONS","Electrocatalytic reactions","Compare balanced chemistry, mechanisms, catalyst families, interfacial effects, experimental methods and interpretation.") + '<div class="reaction-grid all-reactions">' + reactionCatalog.map(([id,abbr,label,desc])=>a(artPath(id),'<small>'+esc(abbr)+'</small><strong>'+esc(label)+'</strong><span>'+esc(desc)+'</span>',"reaction-card")).join("")+'</div><h2>Common principles</h2>'+rows([["learn/electrocatalyst-metrics","Activity, selectivity and durability","Normalization, product balance and stability","Article"],["learn/pcet","Proton-coupled electron transfer","Formal and microscopic mechanisms","Article"],["learn/adsorption","Surface coverage","Binding and occupancy","Article"]]);
  else if (route === "paths")
    body =
      heading(
        "LEARN",
        "Learning paths",
        "Fifteen structured pathways from introductory concepts to advanced experimental interpretation. Each step opens a lesson.",
      ) +
      paths
        .map(
          ([t, d, ids]) =>
            "<section class=\"learning-path\"><h2>" +
            t +
            "</h2><p>" +
            d +
            "</p><ol>" +
            ids
              .split(" ")
              .map((id) => "<li>" + al(id) + "</li>")
              .join("") +
            "</ol></section>",
        )
        .join("");
  else if (route === "explore")
    body =
      heading(
        "EXPLORE",
        "Interactive workbench",
        "Change a parameter, inspect the predicted response, and export the numerical series.",
      ) +
      '<p class="meta">'+models.length+' scientific models · Use search or open a subject group.</p>'+
      '<h2>Foundational and established models</h2>'+rows(models.filter(m=>!m.sweep).map(m=>[toolPath(m.id),m.title,m.question,"Model"]))+
      '<h2>Extended model library</h2>'+Object.entries(topicToolsV03).map(([id,list])=>'<details class="panel"><summary>'+esc(article(id).title)+' · '+list.length+'</summary>'+rows(list.map(key=>{const m=tool(key);return [toolPath(key),m.title,m.question,"Model"];}))+'</details>').join("");
  else if (route.startsWith("explore/")) {
    let m = tool(route.slice(8));
    body =
      heading("EXPLORE / INTERACTIVE MODEL", m.title, m.question) +
      typeset(m) + symbolTable(m.id) + "<p>" +
      m.scope +
      '</p><section id="model"></section><h2>Read alongside</h2>' +
      topics
        .filter((t) => t.tool === m.id || (topicToolsV03[t.id]||[]).includes(m.id) || (reactionDetails[t.id]?.tools||[]).includes(m.id))
        .map((t) => "<p>" + al(t.id) + "</p>")
        .join("");
  } else if (route.startsWith("learn/")) {
    const t=article(route.slice(6)),d=reactionDetails[t.id],m=t.tool?tool(t.tool):topicToolsV03[t.id]?.length?tool(topicToolsV03[t.id][0]):null;
    const refs=Object.hasOwn(topicRefs,t.id)?topicRefs[t.id]:t.ch===3?[0,6]:t.id==="orr-chemistry"?[4,5,7]:["collection","pd-case","orr-balance","peroxide"].includes(t.id)?[1,3]:t.id==="rotation"?[1,2]:[6];
    const toc=[["principle","Physical principles"],...(d?[["stoichiometry","Balanced reactions"],["mechanism","Mechanism & pathways"],...d.sections.map(([h],i)=>["reaction-"+i,h])]:[]),...(m?[["equations","Equations & symbols"],["interactive","Interactive exploration"]]:[]),["experiment","Experimental design"],["limits","Interpretation & artifacts"],["knowledge","Knowledge check"],["references","References"]];
    const routeAnchor=key=>url(route)+(url(route).startsWith("#/")?"?open=":"#")+key;
    const additional=[...new Set([...(d?.tools||[]),...(topicToolsV03[t.id]||[])])];
    const picker=additional.length&&m?'<label class="model-picker">Choose a scientific model<select id="article-model-picker">'+[...new Set([m.id,...additional])].map(id=>'<option value="'+esc(id)+'">'+esc(tool(id).title)+'</option>').join("")+'</select></label>':"";
    body=heading("CHAPTER "+String(t.ch).padStart(2,"0")+" / "+chapters[t.ch-1].toUpperCase(),t.title,t.summary)+
    '<div class="meta">Teaching article · Independent scientific review pending · 6 Dec 2026</div><article><details class="article-toc" open><summary>On this page</summary><nav aria-label="Article contents">'+toc.map(([id,label])=>'<a href="'+routeAnchor(id)+'">'+esc(label)+'</a>').join("")+'</nav></details><h2 id="principle">Physical principles</h2><p>'+t.body+'</p>'+
    (d?reactionSection(t.id):generalFigure(t.id))+
    (m?'<h2 id="equations">Equations and definitions</h2>'+typeset(m)+symbolTable(m.id)+'<p class="model-scope"><strong>Model assumptions.</strong> '+esc(m.scope)+'</p>':"")+
    '<section class="example">'+kicker("WORKED EXAMPLE")+'<p>'+t.example+'</p></section>'+
    (m?'<h2 id="interactive">Interactive exploration</h2><div class="embedded-model">'+picker+'<div id="active-model-description"><p>'+esc(m.question)+'</p></div><section id="model" data-article-model="'+m.id+'"></section><p id="active-model-link">'+a(toolPath(m.id),"Open full tool →")+'</p></div>':"")+
    '<h2 id="experiment">Experimental design</h2><p>'+t.control+'</p><h2 id="limits">Limits of interpretation</h2><p>'+t.limit+'</p><h2 id="knowledge">Knowledge check</h2><details class="check"><summary>Knowledge check · '+t.question+'</summary><p>'+t.answer+'</p></details><h2>Continue reading</h2><ul>'+t.related.map(id=>"<li>"+al(id)+"</li>").join("")+'</ul>'+(additional.length?'<h2>Related interactive models</h2><ul>'+additional.map(id=>'<li>'+tl(id)+'</li>').join('')+'</ul>':'')+'<h2 id="references">Sources and further reading</h2>'+
    (refs.length?refs.map(i=>'<p><a href="'+sources[i][1]+'">'+sources[i][0]+'</a><br><span class="source-note">'+esc(sources[i][2])+'</span></p>').join(""):'<p>Topic-specific reference verification is pending. See the shared reference library; this lesson is not independently reviewed.</p>')+
    a("reference","Glossary and equation index →")+"</article>";
  } else if (route === "virtual-lab")
    body=heading("VIRTUAL LAB","Virtual electrochemical laboratory","Run controlled synthetic experiments, introduce measurement artifacts and transfer the resulting traces to analysis.")+wsLabMarkup(url);
  else if (route === "research")
    body=heading("RESEARCH WORKSPACE","Advanced experimental data analysis","Analyze local numeric traces without uploading experimental data. Document all transformations.")+wsAnalysisMarkup();
  else if (route === "audit")
    body=heading("SCIENTIFIC REVIEW","Scientific review register","Inspect assigned sources, model assumptions and independent review status for every current article and numerical tool.")+wsAuditMarkup(url);
  else if (route === "lab")
    body =
      heading(
        "LAB",
        "Experimental methods",
        "Use these teaching protocols to plan controls and decide what a measurement can establish.",
      ) +
      a("virtual-lab","Open virtual experiments →","solid") +
      '<p class="notice">For bench work, use your institution’s approved SOP for acids, oxidizers, gases, electrical equipment and rotating hardware.</p>' +
      '<p class="meta">'+protocols.length+' protocols · Teaching and interpretation guides, not approved laboratory SOPs.</p>' + protocols
        .map(
          ([t, id, g, s, q, c], i) =>
            '<details class="panel" id="protocol-' +
            i +
            '"><summary>' +
            t +
            "</summary><p>" +
            g +
            "</p><h3>Setup</h3><p>" +
            s +
            "</p><h3>Sequence</h3><p>" +
            q +
            "</p><h3>Quality check</h3><p>" +
            c +
            "</p>" +
            al(id) +
            "</details>",
        )
        .join("");
  else if (route === "analyze")
    body =
      heading(
        "ANALYZE",
        "Data analysis and troubleshooting",
        "Start with the observed symptom. Each diagnostic suggests a control and a direction of bias.",
      ) +
      a("research","Open advanced research analysis →","solid") + dataWorkbenchMarkup() + "<h2>Experimental diagnostics</h2>" + trouble
        .map(
          ([s, id, d], i) =>
            '<details class="panel" id="symptom-' +
            i +
            '"><summary>' +
            s +
            "</summary><p>" +
            d +
            "</p>" +
            al(id) +
            "</details>",
        )
        .join("");
  else if (route === "reference")
    body =
      heading(
        "REFERENCE",
        "Field reference",
        "Look up a term, inspect an equation, or trace a convention to its source.",
      ) +
      "<h2>Glossary</h2><dl>" +
      Object.entries(glossary)
        .map(([k, v]) => "<dt>" + k + "</dt><dd>" + v + "</dd>")
        .join("") +
      "</dl><h2>Constants and conventions</h2><p>F = 96,485.33212 C/mol. R = 8.314462618 J/(mol K). Positive current denotes oxidation. 1 mM = 10⁻⁶ mol/cm³ = 1 mol/m³. Every potential needs a named reference.</p><h2>Reference scales</h2><p>SHE has a defined standard potential of 0 V. RHE follows the hydrogen equilibrium at the electrolyte pH. Ag/AgCl, SCE and Hg/HgO require their filling electrolyte and a temperature-specific offset. Use the measured offset in the converter.</p><table><caption>Nominal offsets vs SHE at 25 °C · CEOCOR Table 1</caption><thead><tr><th>Reference / filling solution</th><th>Offset (V)</th></tr></thead><tbody><tr><td>Ag/AgCl · 3 M KCl</td><td>+0.210</td></tr><tr><td>Ag/AgCl · saturated KCl</td><td>+0.197</td></tr><tr><td>SCE · saturated KCl</td><td>≈ +0.240</td></tr></tbody></table><h2>Equation index</h2>" +
      models.map((m) => '<details class="panel equation-entry"><summary>'+tl(m.id)+'</summary>'+typeset(m)+symbolTable(m.id)+'</details>').join("") +
      "<h2>Source library</h2>" +
      sources
        .map(
          ([t, u, d]) =>
            '<p><a href="' + u + '">' + t + "</a><br>" + d + "</p>",
        )
        .join("");
  else if (route === "rights")
    body=heading("ABOUT","Rights, attribution and scientific responsibility","ElectroChem Atlas is an independent project maintained by Dr. Pouya Hosseini.")+
      '<article><p>Official site: <a href="https://electrochematlas.github.io/">ElectroChem Atlas</a> · Project maintainer: <a href="https://drpouyahosseini.github.io/">Dr. Pouya Hosseini</a>.</p><h2>Copyright and brand</h2><p>© 2026 ElectroChem Atlas contributors and the respective rights holders. The project name, visual identity and designated reserved materials are excluded from blanket reuse permission. Do not impersonate the official Atlas or imply endorsement. Scientific facts, ideas and equations are not claimed as exclusive property.</p><h2>Existing licenses</h2><p>Previously published software remains available under MIT and previously published educational content under CC BY 4.0, subject to their original conditions. The scope of these licenses and the separately designated reserved PWA and research workspace materials is set out in the <a href="https://github.com/ElectroChemAtlas/electrochematlas.github.io/blob/main/RIGHTS.md">rights notice</a> and <a href="https://github.com/ElectroChemAtlas/electrochematlas.github.io/blob/main/LICENSING.md">licensing policy</a>. Historical grants and statutory exceptions are unaffected.</p><h2>Citation</h2><p>ElectroChem Atlas contributors (maintainer: Pouya Hosseini), <em>ElectroChem Atlas</em>, version 0.5, 2026, https://electrochematlas.github.io/. Cite original publications separately. See <a href="https://github.com/ElectroChemAtlas/electrochematlas.github.io/blob/main/CITATION.cff">citation metadata</a>.</p><h2>Privacy and educational use</h2><p>Interactive calculations and imported numerical traces are processed locally. Installation caches published static files, not user datasets. The hosting provider may process standard network requests. There is no account, tracking script or external calculation service in the Atlas. Models and articles are teaching materials pending independent scientific review; laboratory guides are not authorized SOPs. No institutional affiliation or endorsement is implied.</p></article>';
  else if (route === "search")
    body =
      heading(
        "INDEX",
        "Search the atlas",
        "Find an article, model, method, definition or diagnostic.",
      ) +
      search +
      '<div id="results"></div>';
  else
    body =
      heading(
        "404",
        "Page unavailable",
        "Use the chapter index to find a published lesson.",
      ) + a("learn", "Open chapters →");
  if (route.startsWith("learn/") && orrSequence.includes(route.slice(6))) {
    let id = route.slice(6),
      i = orrSequence.indexOf(id),
      [q, ans] = orrChecks[id];
    let extra =
      '<details class="check"><summary>Knowledge check · ' +
      q +
      "</summary><p>" +
      ans +
      "</p></details>";
    if (id === "pd-case")
      extra +=
        '<h2 id="controls">Seven controls for an apparent two-electron result</h2>' +
        orrControls
          .map(
            ([label, goal, limit]) =>
              '<details class="panel"><summary>' +
              label +
              "</summary><p>" +
              goal +
              "</p><p><strong>Interpretive limit.</strong> " +
              limit +
              "</p></details>",
          )
          .join("");
    extra +=
      '<div class="sequence">' +
      kicker("ORR LEARNING SEQUENCE · " + (i + 1) + " OF 6") +
      "<ol>" +
      orrSequence
        .map(
          (key) =>
            "<li>" +
            (key === id
              ? '<strong aria-current="page">' +
                article(key).title +
                "</strong>"
              : al(key)) +
            "</li>",
        )
        .join("") +
      "</ol></div>";
    body = body.replace(
      "<h2>Continue reading</h2>",
      extra + "<h2>Continue reading</h2>",
    );
  }
  if (route.startsWith("learn/")) {
    let id = route.slice(6),
      pre = prerequisites[id] || [];
    if (pre.length)
      body = body.replace(
        "<article>",
        '<article><p class="pre">Prerequisites · ' +
          pre.map(al).join(" · ") +
          "</p>",
      );
    if (id === "collection")
      body = body.replace(
        '<section class="example">',
        ringDiagram + '<section class="example">',
      );
  }
  const nav = (r, t) =>
    a(
      r,
      '<span class="ico" aria-hidden="true">' + icons[t] + "</span>" + t,
      "navlink " +
        ((r && route.split("/")[0] === r) || route === r ? "active" : ""),
    );
  return (
    '<a class="skip" href="#main">Skip to content</a><header>' +
    a(
      "",
      '<span class="mark">E<span>c</span></span><strong>ElectroChem <em>Atlas</em></strong>',
      "brand",
    ) +
    '<div class="actions"><button id="theme" aria-label="Change color theme">◐ <span>Theme</span></button><button id="menu" aria-expanded="false" aria-controls="side">☰ Menu</button></div></header><aside id="side"><nav aria-label="Main navigation">' +
    nav("", "Home") +
    parts.map((t) => nav(t.toLowerCase(), t)).join("") +
    '</nav><div class="sidemore">' +
    kicker("STUDY GUIDE") +
    a("paths", "Learning paths →") +
    a("virtual-lab","Virtual laboratory →") + a("research","Research analysis →") +
    a("search", "Search the atlas") +
    a("rights","Rights & attribution") + a("audit","Scientific review register") +
    (!url("").startsWith("#/")?'<a href="'+url("")+'#install">Install Atlas ↓</a>':"") +
    '<details class="side-chapters"><summary>Chapter index</summary>'+chapters.map((name,i)=>'<a href="'+url("learn")+(url("learn").startsWith("#/")?"?open=":"#")+"chapter-"+(i+1)+'">'+esc(String(i+1).padStart(2,"0")+" · "+name)+'</a>').join("")+'</details>' +
    (!url("").startsWith("#/")?'<a href="'+url("")+'offline.html">Offline edition ↓</a>':"") +
    '</div></aside><main id="main" tabindex="-1">' +
    body +
    ('<footer><div>© 2026 ElectroChem Atlas contributors · Maintained by <a href="https://drpouyahosseini.github.io/">Dr. Pouya Hosseini</a> · '+a("rights","Rights & attribution")+' · <a href="https://github.com/ElectroChemAtlas/electrochematlas.github.io">Repository</a></div><span>Scientific review pending</span></footer></main>')
  );
}
