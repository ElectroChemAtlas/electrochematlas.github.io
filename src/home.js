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
 Arrow:'<path d="M3 12h17m-6-6 6 6-6 6"/>'
};
function atlasIcon(name){return '<svg class="atlas-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">'+(atlasGlyphs[name]||atlasGlyphs.Reference)+'</svg>';}
function atlasHeroInterface(){
 let s='<svg class="hero-science" viewBox="0 0 430 245" role="img" aria-label="Idealized negatively charged metal surface, enriched positive counterions near the interface, and a normalized diffuse-layer potential decaying in magnitude toward the bulk."><defs><linearGradient id="hero-interface-shade" x1="0" x2="1"><stop stop-color="#6fc8a3" stop-opacity=".25"/><stop offset="1" stop-color="#6fc8a3" stop-opacity="0"/></linearGradient></defs><rect x="16" y="20" width="398" height="190" rx="12" fill="#ffffff" opacity=".035"/><rect x="112" y="27" width="138" height="172" fill="url(#hero-interface-shade)"/><path d="M111 27V199" stroke="#92dfbf" stroke-width="2"/>';
 for(let i=0;i<6;i++)for(let j=0;j<3;j++)s+='<circle cx="'+(29+j*29+(i%2)*4)+'" cy="'+(43+i*27)+'" r="13.4" fill="'+(j===2?'#a1c6b7':'#6d9a8b')+'" stroke="#b7d7ca" stroke-opacity=".5"/>';
 for(let i=0;i<6;i++)s+='<text x="110" y="'+(47+i*27)+'" class="hero-surface-charge">−</text>';
 const ions=[[137,45,1],[147,79,1],[137,119,1],[152,160,1],[136,186,1],[186,57,1],[182,132,1],[211,178,-1],[225,93,1],[268,43,-1],[279,149,1],[323,76,1],[352,160,-1],[385,42,1],[397,121,-1],[328,194,1]];
 for(const [x,y,sign] of ions)s+='<circle cx="'+x+'" cy="'+y+'" r="10.5" fill="'+(sign===1?'#8fdfc0':'#edb08b')+'" opacity=".95"/><text x="'+x+'" y="'+(y+4)+'" fill="#163a31" text-anchor="middle" font-size="12" font-weight="700">'+(sign===1?'+':'−')+'</text>';
 s+='<g font-size="12" fill="#d2e8de" font-family="system-ui"><text x="17" y="12">METAL</text><text x="124" y="12">ELECTROLYTE</text><text x="285" y="12">BULK</text><text x="117" y="221">Distance from interface</text></g><path d="M116 230H411m-7-4 7 4-7 4" stroke="#a2c6b8" fill="none"/><g transform="translate(255 109)"><rect x="0" y="0" width="143" height="84" rx="7" fill="#123d32" stroke="#5d9781"/><path d="M14 11V65H132" stroke="#83b5a0" fill="none"/><polyline points="14.00,13.00 16.95,17.95 19.90,22.43 22.85,26.48 25.80,30.14 28.75,33.46 31.70,36.46 34.65,39.18 37.60,41.63 40.55,43.86 43.50,45.87 46.45,47.69 49.40,49.34 52.35,50.83 55.30,52.18 58.25,53.40 61.20,54.50 64.15,55.50 67.10,56.40 70.05,57.22 73.00,57.96 75.95,58.63 78.90,59.24 81.85,59.79 84.80,60.28 87.75,60.73 90.70,61.14 93.65,61.51 96.60,61.84 99.55,62.14 102.50,62.41 105.45,62.66 108.40,62.88 111.35,63.08 114.30,63.26 117.25,63.43 120.20,63.58 123.15,63.71 126.10,63.84 129.05,63.95 132.00,64.05" stroke="#a4ebca" stroke-width="2.2" fill="none"/><text x="22" y="14" font-size="9" fill="#e1f4ec">|ψ| / |ψ₀|</text><text x="118" y="76" font-size="9" fill="#e1f4ec">x</text></g></svg>';
 return s;
}
function atlasHeroPlot(kind){
 // Use the same numerical engine as the linked scientific tool.
 const isCV=kind==="cv";
 const pts=isCV?reversibleSweep(.1,.196,1,1e-5,1,298.15,160).map(r=>[r[1],r[2]]):Array.from({length:101},(_,i)=>{const z=impedance(10**(-1+6*i/100),10,100,100,"Rs + (R ∥ C)");return[z[0],-z[1]];});
 let x0=Math.min(...pts.map(r=>r[0])),x1=Math.max(...pts.map(r=>r[0])),y0=Math.min(...pts.map(r=>r[1])),y1=Math.max(...pts.map(r=>r[1]));
 if(!isCV){x0=0;x1=120;y0=0;y1=60;}
 const px=x=>58+(x-x0)/(x1-x0)*334,py=y=>197-(y-y0)/(y1-y0)*167;
 let s='<svg class="hero-science" viewBox="0 0 430 245" role="img" aria-label="'+(isCV?'Calculated reversible cyclic voltammogram with cathodic forward scan and anodic return.':'Calculated ideal Nyquist semicircle for series resistance and parallel charge-transfer resistance and capacitance.')+'"><g stroke="#ffffff" stroke-opacity=".13">';
 for(let i=0;i<=4;i++)s+='<path d="M58 '+(30+i*167/4)+'H392M'+(58+i*334/4)+' 30V197"/>';
 s+='</g><path d="M58 25V197H398" fill="none" stroke="#a2c6b8"/>';
 if(isCV&&y0<0&&y1>0)s+='<path d="M58 '+py(0)+'H392" stroke="#b5d7c7" stroke-opacity=".55" stroke-dasharray="4 4"/>';
 s+='<polyline fill="none" stroke="#98e6c1" stroke-width="2.6" stroke-linejoin="round" points="'+pts.map(([x,y])=>px(x).toFixed(2)+","+py(y).toFixed(2)).join(" ")+'"/>';
 for(let i=0;i<=4;i++){
 const x=x0+(x1-x0)*i/4,y=y0+(y1-y0)*i/4;
 s+='<g font-size="11" fill="#c6dfd4" font-family="system-ui"><text x="'+px(x)+'" y="213" text-anchor="middle">'+(isCV?x.toFixed(2):x.toFixed(0))+'</text><text x="51" y="'+(py(y)+3)+'" text-anchor="end">'+(isCV?y.toFixed(2):y.toFixed(0))+'</text></g>';
 }
 return s+'<g font-size="12" fill="#e4f2eb" font-family="system-ui"><text x="225" y="236" text-anchor="middle">'+(isCV?'E − E°′ (V)':'Re Z (Ω)')+'</text><text transform="translate(13 113) rotate(-90)" text-anchor="middle">'+(isCV?'Current (mA)':'−Im Z (Ω)')+'</text></g></svg>';
}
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
function atlasHomePage(url,search,chaptersUI){
 const a=(r,s,cls="")=>'<a class="'+cls+'" href="'+url(r)+'">'+s+'</a>';
 const preview=[
  ["interface","Interface",atlasHeroInterface(),"Electrode–electrolyte interface","Idealized double layer. The inset shows normalized exponential screening in the weak-potential limit; not to scale.","learn/interface"],
  ["cv","Voltammetry",atlasHeroPlot("cv"),"Reversible cyclic voltammetry","Calculated example: reversible one-electron couple, 0.1 V/s, 298.15 K.","explore/cv"],
  ["eis","Impedance",atlasHeroPlot("eis"),"Impedance response","Calculated ideal circuit: Rₛ = 10 Ω, Rct = 100 Ω, Cdl = 100 µF.","explore/eis"]
 ];
 const counts=[["learn",topics.length,"Lessons","Learn"],["explore",models.length,"Interactive models","Explore"],["reactions",reactionCatalog.length,"Reaction modules","Reactions"],["lab",protocols.length,"Lab protocols","Lab"],["paths",paths.length,"Learning paths","Paths"]];
 const entries=[
 ["learn","Learn the science","Principles, equations and mechanisms","Learn","01"],
 ["explore","Explore a model","Change parameters and see the physics","Explore","02"],
 ["virtual-lab","Run a virtual experiment","CV, RDE, RRDE, EIS and more","Virtual","03"],
 ["research","Analyze your data","Fit, compare and export numerical traces","Research","04"]
 ];
 return '<div class="atlas-home"><section class="atlas-hero" aria-labelledby="home-title"><div class="hero-copy"><div class="kicker hero-kicker"><span class="hero-kicker-line"></span> INTERACTIVE SCIENTIFIC ENCYCLOPEDIA</div><h1 id="home-title">ElectroChem Atlas</h1><p class="hero-tagline">Understand the interface.<br>Explore the experiment.</p><p class="hero-description">A connected reference for electrochemical principles, molecular mechanisms, simulations and experimental interpretation.</p>'+search+'<div class="hero-actions">'+a("paths","Start learning "+atlasIcon("Arrow"),"solid")+a("virtual-lab",atlasIcon("Virtual")+" Virtual laboratory","hero-secondary")+'</div><p class="hero-credit">An independent scientific education project maintained by <a href="https://drpouyahosseini.github.io/">Dr. Pouya Hosseini</a>.</p></div><div class="hero-visual"><div class="hero-visual-top"><span><i></i> SCIENCE IN VIEW</span><span class="hero-index">01–03</span></div><div class="hero-preview-controls" role="group" aria-label="Scientific illustration">'+preview.map(([id,label],i)=>'<button type="button" data-hero-preview="'+id+'" aria-controls="hero-preview-'+id+'" aria-pressed="'+(i===0)+'">'+esc(label)+'</button>').join("")+'</div>'+preview.map(([id,label,svg,title,desc,route],i)=>'<div id="hero-preview-'+id+'" class="hero-preview-panel"'+(i?' hidden':'')+'><div class="hero-diagram">'+svg+'</div><div class="hero-visual-caption"><div><strong>'+esc(title)+'</strong><p>'+esc(desc)+'</p></div>'+a(route,atlasIcon("Arrow")+'<span class="sr-only">Explore '+esc(title)+'</span>',"hero-open")+'</div></div>').join("")+'</div></section>'+
 '<div class="home-metrics" aria-label="Atlas catalog">'+counts.map(([route,n,label,icon])=>a(route,atlasIcon(icon)+'<span><strong>'+n+'</strong><span>'+esc(label)+'</span></span>',"home-metric")).join("")+'</div>'+
 '<section class="home-section"><div class="home-section-heading"><div><div class="kicker">CHOOSE YOUR WORKFLOW</div><h2>From the fundamentals to your research</h2></div>'+a("paths","Learning pathways →","home-text-link")+'</div><div class="home-entry-grid">'+entries.map(([route,title,desc,icon,num])=>a(route,'<div class="entry-top"><span class="entry-icon">'+atlasIcon(icon)+'</span><span class="entry-number">'+num+'</span></div><strong>'+esc(title)+'</strong><p>'+esc(desc)+'</p><span class="entry-arrow">'+atlasIcon("Arrow")+'</span>',"home-entry")).join("")+'</div></section>'+
 '<section class="home-section"><div class="home-section-heading"><div><div class="kicker">MOLECULES, SURFACES & SELECTIVITY</div><h2>Reaction encyclopedia</h2></div>'+a("reactions","All "+reactionCatalog.length+" reactions →","home-text-link")+'</div><div class="reaction-grid illustrated-reactions">'+reactionCatalog.slice(0,6).map(([id,abbr,label,desc])=>a("learn/"+id,'<div class="reaction-top"><small>'+esc(abbr)+'</small>'+atlasMiniMolecule(id)+'</div><strong>'+esc(label)+'</strong><span>'+esc(desc)+'</span><span class="reaction-arrow">'+atlasIcon("Arrow")+'</span>',"reaction-card")).join("")+'</div><p class="home-orr">'+a("learn/orr-chemistry","Start the ORR sequence →")+' · '+a("learn/oer","Explore OER →")+' · '+a("learn/her","Explore HER →")+'</p></section>'+
 '<section class="home-section"><div class="home-section-heading"><div><div class="kicker">PHYSICAL MODELS</div><h2>Interactive workbench</h2></div>'+a("explore","All "+models.length+" tools →","home-text-link")+'</div><div class="home-model-grid">'+[
 ["nernst","Thermodynamics","Nernst equilibrium","E = E° − RT/nF · ln Q","Reference"],
 ["cv","Voltammetry","Reversible cyclic voltammetry","Planar diffusion · reversible limit","Explore"],
 ["eis","Impedance","Impedance spectra","Nyquist · Bode · equivalent circuits","Research"]
 ].map(([id,cat,title,desc,icon])=>a("explore/"+id,'<span class="entry-icon">'+atlasIcon(icon)+'</span><div><small>'+esc(cat)+'</small><strong>'+esc(title)+'</strong><p>'+esc(desc)+'</p></div><span class="model-arrow">'+atlasIcon("Arrow")+'</span>',"home-model-card")).join("")+'</div></section>'+
 '<section class="home-section"><div class="home-section-heading"><div><div class="kicker">STRUCTURED REFERENCE</div><h2>Browse all '+chapters.length+' chapters</h2></div>'+a("learn","Open chapter library →","home-text-link")+'</div><div class="chapgrid home-chapter-grid">'+chaptersUI+'</div></section>'+
 (!url("").startsWith("#/")?'<section class="install-panel home-install" id="install"><div class="home-install-icon">'+atlasIcon("Install")+'</div><div><h2>Take the Atlas with you</h2><p>Install it on your phone or desktop and use the scientific library offline after initial preparation.</p><p id="install-status" class="model-scope">Use your browser’s installation or Add to Home Screen command.</p><p id="offline-status" role="status" class="model-scope"></p></div><div class="install-actions"><button type="button" class="solid" id="install-atlas">Install / Add to Home Screen</button><a href="'+url("")+'offline.html">Open standalone offline edition ↓</a></div></section>':"")+
 '<div class="home-trust">'+atlasIcon("Audit")+'<div><strong>Transparent scientific foundations</strong><p>Model assumptions, assigned literature and independent review status are documented.</p></div>'+a("audit","Scientific review register →","home-text-link")+'</div></div>';
}
function mountAtlasHome(){
 const buttons=[...document.querySelectorAll("[data-hero-preview]")];
 if(!buttons.length)return;
 const activate=button=>{for(const b of buttons){const active=b===button;b.setAttribute("aria-pressed",String(active));const panel=document.getElementById(b.getAttribute("aria-controls"));if(panel)panel.hidden=!active;}};
 buttons.forEach((b,i)=>{b.addEventListener("click",()=>activate(b));b.addEventListener("keydown",event=>{let index;if(event.key==="ArrowRight")index=(i+1)%buttons.length;else if(event.key==="ArrowLeft")index=(i+buttons.length-1)%buttons.length;else if(event.key==="Home")index=0;else if(event.key==="End")index=buttons.length-1;else return;event.preventDefault();buttons[index].focus();activate(buttons[index]);});});
}
