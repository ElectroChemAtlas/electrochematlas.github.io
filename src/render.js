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
    : route.startsWith("materials/") ? libMaterials.find(m=>m[0]===route.slice(10))?.[2] : route.startsWith("characterization/") ? libMethods.find(m=>m[0]===route.slice(17))?.[1] : route.startsWith("learn/")
      ? article(route.slice(6))?.title
      : route === "explore/ir-tafel" ? "Influence of iR Compensation on Tafel Analysis" : route.startsWith("explore/")
        ? tool(route.slice(8))?.title
        : parts.find((x) => x.toLowerCase() === route) ||
          { search: "Search", paths: "Learning paths", rights: "Rights and attribution", "virtual-lab":"Virtual laboratory", research:"Research analysis", audit:"Scientific review register",materials:"Materials atlas",characterization:"Characterization atlas", "knowledge-map":"Knowledge map","surface-explorer":"Crystallographic surface explorer","mechanism-library":"Molecular mechanism library","advanced-lab":"Advanced virtual experiments",comparison:"Scientific comparison" }[route];
// Phase E: one primary subject and explicitly assigned teaching level per existing lesson.
// Levels are editorial recommendations, not assessment or scientific certification.
const curriculumSubjects=[
 ["foundations","Foundations",[1,2,3]],
 ["kinetics-transport","Kinetics & transport",[4,5]],
 ["methods","Electrochemical methods",[6]],
 ["practice","Experimental design & research practice",[7,14]],
 ["materials","Surface science & materials",[8]],
 ["reactions","Electrocatalysis & reactions",[9]],
 ["characterization","Characterization",[10]],
 ["applications","Devices, corrosion & electroanalysis",[11,12,13]]
];
const curriculumLevels=[
 ["foundations","Foundations","electron-balance cell potential reference-scale interface exchange diffusion rotation cv-method electrolytes faradaic water-stability electrochemical-potential ohmic potentiostat migration chronoamperometry coulometry capacity"],
 ["advanced","Advanced Methods","collection tafel-method impedance area orr-chemistry orr-balance peroxide spectroscopy mixed-potential deposition adsorption double-layer-charging pcet microelectrodes cell-geometry surface-state nanoparticles oer her hor hpor co2rr no3rr nrr alcohol-oxidation xps xas infrared uvvis microscopy passivation nucleation battery devices supercapacitors sensors gcs-interface kl-method cpe-method warburg-method xrd eqcm-method chloride-oxidation co-oxidation formic-oxidation co-reduction ammonia-oxidation urea-oxidation sulfite-oxidation quinone-redox aprotic-oxygen copper-deposition iodide-redox"],
 ["research","Research Practice","calibration validation rate-control electrocatalyst-metrics uncertainty data-processing"]
];
function curriculumRecords(){
 const assigned=new Map();
 for(const [key,label,ids] of curriculumLevels)for(const id of ids.split(" ")){
  if(assigned.has(id))throw Error("Duplicate curriculum level: "+id);
  assigned.set(id,[key,label]);
 }
 const records=topics.map(t=>{
  const groups=curriculumSubjects.filter(g=>g[2].includes(t.ch)),level=assigned.get(t.id);
  if(groups.length!==1||!level)throw Error("Unclassified lesson: "+t.id);
  const reaction=reactionCatalog.find(r=>r[0]===t.id);
  return {id:t.id,route:artPath(t.id),chapter:t.ch,subject:groups[0][0],level:level[0],levelLabel:level[1],title:t.title,objective:t.summary,prerequisites:prerequisites[t.id]||[],aliases:[t.id,chapters[t.ch-1],...(reaction||[])]};
 });
 if(assigned.size!==records.length||new Set(records.map(r=>r.id)).size!==records.length)throw Error("Stale or duplicate curriculum record");
 return records;
}
function curriculumIndexMarkup(url){
 const records=curriculumRecords();
 const options=(groups,key)=>groups.map(g=>'<option value="'+g[0]+'">'+esc(g[1])+' ('+records.filter(r=>r[key]===g[0]).length+')</option>').join("");
 return '<section id="curriculum-index" aria-label="Curriculum lesson index"><h2>Find a lesson</h2><p>Choose a subject and suggested study level. Each lesson remains directly accessible; levels describe a reading emphasis, not a qualification.</p>'+
 '<div id="curriculum-controls" hidden><div class="curriculum-filters"><label>Subject<select id="curriculum-subject"><option value="all">All subjects ('+records.length+')</option>'+options(curriculumSubjects,"subject")+'</select></label><label>Study level<select id="curriculum-level"><option value="all">All levels ('+records.length+')</option>'+options(curriculumLevels,"level")+'</select></label><label>Search lessons<input id="curriculum-query" type="search" placeholder="Name, acronym or learning goal"></label><button id="curriculum-reset" type="button">Reset filters</button></div><p id="curriculum-status" class="catalog-status" role="status">'+records.length+' lessons · Select a chapter to browse.</p></div>'+
 '<div class="chapgrid lower">'+chapters.map((name,i)=>{
  const list=records.filter(r=>r.chapter===i+1),subject=curriculumSubjects.find(g=>g[2].includes(i+1))[0];
  return '<details class="chapter" id="chapter-'+(i+1)+'" data-curriculum-chapter data-curriculum-subject="'+subject+'"><summary><span>'+String(i+1).padStart(2,"0")+'</span>'+esc(name)+' <small data-curriculum-count>'+list.length+'</small></summary>'+
  list.map(r=>'<div class="curriculum-lesson" data-lesson-id="'+esc(r.id)+'" data-learn-level="'+r.level+'" data-learn-search="'+esc([r.title,r.objective,r.levelLabel,...r.aliases].join(" "))+'"><a href="'+url(r.route)+'"><strong>'+esc(r.title)+'</strong></a><small>'+esc(r.levelLabel)+'</small><p>'+esc(r.objective)+'</p></div>').join("")+'</details>';
 }).join("")+'</div></section>';
}

function page(route, url) {
  const a = (r, s, cls = "") =>
    '<a class="' + cls + '" href="' + url(r) + '">' + s + "</a>";
  const al = (id) => a(artPath(id), article(id).title),
    tl = (id) => a(toolPath(id), tool(id).title);
  const kicker = (s) => '<div class="kicker">' + s + "</div>";
  const heading = libPageHeader;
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
    body = atlasHomePage(url,search,chaptersUI);
  } else if (route === "learn")
    body =
      heading(
        "LEARN",
        "Electrochemistry curriculum",
        "Explore scientific subjects from foundations to research practice, or follow a guided reading sequence.",
      ) +
      a("paths", "Choose a learning path →", "solid") + libSectionLinks(url,[["materials","Materials atlas","Working-state chemistry and catalyst families","Lab"],["characterization","Characterization","Spectroscopy, microscopy and analytical probes","Research"],["knowledge-map","Knowledge map","Explore connected concepts","Paths"]]) +
      curriculumIndexMarkup(url);
  else if (route==="materials"||route.startsWith("materials/"))
    body=heading("MATERIALS",route==="materials"?"Materials and catalyst atlas":esc(libMaterials.find(m=>m[0]===route.slice(10))[2]),"Structure, working-state chemistry, stability and experimental evidence.")+libMaterialPage(route==="materials"?null:route.slice(10),url);
  else if (route==="characterization"||route.startsWith("characterization/"))
    body=heading("CHARACTERIZATION",route==="characterization"?"Spectroscopy and characterization atlas":esc(libMethods.find(m=>m[0]===route.slice(17))[1]),"Physical principles, measurement geometry, quantitative relations and interpretation.")+libMethodPage(route==="characterization"?null:route.slice(17),url);
  else if(["surface-explorer","mechanism-library","advanced-lab","comparison"].includes(route))
    body=heading("SCIENTIFIC ATLAS",titleFor(route),"Interactive teaching workspaces with explicit scientific assumptions.")+advPage(route,url);
  else if(route==="knowledge-map")
    body=heading("KNOWLEDGE MAP","Explore scientific connections","Follow editorial links between electrochemical concepts.")+libMapMarkup(url);
  else if (route === "reactions")
    body=heading("REACTIONS","Electrocatalytic reactions","Compare balanced chemistry, mechanisms, catalyst families, interfacial effects, experimental methods and interpretation.") + atlasCatalogFilters(atlasReactionGroups,reactionCatalog,"reaction-catalog")+'<div id="reaction-catalog" class="reaction-grid all-reactions illustrated-reactions">' + reactionCatalog.map(([id,abbr,label,desc])=>'<a class="reaction-card" data-atlas-category="'+atlasCategory(atlasReactionGroups,id)+'" href="'+url(artPath(id))+'">'+'<div class="reaction-top"><small>'+esc(abbr)+'</small>'+(libMoleculeIds.has(id)?atlasMiniMolecule(id):mpCardIcon(id))+'</div><strong>'+esc(label)+'</strong><span>'+esc(desc)+'</span></a>').join("")+'</div><h2>Common principles</h2>'+rows([["learn/electrocatalyst-metrics","Activity, selectivity and durability","Normalization, product balance and stability","Article"],["learn/pcet","Proton-coupled electron transfer","Formal and microscopic mechanisms","Article"],["learn/adsorption","Surface coverage","Binding and occupancy","Article"]]);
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
      libSectionLinks(url,[["explore/nernst","Thermodynamics","Activities and equilibrium potentials","Reference"],["explore/cv","Voltammetry","Reversible solution CV","Explore"],["explore/eis","Impedance","Complex frequency response","Research"]])+'<p class="meta">'+models.length+' standard scientific models · Use search or open a subject group.</p>'+libSectionLinks(url,[["explore/ir-tafel","Influence of iR Compensation on Tafel Analysis","Intrinsic, local and fitted slopes · residual resistance · measurement artifacts","Specialist simulator"]])+
      '<h2>Foundational and established models</h2>'+atlasModelGroups.map(([label,ids])=>{const list=models.filter(m=>!m.sweep&&ids.split(" ").includes(m.id));return list.length?atlasIndex(label,rows(list.map(m=>[toolPath(m.id),m.title,m.question,"Model"])),list.length):"";}).join("")+(()=>{const list=models.filter(m=>!m.sweep&&!atlasModelGroups.some(g=>g[1].split(" ").includes(m.id)));return list.length?atlasIndex("Other established models",rows(list.map(m=>[toolPath(m.id),m.title,m.question,"Model"])),list.length):"";})()+
      '<h2>Extended model library</h2>'+atlasIndex("Browse advanced models by scientific topic",atlasIndexSearch("extended-model-index","Search model titles or scientific topics…")+'<div id="extended-model-index">'+Object.entries(topicToolsV03).map(([id,list])=>atlasIndex(article(id).title,rows(list.map(key=>{const m=tool(key);return [toolPath(key),m.title,m.question,"Model"];})),list.length)).join("")+'</div>',Object.keys(topicToolsV03).length);
  else if (route === "explore/ir-tafel")
    body=heading("EXPLORE / ELECTROCHEMICAL KINETICS · MEASUREMENT ARTIFACTS","Influence of iR Compensation on Tafel Analysis","Explore how residual resistance, total current and fitting range change apparent Tafel slopes while intrinsic kinetics stay constant.")+irTafelMarkup(url);
  else if (route.startsWith("explore/")) {
    let m = tool(route.slice(8));
    body =
      heading("EXPLORE / INTERACTIVE MODEL", m.title, m.question) +
      typeset(m) + symbolTable(m.id) + "<p>" +
      m.scope +
      '</p><section id="model"></section>'+modelSourceMarkup(m)+'<h2>Read alongside</h2>' +
      topics
        .filter((t) => t.tool === m.id || (topicToolsV03[t.id]||[]).includes(m.id) || (reactionDetails[t.id]?.tools||[]).includes(m.id))
        .map((t) => "<p>" + al(t.id) + "</p>")
        .join("");
  } else if (route.startsWith("learn/")) {
    const t=article(route.slice(6)),d=reactionDetails[t.id],m=t.tool?tool(t.tool):topicToolsV03[t.id]?.length?tool(topicToolsV03[t.id][0]):null;
    const refs=assignedTopicRefs(t),education=curriculumRecords().find(r=>r.id===t.id);
    const toc=[["principle","Physical principles"],...(d?[["stoichiometry","Balanced reactions"],["mechanism","Mechanism & pathways"],...d.sections.map(([h],i)=>["reaction-"+i,h])]:[]),...(m?[["equations","Equations & symbols"],["interactive","Interactive exploration"]]:[]),["experiment","Experimental design"],["limits","Interpretation & artifacts"],["knowledge","Knowledge check"],["references","References"]];
    const routeAnchor=key=>url(route)+(url(route).startsWith("#/")?"?open=":"#")+key;
    const additional=[...new Set([...(d?.tools||[]),...(topicToolsV03[t.id]||[])])];
    const picker=additional.length&&m?'<label class="model-picker">Choose a scientific model<select id="article-model-picker">'+[...new Set([m.id,...additional])].map(id=>'<option value="'+esc(id)+'">'+esc(tool(id).title)+'</option>').join("")+'</select></label>':"";
    body=heading("CHAPTER "+String(t.ch).padStart(2,"0")+" / "+chapters[t.ch-1].toUpperCase(),t.title,t.summary)+
    '<div class="meta">Teaching article · '+esc(education.levelLabel)+' · Independent scientific review pending · 6 Dec 2026</div><article>'+(education.prerequisites.length&&!orrSequence.includes(t.id)?'<p class="pre">Suggested prerequisites · '+education.prerequisites.map(al).join(" · ")+'</p>':"")+'<details class="article-toc" open><summary>On this page</summary><nav aria-label="Article contents">'+toc.map(([id,label])=>'<a href="'+routeAnchor(id)+'">'+esc(label)+'</a>').join("")+'</nav></details><h2 id="principle">Physical principles</h2><p>'+t.body+'</p>'+
    (d?reactionSection(t.id,url):generalFigure(t.id))+
    (m?'<h2 id="equations">Equations and definitions</h2>'+typeset(m)+symbolTable(m.id)+'<p class="model-scope"><strong>Model assumptions.</strong> '+esc(m.scope)+'</p>':"")+
    '<section class="example">'+kicker("WORKED EXAMPLE")+'<p>'+t.example+'</p></section>'+
    (m?'<h2 id="interactive">Interactive exploration</h2><div class="embedded-model">'+picker+'<div id="active-model-description"><p>'+esc(m.question)+'</p></div><section id="model" data-article-model="'+m.id+'"></section><p id="active-model-link">'+a(toolPath(m.id),"Open full tool →")+'</p></div>':"")+
    '<h2 id="experiment">Experimental design</h2><p>'+t.control+'</p><h2 id="limits">Limits of interpretation</h2><p>'+t.limit+'</p><h2 id="knowledge">Knowledge check</h2><details class="check"><summary>Knowledge check · '+t.question+'</summary><p>'+t.answer+'</p></details><h2>Continue reading</h2><ul>'+t.related.map(id=>"<li>"+al(id)+"</li>").join("")+'</ul>'+libArticleNavigation(t.id,url)+(additional.length?'<h2>Related interactive models</h2><ul>'+additional.map(id=>'<li>'+tl(id)+'</li>').join('')+'</ul>':'')+'<h2 id="references">Sources and further reading</h2>'+
    (refs.length?refs.map(i=>'<p><a href="'+sources[i][1]+'">'+sources[i][0]+'</a><br><span class="source-note">'+esc(sources[i][2])+'</span></p>').join(""):'<p>Topic-specific reference verification is pending. See the shared reference library; this lesson is not independently reviewed.</p>')+
    a("reference","Glossary and equation index →")+"</article>";
  } else if (route === "virtual-lab")
    body=heading("VIRTUAL LAB","Virtual electrochemical laboratory","Run controlled synthetic experiments, introduce measurement artifacts and transfer the resulting traces to analysis.")+wsLabMarkup(url)+libSectionLinks(url,[["advanced-lab","Advanced virtual experiments","Surface redox, nucleation, mass and spectroscopy","Virtual"]]);
  else if (route === "research")
    body=heading("RESEARCH WORKSPACE","Advanced experimental data analysis","Analyze local numeric traces without uploading experimental data. Document all transformations.")+rdWorkspaceMarkup(wsAnalysisMarkup());
  else if (route === "audit")
    body=heading("SCIENTIFIC REVIEW","Scientific review register","Inspect assigned sources, model assumptions and independent review status for every current article and numerical tool.")+wsAuditMarkup(url);
  else if (route === "lab")
    body =
      heading(
        "LAB",
        "Experimental methods",
        "Use these teaching protocols to plan controls and decide what a measurement can establish.",
      ) +
      a("virtual-lab","Open virtual experiments →","solid") + libSectionLinks(url,[["characterization","Characterization methods","Instrument principles and experimental controls","Research"],["analyze","Experimental diagnosis","Find controls for unexpected results","Analyze"]]) +
      '<p class="notice">For bench work, use your institution’s approved SOP for acids, oxidizers, gases, electrical equipment and rotating hardware.</p>' +
      '<p class="meta">'+protocols.length+' protocols · Teaching and interpretation guides, not approved laboratory SOPs.</p>' + atlasProtocolMarkup(al);
  else if (route === "analyze")
    body =
      heading(
        "ANALYZE",
        "Data analysis and troubleshooting",
        "Start with the observed symptom. Each diagnostic suggests a control and a direction of bias.",
      ) +
      a("research","Open advanced research analysis →","solid") + libDiagnosticMarkup() + dataWorkbenchMarkup() + "<h2>Experimental diagnostics</h2>" + trouble
        .map(
          ([s, id, d], i) =>
            '<details class="panel" id="' +
            troubleAnchor(i) +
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
      '<h2>Glossary</h2>'+atlasIndex("Browse definitions",atlasIndexSearch("glossary-index","Search terms and definitions…")+'<dl id="glossary-index">'+Object.entries(glossary).map(([k,v])=>'<div class="glossary-entry"><dt>'+k+'</dt><dd>'+v+'</dd></div>').join("")+'</dl>',Object.keys(glossary).length)+
      "<h2>Constants and conventions</h2><p>F = 96,485.33212 C/mol. R = 8.314462618 J/(mol K). Positive current denotes oxidation. 1 mM = 10⁻⁶ mol/cm³ = 1 mol/m³. Every potential needs a named reference.</p><h2>Reference scales</h2><p>SHE has a defined standard potential of 0 V. RHE follows the hydrogen equilibrium at the electrolyte pH. Ag/AgCl, SCE and Hg/HgO require their filling electrolyte and a temperature-specific offset. Use the measured offset in the converter.</p><table><caption>Nominal offsets vs SHE at 25 °C · CEOCOR Table 1</caption><thead><tr><th>Reference / filling solution</th><th>Offset (V)</th></tr></thead><tbody><tr><td>Ag/AgCl · 3 M KCl</td><td>+0.210</td></tr><tr><td>Ag/AgCl · saturated KCl</td><td>+0.197</td></tr><tr><td>SCE · saturated KCl</td><td>≈ +0.240</td></tr></tbody></table><h2>Equation index</h2>" +
      atlasIndex("Browse equations",atlasIndexSearch("equation-index","Search equation or model…")+'<div id="equation-index">'+models.map((m) => '<details class="panel equation-entry"><summary>'+tl(m.id)+'</summary>'+typeset(m)+symbolTable(m.id)+'</details>').join("")+'</div>',models.length) +
      "<h2>Source library</h2>" +
      atlasIndex("Browse scientific sources",atlasIndexSearch("source-index","Search titles or source descriptions…")+'<div id="source-index">'+sources.map(([t,u,d])=>'<p><a href="'+u+'">'+t+'</a><br>'+d+'</p>').join("")+'</div>',sources.length);
  else if (route === "rights")
    body=heading("ABOUT","Rights, attribution and scientific responsibility","ElectroChem Atlas is an independent project created and maintained by Dr. Pouya Hosseini.")+
      '<article><p>Official site: <a href="https://electrochematlas.github.io/">ElectroChem Atlas</a> · Project creator and maintainer: <a href="https://drpouyahosseini.github.io/">Dr. Pouya Hosseini</a>.</p><h2>Copyright and brand</h2><p>Created by Dr. Pouya Hosseini. © 2026 Pouya Hosseini and the respective contributors and rights holders, to the extent rights are held. The original project identity and separately designated reserved material, including the new cell artwork, are not covered by blanket MIT or CC BY grants. Permission covers ordinary official Atlas use, including educational study, offline installation and numerical exports. Other copying, adaptation or redistribution of protected reserved material requires permission unless permitted by law or platform terms. Do not impersonate the official Atlas or imply endorsement. Scientific facts, ideas, methods and equations are not claimed as exclusive property.</p><h2>Existing licenses</h2><p>Previously published software remains available under MIT and previously published educational content under CC BY 4.0, subject to their original conditions. The scope of these licenses and the separately designated reserved materials and future contribution policy is set out in the <a href="https://github.com/ElectroChemAtlas/electrochematlas.github.io/blob/main/RIGHTS.md">rights notice</a> and <a href="https://github.com/ElectroChemAtlas/electrochematlas.github.io/blob/main/LICENSING.md">licensing policy</a>. Historical grants and statutory exceptions are unaffected. MIT permits commercial reuse with retained notices; CC BY permits commercial reuse with appropriate attribution. Public repository viewing and forking remain subject to GitHub’s terms.</p><h2>Citation</h2><p>Pouya Hosseini (project creator and maintainer), with ElectroChem Atlas contributors, <em>ElectroChem Atlas</em>, version '+ATLAS_VERSION+', 2026, https://electrochematlas.github.io/. Cite original publications separately. See <a href="https://github.com/ElectroChemAtlas/electrochematlas.github.io/blob/main/CITATION.cff">citation metadata</a>.</p><h2>Privacy and educational use</h2><p>Interactive calculations and imported numerical traces are processed locally. Installation caches published static files, not user datasets. The hosting provider may process standard network requests. There is no account, tracking script or external calculation service in the Atlas. Models and articles are teaching materials pending independent scientific review; laboratory guides are not authorized SOPs. No institutional affiliation or endorsement is implied.</p></article>';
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
    extra +=
      '<div class="sequence">' +
      kicker("ORR LEARNING SEQUENCE · " + (i + 1) + " OF " + orrSequence.length) +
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
  if(["learn/tafel-method","learn/ohmic","learn/cell","learn/exchange","learn/impedance","learn/oer","learn/orr-chemistry","learn/her","explore/tafel","explore/ir","explore/kinetics","explore/eis","research","analyze"].includes(route)){
    const link=libSectionLinks(url,[["explore/ir-tafel","Influence of iR Compensation on Tafel Analysis","Interactive residual resistance, fitting interval and local-slope simulator","Kinetics"]]);
    if(route.startsWith("learn/"))body=body.replace('<h2 id="experiment">',link+'<h2 id="experiment">');else body+=link;
  }
  const activeSection=r=>r===""?route==="":route.split("/")[0]===r;
  const nav=(r,t,icon)=>'<a class="navlink'+(activeSection(r)?' active':'')+'" href="'+url(r)+'"'+(route===r?' aria-current="page"':'')+'><span class="ico">'+atlasIcon(icon)+'</span><span>'+esc(t)+'</span></a>';
  const chapterMenu='<details class="side-chapters"><summary>'+atlasIcon("Learn")+'<span>Chapter index</span></summary>'+chapters.map((name,i)=>'<a href="'+url("learn")+(url("learn").startsWith("#/")?"?open=":"#")+"chapter-"+(i+1)+'">'+esc(String(i+1).padStart(2,"0")+" · "+name)+'</a>').join("")+'</details>';
  const offlineLinks=!url("").startsWith("#/")?'<a class="navlink" href="'+url("")+'#install"><span class="ico">'+atlasIcon("Install")+'</span><span>Install Atlas</span></a><a class="navlink" href="'+url("")+'offline.html"><span class="ico">'+atlasIcon("Install")+'</span><span>Offline edition</span></a>':"";
  const navGroups=atlasNavGroups.map(([id,label,icon,items])=>'<details class="nav-group" data-nav-group="'+id+'"'+(items.some(([r])=>activeSection(r))||(!route&&id==="learning")?" open":"")+'><summary>'+atlasIcon(icon)+'<span>'+esc(label)+'</span><span class="nav-chevron" aria-hidden="true"></span></summary><div class="nav-group-links">'+items.map(([r,t,k])=>nav(r,t,k)).join("")+(id==="learning"?chapterMenu:id==="research"?offlineLinks:"")+'</div></details>').join("");
  return (
    '<a class="skip" href="#main">Skip to content</a><header>' +
    a(
      "",
      '<span class="mark">E<span>c</span></span><strong>ElectroChem <em>Atlas</em></strong>',
      "brand",
    ) +
    '<div class="actions"><button id="theme" aria-label="Change color theme">◐ <span>Theme</span></button><button id="menu" aria-expanded="false" aria-controls="side">☰ Menu</button></div></header><aside id="side"><nav aria-label="Main navigation">' +
    nav("","Home","Home")+nav("search","Search the atlas","Search")+navGroups+
    '</nav></aside><main id="main" tabindex="-1">' +
    body +
    ('<footer><div>© 2026 respective rights holders · Created and maintained by <a href="https://drpouyahosseini.github.io/">Dr. Pouya Hosseini</a> · '+a("rights","Rights & attribution")+' · <a href="https://github.com/ElectroChemAtlas/electrochematlas.github.io">Repository</a></div><span>v'+ATLAS_VERSION+' · Scientific review pending</span></footer></main>')
  );
}
