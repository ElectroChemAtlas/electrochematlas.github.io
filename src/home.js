/* ElectroChem Atlas — original homepage illustrations and navigation.
   Newly designated project-specific visual design; see RIGHTS.md. */
const atlasGlyphs={
 Home:'<path d="M3 11 12 3l9 8v10h-6v-7H9v7H3z"/>',
 Learn:'<path d="M12 5C9 3 6 3 2 4v15c4-1 7-1 10 1 3-2 6-2 10-1V4c-4-1-7-1-10 1v15M5 8h4m-4 4h4m6-4h4m-4 4h4"/>',
 Explore:'<path d="M2 12h3c3 0 3-7 6-7s3 14 6 14 3-7 5-7"/>',
 Lab:'<path d="M8 3h8m-7 0v7L4 18a2 2 0 0 0 2 3h12a2 2 0 0 0 2-3l-5-8V3M7 15h10"/><circle cx="10" cy="17" r=".7"/><circle cx="14" cy="19" r=".7"/>',
 Analyze:'<path d="M3 3v18h18M6 17l5-6 4 3 6-8"/><circle cx="11" cy="11" r="1"/><circle cx="15" cy="14" r="1"/>',
 Reference:'<path d="M5 3h14v18H5zM8 7h8m-8 4h8m-8 4h5"/>',
 Reactions:'<path d="M3 8h17l-4-4M21 16H4l4 4M20 8l-4 4M4 16l4-4"/>',
 Virtual:'<path d="M3 4h18v13H3zM8 21h8m-4-4v4M7 12l3-4 4 4 3-5"/>',
 Research:'<path d="M3 4h18v16H3zM6 16l3-6 4 3 5-6M6 7h2"/>',
 Search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/>',
 Paths:'<circle cx="5" cy="5" r="2"/><circle cx="19" cy="19" r="2"/><path d="M5 7v5h14v5M12 12V6h7"/><path d="m16 3 3 3-3 3"/>',
 Install:'<rect x="7" y="2" width="10" height="20" rx="2"/><path d="M10 18h4m-2-12v7m-3-3 3 3 3-3"/>',
 Audit:'<path d="M12 2 21 6v6c0 5-4 8-9 10-5-2-9-5-9-10V6zM8 12l3 3 5-6"/>',
 Molecule:'<path d="M7 8l10 8M7 8l10-4M7 8l-3 10"/><circle cx="7" cy="8" r="3" fill="var(--side)"/><circle cx="17" cy="16" r="3" fill="var(--side)"/><circle cx="17" cy="4" r="2" fill="var(--side)"/><circle cx="4" cy="18" r="2" fill="var(--side)"/>',
 Materials:'<path d="M12 2 22 7v10l-10 5-10-5V7zM2 7l10 5 10-5M12 12v10"/>',
 Surface:'<path d="M2 8h20M2 15h20"/><circle cx="5" cy="5" r="2"/><circle cx="12" cy="5" r="2"/><circle cx="19" cy="5" r="2"/><circle cx="5" cy="12" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="19" cy="12" r="2"/><path d="M2 21h20"/>',
 Methods:'<path d="M3 19h18M5 19V5h4v14M12 19v-8h4v8M19 19V3"/>',
 Compare:'<rect x="3" y="4" width="7" height="16" rx="1"/><rect x="14" y="4" width="7" height="16" rx="1"/><path d="M5 9h3m8 5h3"/>',
 Rights:'<path d="M12 3v18M6 21h12M3 7h18M6 7l-4 8h8zM18 7l-4 8h8z"/>',
 Arrow:'<path d="M3 12h17m-6-6 6 6-6 6"/>'
};
function atlasIcon(name){return '<svg class="atlas-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">'+(atlasGlyphs[name]||atlasGlyphs.Reference)+'</svg>';}
function atlasMiniMolecule(id){
 const molecules={
 "orr-chemistry":[[16,22,"O"],[36,22,"O"],[65,17,"O"],[54,30,"H"],[76,30,"H"]],
 oer:[[17,17,"O"],[6,30,"H"],[29,30,"H"],[57,22,"O"],[77,22,"O"]],
 her:[[30,22,"H"],[51,22,"H"]],
 hor:[[30,22,"H"],[51,22,"H"]],
 hpor:[[28,22,"O"],[51,22,"O"],[17,10,"H"],[63,34,"H"]],
 co2rr:[[16,22,"O"],[42,22,"C"],[68,22,"O"]]
 };
 const atoms=molecules[id]||molecules["orr-chemistry"];
 const bonds=id==="orr-chemistry"?[[0,1,2],[2,3,1],[2,4,1]]:id==="oer"?[[0,1,1],[0,2,1],[3,4,2]]:id==="hpor"?[[0,1,1],[0,2,1],[1,3,1]]:id==="co2rr"?[[0,1,2],[1,2,2]]:[[0,1,1]];
 let s='<svg class="reaction-molecule" viewBox="0 0 86 44" aria-hidden="true" focusable="false">';
 for(const [a,b,n] of bonds){const [x,y]=atoms[a],[X,Y]=atoms[b];s+='<path d="M'+x+' '+(y-(n===2?2:0))+'L'+X+' '+(Y-(n===2?2:0))+(n===2?'M'+x+' '+(y+2)+'L'+X+' '+(Y+2):'')+'" fill="none" stroke="var(--muted)" stroke-width="2.3"/>';}
 for(const [x,y,t] of atoms)s+='<circle cx="'+x+'" cy="'+y+'" r="'+(t==="H"?6:9)+'" fill="'+(t==="O"?'#cc504d':t==="H"?'#79a8ed':'#627b82')+'"/><text x="'+x+'" y="'+(y+2.7)+'" text-anchor="middle" font-size="'+(t==="H"?7:8)+'" font-weight="650" fill="'+(t==="H"?'#142d44':'#fff')+'">'+t+'</text>';
 return s+'</svg>';
}

const atlasNavGroups=[
 ["learning","Learn & reactions","Learn",[["learn","Learn","Learn"],["reactions","Reactions","Reactions"],["mechanism-library","Molecular mechanisms","Molecule"],["paths","Learning paths","Paths"],["knowledge-map","Knowledge map","Paths"]]],
 ["experiments","Experiments & methods","Lab",[["lab","Lab protocols","Lab"],["virtual-lab","Virtual lab","Virtual"],["advanced-lab","Advanced experiments","Explore"],["characterization","Characterization","Methods"]]],
 ["models","Models & materials","Materials",[["explore","Interactive workbench","Explore"],["materials","Materials & catalysts","Materials"],["surface-explorer","Surface explorer","Surface"],["comparison","Scientific comparison","Compare"]]],
 ["research","Analysis & reference","Research",[["analyze","Analyze","Analyze"],["research","Research","Research"],["reference","Reference","Reference"],["rights","Rights & attribution","Rights"],["audit","Scientific review register","Audit"]]]
];
const atlasProtocolGroups=[
 ["setup","Cell setup & calibration","Lab","electrolytes electrochemical-potential reference-scale ohmic water-stability"],
 ["measure","Voltammetry & mass transport","Explore","cv-method rotation collection chronoamperometry microelectrodes coulometry"],
 ["interfaces","Interfaces, kinetics & corrosion","Surface","impedance area double-layer-charging adsorption exchange rate-control cpe-method warburg-method passivation"],
 ["reactions","Electrocatalysis & products","Molecule","peroxide oer her co2rr no3rr nrr co-oxidation formic-oxidation co-reduction ammonia-oxidation urea-oxidation sulfite-oxidation"],
 ["characterization","Characterization & operando","Methods","infrared microscopy xrd eqcm-method xps"],
 ["applications","Energy storage, deposition & sensing","Virtual","battery sensors quinone-redox aprotic-oxygen copper-deposition iodide-redox"]
];
const atlasReactionGroups=[
 ["oxygen","Oxygen & peroxide","orr-chemistry oer hpor aprotic-oxygen"],
 ["hydrogen","Hydrogen","her hor"],
 ["carbon","Carbon chemistry","co2rr alcohol-oxidation co-oxidation formic-oxidation co-reduction"],
 ["nitrogen","Nitrogen chemistry","no3rr nrr ammonia-oxidation urea-oxidation"],
 ["other","Other redox & deposition","chloride-oxidation sulfite-oxidation quinone-redox copper-deposition iodide-redox"]
];
const atlasModelGroups=[
 ["Thermodynamics & potential scales","nernst reference water-window"],
 ["Interfaces & electrode kinetics","kinetics tafel screening langmuir capacitive-cv gcs ecsa ir"],
 ["Voltammetry & mass transport","cottrell cv levich rrde microdisk diffusion-profile kl rc-transient"],
 ["Impedance","eis cpe warburg"],
 ["Reaction energetics & products","che peroxide-flux faradaic-efficiency gas-yield oer-che her-che"],
 ["Materials, characterization & energy","faraday battery-rate beer-lambert atr-depth ratio-uncertainty bragg eqcm xps-energy"]
];
function atlasIndex(title,content,count){
 return '<details class="catalog-index"><summary>'+esc(title)+(count===undefined?'':' <span class="group-count">'+count+'</span>')+'</summary><div class="catalog-index-content">'+content+'</div></details>';
}
function atlasIndexSearch(id,placeholder){
 return '<label class="catalog-search">Find an entry<input type="search" data-simple-filter="'+id+'" placeholder="'+esc(placeholder)+'"></label>';
}
const atlasMethodGroups=[
 ["optical","Optical spectroscopy","atr-seiras irras pm-irras raman sers uvvis"],
 ["xray","X-ray methods","xps xas xrd"],
 ["local","Microscopy & local probes","afm ec-stm seccm"],
 ["coupled","Mass & product detection","eqcm dems icp-ms"]
];
function atlasCategory(groups,id){return groups.find(g=>g[g.length-1].split(" ").includes(id))?.[0]||"other";}
function atlasCatalogFilters(groups,entries,id){
 const counts=Object.fromEntries(groups.map(g=>[g[0],entries.filter(e=>atlasCategory(groups,e[0])===g[0]).length]));
 return '<div class="catalog-filter" data-filter-for="'+id+'"><div class="catalog-controls" role="group" aria-label="Filter by scientific category"><button type="button" data-category="all" aria-pressed="true">All <span>'+entries.length+'</span></button>'+groups.map(([key,label])=>'<button type="button" data-category="'+key+'" aria-pressed="false">'+esc(label)+' <span>'+counts[key]+'</span></button>').join("")+'</div><label class="catalog-search">Find a topic<input type="search" data-catalog-query placeholder="Search names or abbreviations…"></label><p class="catalog-status" aria-live="polite">'+entries.length+' entries</p></div>';
}
function atlasProtocolMarkup(al,url=null){
 const grouped=atlasProtocolGroups.map(g=>({id:g[0],title:g[1],icon:g[2],entries:protocols.map((p,i)=>({p,i})).filter(({p})=>atlasCategory(atlasProtocolGroups,p[1])===g[0])}));
 const unmatched=protocols.map((p,i)=>({p,i})).filter(({p})=>atlasCategory(atlasProtocolGroups,p[1])==="other");
 if(unmatched.length)grouped.push({id:"other",title:"Other methods",icon:"Lab",entries:unmatched});
 return '<section class="protocol-catalog" aria-label="Protocol library"><label class="catalog-search">Find a protocol<input id="protocol-search" type="search" placeholder="Search CV, impedance, spectroscopy…"></label><label>Filter by technique<select id="protocol-category"><option value="all">All techniques</option>'+grouped.filter(g=>g.entries.length).map(g=>'<option value="'+esc(g.id)+'">'+esc(g.title)+'</option>').join("")+'</select></label><p id="protocol-status" class="catalog-status" aria-live="polite">'+protocols.length+' protocols · Select a category to browse.</p><div class="protocol-groups">'+grouped.filter(g=>g.entries.length).map(g=>'<details class="protocol-group" data-protocol-group="'+g.id+'"><summary>'+atlasIcon(g.icon)+'<span>'+esc(g.title)+'</span><span class="group-count">'+g.entries.length+'</span></summary><div class="protocol-grid">'+g.entries.map(({p:[t,id,goal,setup,seq,check],i})=>'<details class="panel protocol-card" id="protocol-'+i+'"><summary><strong>'+esc(t)+'</strong><span>'+esc(goal)+'</span></summary><div class="protocol-content" id="'+esc(protocolSlug(id,t))+'"><h3>Purpose and scope</h3><p>'+esc(goal)+'</p><h3>Required setup and measurements</h3><p>'+setup+'</p><h3>Measurement sequence</h3><p>'+seq+'</p><h3>Controls, interpretation and failure modes</h3><p>'+check+'</p><p class="model-scope">Verify instrument-specific calibration, matched blanks and approved laboratory procedures before applying this teaching protocol.</p>'+al(id)+(url?studyLinks(id,url):"")+'</div></details>').join("")+'</div></details>').join("")+'</div></section>';
}

function atlasHomePage(url,search,chaptersUI){
 const a=(r,s,cls="")=>'<a class="'+cls+'" href="'+url(r)+'">'+s+'</a>';
 const subjects=[
 ["learn/potential","Thermodynamics & equilibrium","Potential scales, activities and equilibria","Reference"],
 ["learn/interface","Electrode–electrolyte interfaces","Double layers, adsorption and surface charge","Explore"],
 ["learn/orr-chemistry","Electrocatalysis & mechanisms","Surface intermediates and reaction selectivity","Reactions"],
 ["learn/cv-method","Electrochemical measurements","Voltammetry and experimental interpretation","Research"]
 ];
 const counts=[["learn",topics.length,"Lessons","Learn"],["explore",models.length,"Interactive models","Explore"],["reactions",reactionCatalog.length,"Reaction modules","Reactions"],["lab",protocols.length,"Lab protocols","Lab"],["paths",paths.length,"Learning paths","Paths"]];
 const entries=[
 ["learn","Learn the science","Principles, equations and mechanisms","Learn","01"],
 ["explore","Explore a model","Change parameters and see the physics","Explore","02"],
 ["virtual-lab","Run a virtual experiment","CV, RDE, RRDE, EIS and more","Virtual","03"],
 ["research","Analyze your data","Fit, compare and export numerical traces","Research","04"]
 ];
 return '<div class="atlas-home"><section class="atlas-hero" aria-labelledby="home-title"><div class="hero-copy"><div class="kicker hero-kicker">INTERACTIVE SCIENTIFIC ENCYCLOPEDIA</div><h1 id="home-title">ElectroChem Atlas</h1><p class="hero-tagline">Understand the interface.<br>Explore the experiment.</p><p class="hero-description">A connected reference for electrochemical principles, molecular mechanisms, simulations and experimental interpretation.</p>'+search+'<div class="hero-actions">'+'<a class="solid" href="'+kgURL({route:"paths",anchor:"course-first-principles"},url)+'">Learn the fundamentals '+atlasIcon("Arrow")+'</a>'+a("explore","Explore a model","hero-secondary")+a("research","Analyze data","hero-secondary")+'</div><p class="hero-credit">An independent scientific education project created and maintained by <a href="https://drpouyahosseini.github.io/">Dr. Pouya Hosseini</a>.</p></div><section class="hero-topic-panel" aria-labelledby="hero-topic-title"><div class="hero-topic-header"><div><div class="kicker">EXPLORE BY SUBJECT</div><h2 id="hero-topic-title">Find your starting point</h2></div>'+atlasIcon("Paths")+'</div><p>Go directly to a core topic or browse the complete encyclopedia.</p><div class="hero-topic-links">'+subjects.map(([route,title,desc,icon])=>a(route,'<span class="entry-icon">'+atlasIcon(icon)+'</span><span class="hero-topic-text"><strong>'+esc(title)+'</strong><span>'+esc(desc)+'</span></span>'+atlasIcon("Arrow"),"hero-topic-link")).join("")+'</div>'+a("learn","Browse all "+chapters.length+" chapters "+atlasIcon("Arrow"),"hero-topic-all")+'</section></section>'+
 '<div class="home-metrics" aria-label="Atlas catalog">'+counts.map(([route,n,label,icon])=>a(route,atlasIcon(icon)+'<span><strong>'+n+'</strong><span>'+esc(label)+'</span></span>',"home-metric")).join("")+'</div>'+
 '<section class="home-section"><div class="home-section-heading"><div><div class="kicker">CHOOSE YOUR WORKFLOW</div><h2>From the fundamentals to your research</h2></div>'+a("paths","Learning pathways →","home-text-link")+'</div><div class="home-entry-grid">'+entries.map(([route,title,desc,icon,num])=>a(route,'<div class="entry-top"><span class="entry-icon">'+atlasIcon(icon)+'</span><span class="entry-number">'+num+'</span></div><strong>'+esc(title)+'</strong><p>'+esc(desc)+'</p><span class="entry-arrow">'+atlasIcon("Arrow")+'</span>',"home-entry")).join("")+'</div></section>'+
 '<section class="home-section"><div class="home-section-heading"><div><div class="kicker">MOLECULES, SURFACES & SELECTIVITY</div><h2>Reaction encyclopedia</h2></div>'+'<div class="home-section-links">'+a("mechanism-library","Molecular mechanisms →","home-text-link")+a("reactions","All "+reactionCatalog.length+" reactions →","home-text-link")+'</div></div><div class="reaction-grid illustrated-reactions">'+reactionCatalog.slice(0,6).map(([id,abbr,label,desc])=>a("learn/"+id,'<div class="reaction-top"><small>'+esc(abbr)+'</small>'+atlasMiniMolecule(id)+'</div><strong>'+esc(label)+'</strong><span>'+esc(desc)+'</span><span class="reaction-arrow">'+atlasIcon("Arrow")+'</span>',"reaction-card")).join("")+'</div><p class="home-orr">'+'<a href="'+kgURL({route:"paths",anchor:"course-first-principles"},url)+'">Start first principles →</a>'+' · '+a("learn/orr-chemistry","Start the ORR sequence →")+' · '+a("learn/oer","Explore OER →")+' · '+a("learn/her","Explore HER →")+'</p></section>'+
 '<section class="home-section"><div class="home-section-heading"><div><div class="kicker">PHYSICAL MODELS</div><h2>Interactive workbench</h2></div>'+a("explore","All "+models.length+" tools →","home-text-link")+'</div><div class="home-model-grid">'+[
 ["nernst","Thermodynamics","Nernst equilibrium","E = E° − RT/nF · ln Q","Reference"],
 ["cv","Voltammetry","Reversible cyclic voltammetry","Planar diffusion · reversible limit","Explore"],
 ["eis","Impedance","Impedance spectra","Nyquist · Bode · equivalent circuits","Research"]
 ].map(([id,cat,title,desc,icon])=>a("explore/"+id,'<span class="entry-icon">'+atlasIcon(icon)+'</span><div><small>'+esc(cat)+'</small><strong>'+esc(title)+'</strong><p>'+esc(desc)+'</p></div><span class="model-arrow">'+atlasIcon("Arrow")+'</span>',"home-model-card")).join("")+'</div></section>'+
 '<section class="home-section"><div class="home-section-heading"><div><div class="kicker">SPECIALIST LIBRARIES</div><h2>Connect materials, methods and concepts</h2></div></div>'+libSectionLinks(url,[["mechanism-library","Molecular mechanisms","Explore balanced pathways and molecular states","Molecule"],["materials","Materials & catalysts",libMaterials.length+" source-linked material profiles","Materials"],["surface-explorer","Surface explorer","Inspect ideal crystal surfaces and atomic geometry","Surface"],["characterization","Characterization",libMethods.length+" measurement and analysis methods","Methods"],["advanced-lab","Advanced experiments","Explore specialized scientific simulations","Explore"],["knowledge-map","Knowledge map","Navigate connected scientific concepts","Paths"]])+'</section>'+
 '<section class="home-section"><div class="home-section-heading"><div><div class="kicker">STRUCTURED REFERENCE</div><h2>Browse all '+chapters.length+' chapters</h2></div>'+a("learn","Open chapter library →","home-text-link")+'</div><div class="chapgrid home-chapter-grid">'+chaptersUI+'</div></section>'+
 (!url("").startsWith("#/")?'<section class="install-panel home-install" id="install"><div class="home-install-icon">'+atlasIcon("Install")+'</div><div><h2>Take the Atlas with you</h2><p>Install it on your phone or desktop and use the scientific library offline after initial preparation.</p><p id="install-status" class="model-scope">Use your browser’s installation or Add to Home Screen command.</p><p id="offline-status" role="status" class="model-scope"></p></div><div class="install-actions"><button type="button" class="solid" id="install-atlas">Install / Add to Home Screen</button><a href="'+url("")+'offline.html">Open standalone offline edition ↓</a><a href="'+url("")+'offline.html" download="ElectroChem-Atlas.html">Download standalone HTML</a><p class="model-scope">One HTML file runs locally without installation. The installed web app instead uses a browser-managed cache prepared from the published release.</p></div></section>':"")+
 '<div class="home-trust">'+atlasIcon("Audit")+'<div><strong>Transparent scientific foundations</strong><p>Model assumptions, assigned literature and independent review status are documented.</p></div>'+a("audit","Scientific review register →","home-text-link")+'</div></div>';
}

function protocolSlug(id,title){return "method-"+id+"-"+title.normalize("NFKD").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");}
