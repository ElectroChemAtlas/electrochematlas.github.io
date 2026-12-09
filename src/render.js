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
  route === "learn/active-sites-tof" ? "Active Sites, Turnover Frequency and Intrinsic Activity" : route === "explore/origins-activity" ? "Origins of Electrocatalytic Activity" : route === ""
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

// Stable course IDs are independent of titles, array order and progress state.
const studyCourseIds={
 "First principles":"first-principles","Experimental electrochemistry":"experimental-electrochemistry","Electrocatalysis researcher":"electrocatalysis-researcher",
 "Water electrolysis":"water-electrolysis","Surface science and spectroscopy":"surface-spectroscopy","Data quality and experimental design":"data-quality",
 "Thermodynamics and potential scales":"thermodynamics","Interfacial chemistry and surface charge":"interfaces","Kinetics and mechanistic reasoning":"kinetics",
 "Transport and hydrodynamic methods":"transport","Impedance and transient diagnostics":"impedance","Carbon electrocatalysis":"carbon","Nitrogen and sulfur electrochemistry":"nitrogen-sulfur",
 "Energy storage and soluble mediators":"energy-storage","Surface growth and corrosion":"surface-growth-corrosion"
};
function studyCourses(){
 const records=paths.map(([title,objective,seq])=>({id:studyCourseIds[title],title,objective,lessons:seq.split(" ")}));
 if(records.some(c=>!c.id||new Set(c.lessons).size!==c.lessons.length||c.lessons.some(id=>!article(id)))||new Set(records.map(c=>c.id)).size!==records.length)throw Error("Invalid course registry");
 return records;
}
function studyProgressDecode(raw){
 if(raw===null)return {version:1,completed:[]};
 const value=JSON.parse(raw);
 if(!value||value.version!==1||!Array.isArray(value.completed)||value.completed.some(id=>typeof id!=="string"))throw Error("Unrecognized learning progress format");
 const known=new Set(topics.map(t=>t.id));
 return {version:1,completed:[...new Set(value.completed.filter(id=>known.has(id)))]};
}
function studyProgressMarkup(){
 return '<section class="study-progress" data-study-progress hidden><p data-study-status role="status">Learning progress is optional and stored only in this browser.</p><div class="study-actions"><button type="button" data-study-enable>Enable local progress</button><button type="button" data-study-reset hidden>Clear lesson marks</button><button type="button" data-study-disable hidden>Disable and erase progress</button></div></section>';
}
function studyCourseMarkup(url){
 return studyProgressMarkup()+'<div class="study-courses">'+studyCourses().map(c=>'<details class="learning-path study-course" id="course-'+c.id+'" data-course="'+c.id+'"><summary><strong>'+esc(c.title)+'</strong><span>'+c.lessons.length+' lessons <span data-course-count></span></span></summary><p>'+esc(c.objective)+'</p><p><a data-course-resume href="'+url(artPath(c.lessons[0]))+'?course='+c.id+'">Start course →</a></p><ol>'+c.lessons.map(id=>'<li data-course-lesson="'+id+'"><a href="'+url(artPath(id))+'?course='+c.id+'">'+esc(article(id).title)+'</a><span data-course-mark></span></li>').join("")+'</ol></details>').join("")+'</div>';
}
const studyPracticeLinks={
 cell:[["learn/potentiostat","Potentiostat sensing and control"]],
 potential:[["explore/nernst","Nernst model"],["learn/reference-scale","Reference scales"]],
 ohmic:[["explore/ir-tafel","Residual iR and apparent Tafel slopes"],["research","Local research workspace"]],
 "tafel-method":[["explore/ir-tafel","Compare intrinsic and measured Tafel slopes"],["research","Fit a supported Tafel dataset"]],
 diffusion:[["explore/cottrell","Potential-step model"],["virtual-lab","Synthetic virtual experiments"]],
 "cv-method":[["virtual-lab","Virtual CV experiments"],["research","Local CV analysis"]],
 impedance:[["explore/eis","Impedance model"],["virtual-lab","Virtual impedance experiment"],["research","Complex impedance fitting"]],
 xps:[["characterization/xps","XPS measurement geometry"],["research","Supported spectral analysis"]],
 "data-processing":[["virtual-lab","Generate a synthetic trace"],["research","Import and process a trace"]],
 capacity:[["learn/battery","Device-level battery context"],["research","Local integration and plotting"]]
};
function studyLinks(id,url){
 const entries=studyPracticeLinks[id]||[];
 return entries.length?'<p class="study-links"><strong>Apply this concept:</strong> '+entries.map(([route,label])=>'<a href="'+url(route)+'">'+esc(label)+'</a>').join(" · ")+'</p>':"";
}
// Practice variants are synthetic, deterministic and bounded. Existing scientific engines
// supply the answers; no grading of open-ended scientific reasoning is attempted.
const studyExerciseMeta={
 cell:{id:"cell-current-path",type:"choice",objective:"Distinguish sensing from current transport."},
 potential:{id:"nernst-shift",type:"number",objective:"Predict the signed equilibrium potential shift."},
 ohmic:{id:"signed-ir",type:"number",objective:"Correct a reported potential without losing its sign."},
 exchange:{id:"bv-equilibrium",type:"choice",objective:"Interpret zero net charge-transfer current."},
 diffusion:{id:"cottrell-plot",type:"graph",objective:"Read the time scaling of a planar diffusion transient."},
 "cv-method":{id:"cv-controls",type:"choice",objective:"Select controls that discriminate peak-separation mechanisms."},
 impedance:{id:"rc-apex",type:"number",objective:"Find the ideal RC time constant from frequency."},
 xps:{id:"xps-reference",type:"choice",objective:"Distinguish a charging shift from a chemical-state assignment."},
 capacity:{id:"charge-energy",type:"number",objective:"Calculate energy from stated charge-weighted voltage."},
 "data-processing":{id:"trace-provenance",type:"reasoning",objective:"Design an auditable correction and interpretation workflow."}
};
function studyExercise(lesson,seed=0){
 if(!Object.hasOwn(studyExerciseMeta,lesson)||!Number.isInteger(seed)||seed<0||seed>31)throw Error("Unknown exercise or seed outside 0–31");
 const meta=studyExerciseMeta[lesson],variant=(Math.imul(seed+1,1664525)+1013904223)>>>0;
 const choose=(prompt,choices,correct,rationale,figure=null)=>({...meta,prompt,choices,correct,rationale,figure,seed});
 const num=(prompt,answer,units,rationale,abs=0.1,rel=0.005)=>({...meta,prompt,answer,units,rationale,abs,rel,seed});
 if(lesson==="cell")return choose("In an ideal three-electrode cell, which connection should draw negligible current?",[
 ["WE","The working electrode carries the reaction current."],["RE","Correct: the reference connection is a high-impedance potential-sensing input."],["CE","The counter electrode carries the balancing current."]],1,"The potentiostat regulates WE potential relative to RE by adjusting current through CE.");
 if(lesson==="potential"){
  const n=1+variant%2,q=[0.1,10,100,0.01][(variant>>>4)%4],T=298.15,answer=1000*nernst(0,q,n,T);
  return num("At 298.15 K, a balanced reduction with n = "+n+" has its dimensionless reaction quotient changed from 1 to "+q+". What is E − E° in the chosen unit?",answer,[["mV",1],["V",1000]],"Use E − E° = −RT ln(Q)/(nF). The sign follows the reduction-reaction quotient; a larger quotient lowers E.");
 }
 if(lesson==="ohmic"){
  const current=(variant%2?1:-1)*(2+(variant>>>4)%5),ru=10+5*((variant>>>8)%5),E=.2;
  return num("The measured potential is +0.200 V against a stated reference, total current "+current+" mA, uncompensated resistance "+ru+" Ω, with no prior compensation. Calculate the estimated interfacial potential.",1000*ir(E,current,ru,0),[["mV",1],["V",1000]],"Eint = Emeas − IRu. Convert mA to A; cathodic current is negative. The reference scale does not change.");
 }
 if(lesson==="exchange")return choose("At dynamic equilibrium for an elementary reversible charge-transfer reaction, what does zero net current mean?",[
 ["Both partial currents vanish.","Zero net current does not require the microscopic exchange rates to vanish."],["The anodic and cathodic partial currents cancel.","Correct: equal and opposite currents can coexist at equilibrium."],["The exchange current must be zero.","Exchange current characterizes the opposing partial currents at equilibrium."]],1,"The ideal Butler–Volmer equation gives j(0)=0 even for nonzero exchange current density.");
 if(lesson==="diffusion"){
  const A=.1+(variant%3)*.1,C=1+(variant>>>4)%3,D=1e-5,n=1;
  const points=Array.from({length:33},(_,i)=>{const t=1+i/4;return [t,cottrell(t,A,C,D,n)*1000];});
  const first=points[0][1],last=points.at(-1)[1];
  return choose("This calculated planar diffusion transient shows current magnitude after a potential step. What happens when elapsed time increases from 1 s to 9 s?",[
 ["It falls to one third.","Correct: |I| ∝ t⁻¹/², so the ratio is 1/√9."],["It falls to one ninth.","That would correspond to t⁻¹ rather than planar semi-infinite diffusion."],["It remains constant.","A steady current is not the ideal Cottrell transient."]],0,"The Cottrell limit assumes a planar absorbing boundary, semi-infinite diffusion and no convection or charging.",{points,first,last,A,C,D,n});
 }
 if(lesson==="cv-method")return choose("CV peak separation grows as scan rate increases. Which follow-up best separates kinetic lag from uncompensated resistance?",[
 ["Assign a new mechanism from peak separation alone.","Several mechanisms and artifacts widen peaks; this is not unique evidence."],["Measure Ru independently, compare corrected and raw curves, and repeat a controlled scan-rate series.","Correct: resistance and rate dependence are independent discriminating observations."],["Normalize each scan to its maximum and compare shapes only.","Normalization can obscure absolute current-dependent iR loss."]],1,"Use signed currents, a calibrated reference, a stable interface and justified correction; peak separation alone is insufficient.");
 if(lesson==="impedance"){
  const f=[5,10,20,50][variant%4];return num("An ideal parallel RC relaxation produces its −Z″ maximum at "+f+" Hz. Calculate τ = RC.",1000/(2*Math.PI*f),[["ms",1],["s",1000]],"At the maximum, ωRC = 1, with ω = 2πf. This relation does not generally identify a CPE or overlapping relaxation.",.03,.005);
 }
 if(lesson==="xps")return choose("Several XPS peaks shift together on an insulating specimen. What should be established before assigning a chemical-state change?",[
 ["That a higher binding energy always indicates a higher oxidation state.","Charging and referencing can shift apparent binding energies."],["Energy referencing, charging behavior and independent chemical-state evidence.","Correct: common shifts can arise from electrostatic charging; line shape and referencing matter."],["That peak area is proportional to absolute coverage without correction.","Sensitivity and attenuation also influence intensity."]],1,"Do not infer a unique chemical state from a common binding-energy shift.");
 if(lesson==="capacity"){
  const q=[100,200,300,400][variant%4],V=[3.2,3.6,4.0][(variant>>>4)%3];
  return num("A discharge delivers "+q+" mAh at a charge-weighted mean terminal voltage of "+V.toFixed(1)+" V. Calculate delivered energy.",q*V,[["mWh",1],["Wh",1000]],"W = ∫V dQ = V̄Q. The charge-weighted voltage is required; capacity alone is not energy.");
 }
 return {...meta,seed,prompt:"A synthetic voltammetric trace has a baseline offset and a suspected uncompensated resistance. Describe what you would retain, measure independently, correct, compare and report before fitting kinetics.",rubric:["Preserve original signed current, potential, acquisition order, units and reference.","Measure a matched blank and Ru independently; verify any prior compensation.","Apply only justified, recorded corrections and compare before/after on the same interval.","Fit a physically justified kinetic window and inspect residuals; test transport and surface stability.","Report assumptions, calibration uncertainty and limitations. Do not equate fit quality with mechanism."],rationale:"Different correction orders and uncertain parameters can alter results. A defensible workflow records the exact recipe and alternative explanations."};
}
function studyGrade(ex,raw,unit){
 if(ex.type!=="number")throw Error("Numeric exercise required");
 const scale=ex.units.find(u=>u[0]===unit)?.[1];
 if(!scale||typeof raw!=="string"||!raw.trim()||!/^[-+]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][-+]?\d+)?$/.test(raw.trim()))return {valid:false};
 const value=Number(raw)*scale;if(!Number.isFinite(value))return {valid:false};
 return {valid:true,correct:Math.abs(value-ex.answer)<=Math.max(ex.abs,ex.rel*Math.abs(ex.answer))};
}
function studyGraphMarkup(g){
 const yMax=g.first*1.1,x=t=>45+(t-1)*250/8,y=i=>150-i/yMax*115;
 const points=g.points.map(([t,i])=>x(t).toFixed(2)+","+y(i).toFixed(2)).join(" ");
 return '<figure class="study-figure"><svg viewBox="0 0 330 195" role="img" aria-label="Calculated Cottrell current magnitude decreases with time; exact endpoint values are in the caption"><path d="M45 25V150H300" stroke="currentColor" fill="none"/><polyline points="'+points+'" stroke="var(--green)" stroke-width="2.5" fill="none"/>'+[1,3,5,7,9].map(t=>'<text x="'+x(t)+'" y="165" text-anchor="middle" fill="currentColor" font-size="10">'+t+'</text>').join("")+[0,.5,1].map(f=>'<text x="40" y="'+(y(f*yMax)+3)+'" text-anchor="end" fill="currentColor" font-size="10">'+(f*yMax).toFixed(1)+'</text>').join("")+'<text x="173" y="183" text-anchor="middle" fill="currentColor" font-size="12">Time (s)</text><text x="5" y="16" fill="currentColor" font-size="11">|I| (µA)</text></svg><figcaption>Calculated synthetic response: |I|(1 s) = '+g.first.toFixed(3)+' µA; |I|(9 s) = '+g.last.toFixed(3)+' µA. A = '+g.A.toFixed(2)+' cm², C = '+g.C+' mM, D = 10⁻⁵ cm²/s, n = '+g.n+'.</figcaption></figure>';
}
function studyExerciseContent(ex){
 const answer=ex.type==="number"?"Expected: "+Number(ex.answer.toPrecision(6))+" "+ex.units[0][0]+".":ex.choices?"Expected: "+ex.choices[ex.correct][0]:ex.rubric.join(" ");
 return '<p><strong>'+esc(ex.objective)+'</strong></p><p>'+esc(ex.prompt)+'</p>'+(ex.figure?studyGraphMarkup(ex.figure):"")+
 '<div data-exercise-input hidden>'+(ex.type==="number"?'<div class="study-number"><label>Answer<input data-exercise-value type="text" inputmode="decimal" autocomplete="off"></label><label>Unit<select data-exercise-unit>'+ex.units.map(([u])=>'<option>'+esc(u)+'</option>').join("")+'</select></label></div><p class="model-scope">Accepted tolerance: the larger of '+ex.abs+' '+esc(ex.units[0][0])+' or '+100*ex.rel+'% of the expected magnitude.</p>':ex.choices?'<fieldset><legend>Select one answer</legend>'+ex.choices.map(([label],i)=>'<label class="study-choice"><input type="radio" name="study-choice" value="'+i+'"> '+esc(label)+'</label>').join("")+'</fieldset>':'<label>Optional reasoning (not stored or graded)<textarea data-exercise-reasoning rows="3"></textarea></label>')+'<div class="study-actions"><button type="button" data-exercise-check>'+(ex.type==="reasoning"?"Compare with model answer":"Check answer")+'</button><button type="button" data-exercise-retry>Retry</button>'+(ex.type==="number"||ex.type==="graph"?'<button type="button" data-exercise-next>Next variant</button><button type="button" data-exercise-reset>Reset variant</button>':"")+'</div><p data-exercise-feedback role="status"></p></div><details data-exercise-answer><summary>Model answer and explanation</summary><p>'+esc(answer)+'</p><p>'+esc(ex.rationale)+'</p></details><p class="model-scope">Practice exercise · synthetic/idealized example · Independent scientific review pending. Variant '+(ex.seed+1)+' of '+((ex.type==="number"||ex.type==="graph")?32:1)+'.</p>';
}
function studyExerciseMarkup(id,url){
 if(!Object.hasOwn(studyExerciseMeta,id))return "";
 return '<section class="study-exercise panel" id="practice" data-exercise-lesson="'+id+'"><h3>Interactive practice</h3><div data-exercise-content>'+studyExerciseContent(studyExercise(id))+'</div>'+studyLinks(id,url)+'<p class="model-scope">Scientific basis: see the lesson references below. Answer checking is formative, not certification.</p></section>';
}
function studyLessonMarkup(id,url){
 return '<section class="study-lesson-nav" data-study-lesson="'+id+'"><div data-study-course-context></div>'+studyProgressMarkup()+'<button type="button" data-study-mark hidden>Mark lesson as read</button><p><a href="'+url("paths")+'">Browse learning paths</a></p></section>';
}
function glossaryAnchor(key){return "definition-"+Array.from(key,c=>c.codePointAt(0).toString(16)).join("-");}
const studyGlossaryLessons={OCP:"mixed-potential",WE:"cell",RE:"reference-scale",CE:"cell",ECSA:"area",RDE:"rotation",RRDE:"collection",ORR:"orr-chemistry",OER:"oer",HER:"her",EIS:"impedance",Overpotential:"exchange",Activity:"potential","Current density":"area","Faradaic efficiency":"faradaic","Ionic strength":"electrolytes","Sand time":"coulometry","Transference number":"migration"};

// Extensible lesson module contract v1. Existing scientific engines remain canonical.
// A new module kind must define a renderer, validation and (if needed) a client mount hook.
const foundationSectionLabels=[["objectives","Learning objectives"],["intuition","Physical intuition"],["derivation","Mathematical derivation"],["domain","Assumptions and domain"],["guided-investigation","Guided model investigation"],["interpretation","Data interpretation"],["misconceptions","Common misconceptions"],["assessment","Extended knowledge assessment"]];
function foundationScenarioParameters(module,scenario){
 const m=tool(module.model);if(!m)throw Error("Unknown lesson model: "+module.model);
 const fields=new Map(m.fields.map(f=>[f[0],f]));
 const params=Object.fromEntries(m.fields.map(([key,,v])=>[key,Array.isArray(v)?v[0]:v]));
 for(const [key,value] of Object.entries(scenario.params)){
  if(!fields.has(key))throw Error("Unknown model field: "+key);
  const [,,v,lo,hi]=fields.get(key);
  if(Array.isArray(v)?!v.includes(value):!Number.isFinite(value)||value<lo||value>hi)throw Error("Invalid lesson scenario parameter: "+key);
  params[key]=value;
 }
 return params;
}
function foundationList(items){return "<ul>"+items.map(s=>"<li>"+esc(s)+"</li>").join("")+"</ul>";}
function foundationParagraphs(items){return items.map(s=>"<p>"+esc(s)+"</p>").join("");}
function foundationPairs(items){return '<div class="foundation-pairs">'+items.map(([a,b])=>'<section><h3>'+esc(a)+'</h3><p>'+esc(b)+'</p></section>').join("")+'</div>';}
function foundationHeading(id,title,content){return '<section class="foundation-section" id="'+id+'"><h2>'+esc(title)+'</h2>'+content+'</section>';}
function foundationModelInvestigation(module){
 const m=tool(module.model);
 return '<div class="foundation-investigation" data-foundation-module="'+esc(module.id)+'" data-foundation-kind="'+esc(module.kind)+'"><p class="model-scope"><strong>Calculated synthetic investigation.</strong> Uses the existing '+esc(m.title)+' model; no measured data or instrument recommendation.</p><p>'+esc(module.question)+'</p><div class="foundation-scenarios">'+module.scenarios.map(s=>{
  const params=foundationScenarioParameters(module,s);
  const fields=m.fields.filter(f=>Object.hasOwn(s.params,f[0]));
  return '<section class="foundation-scenario"><h3>'+esc(s.label)+'</h3><dl>'+fields.map(([key,label])=>'<div><dt>'+esc(label)+'</dt><dd>'+esc(params[key])+'</dd></div>').join("")+'</dl><button type="button" data-foundation-load="'+esc(s.id)+'" hidden>Load model scenario</button><details class="check"><summary>Reveal expected result and reasoning</summary><p><strong>'+esc(Number(s.expected.toPrecision(6)))+' '+esc(s.unit)+'</strong></p><p>'+esc(s.why)+'</p></details></section>';
 }).join("")+'</div><p data-foundation-status role="status"></p><p class="model-scope">Compare one variable at a time; the embedded model below provides the computed result and CSV. Loading a preset replaces model inputs, not research data. The expected values are independently calculated teaching benchmarks.</p></div>';
}

// Experimental case contract: existing generators and analysis engines are canonical.
// These fixed, noiseless teaching fixtures are not new general-purpose solvers.
function ecCaseData(c){
 if(c.id==="cv-separation-controls"){
  const p={area:.196,scan:.1,conc:1.2,diff:1.9e-5,n:1,cap:0,ru:180,noise:0};
  const observed=wsSim("cv",p).transfer.map(r=>r.slice()),repeat=wsSim("cv",{...p,scan:.025}).transfer.map(r=>r.slice());
  const controlRu=180;
  const derived=observed.map(([t,e,i])=>[t,ir(e,i,controlRu,0),i]);
  const sep=rows=>{const a=rows.reduce((a,b)=>a[2]>b[2]?a:b),b=rows.reduce((a,b)=>a[2]<b[2]?a:b);return Math.abs(a[1]-b[1])*1000;};
  return {observed,derived,headers:wsModes.cv.headers,controlHeaders:["Ru_ohm","prior_removed_pct"],controlRows:[[controlRu,0]],repeat,repeatHeaders:wsModes.cv.headers,
   controls:[["Independent synthetic Ru calibration","180 Ω; no prior potential correction"],["Reported peak separation, 100 mV/s",fvValue(sep(observed),"mV")],["Reported peak separation, 25 mV/s",fvValue(sep(repeat),"mV")],["Limiting reversible benchmark",fvValue(2218*R*298.15/F,"mV")]],
   correction:"Ederived = Ereported − I_mA × 180 Ω / 1000. Time and current are unchanged.",plot:[1,2],axes:["E − E°′ (V)","Signed I (mA)"],analysisSettings:{lo:-1,hi:1,blank:0,qref:0}};
 }
 if(c.id==="tafel-window-controls"){
  const p={...irTafel.defaults,b:60,ru:100,f:80,A:.2,j0:.001,jmin:.1,jmax:10,lo:.1,hi:10};
  irTafel.validate(p);
  const observed=irTafel.logGrid(p.jmin,p.jmax,121).map(j=>[irTafel.at(p,j).apparent/1000,j]);
  const derived=observed.map(([eta,j])=>[ir(eta,j*p.A,p.ru,p.f),j]);
  return {observed,derived,headers:wsModes.tafel.headers,controlHeaders:["Ru_ohm","prior_removed_pct","area_cm2"],controlRows:[[p.ru,p.f,p.A]],controls:[["Independent synthetic resistance calibration","100 Ω"],["Previously removed fraction (export metadata)","80% of IRu"],["Geometric area","0.200 cm²"],["Residual resistance","20 Ω"]],
   correction:"ηderived = ηreported − j_mA/cm² × 0.200 cm² × 20 Ω / 1000. The current-density windows are matched, not reselected by voltage.",plot:[1,0],logX:true,axes:["log₁₀(j / (mA/cm²))","Overpotential (V)"],analysisSettings:{}};
 }
 if(c.id==="transient-blank-controls"){
  const p={area:.196,conc:.5,diff:1e-5,n:1,cap:200,ru:500,step:.5,time:10,noise:0},sim=wsSim("chrono",p);
  const observed=sim.transfer.map(r=>r.slice()),blank=sim.rows.map(r=>[r[0],r[2]]);
  const derived=observed.map(([t,i],k)=>{if(t!==blank[k][0])throw Error("Matched blank time grid differs.");return [t,i-blank[k][1]];});
  return {observed,derived,headers:wsModes.chrono.headers,controlHeaders:wsModes.chrono.headers,controlRows:blank,
   controls:[["Synthetic matched blank","Charging-only response on the identical 201-sample time grid"],["Independent synthetic Ru and areal capacitance","500 Ω; 200 µF/cm²"],["Calculated ideal RC time constant",fvValue(p.ru*p.cap*p.area*1e-6,"s")]],
   correction:"Iderived(t) = Iobserved(t) − Iblank(t). Both currents are signed, time-matched and in mA.",plot:[0,1],logX:true,axes:["log₁₀(t/s)","Signed I (mA)"],analysisSettings:{area:p.area,C:p.conc,n:p.n}};
 }

 if(c.id==="impedance-stationarity-controls"){
  const fs=Array.from({length:41},(_,i)=>10**(4-5*i/40));
  const spectrum=(r,cap)=>fs.map(f=>[f,...impedance(f,10,r,cap,"Rs + (R ∥ C)")]);
  const observed=spectrum(100,100),derived=spectrum(150,100);
  return {observed,derived,headers:wsModes.eis.headers,controlHeaders:["sweep_index","DC_before_uA","DC_after_uA","nominal_AC_mV"],controlRows:[[1,100,90,5],[2,90,78,5]],
   controls:[["Independent synthetic DC monitor","Sweep 1: 100 → 90 µA; sweep 2: 90 → 78 µA"],["Repeat spectrum","Same frequency grid and nominal 5 mV perturbation; different constructed interfacial state"],["Exactly equivalent first-sweep circuit","Rs + (40 Ω ∥ 250 µF) + (60 Ω ∥ 166⅔ µF); both τ = 0.010 s"],["Required additional checks","Perturbation amplitude series and sufficiently stable bias/state; consistency checks are not performed by this fit"]],
   correction:"Fit the two spectra separately. The repeated spectrum is an independent constructed comparison, not a corrected version of the first. The equivalent two-RC network yields exactly the same first spectrum because its two relaxation times coincide.",
   plot:[1,2],yScale:-1,equalScale:true,axes:["Re Z (Ω)","−Im Z (Ω)"],analysisSettings:{},derivedLabel:"Independent repeat spectrum",derivedSeries:"Independent repeat",derivedExportLabel:"Export selected repeat CSV",derivedFileKind:"repeat-spectrum"};
 }
 if(c.id==="capacitance-area-controls"){
  const rates=[.01,.02,.04,.06,.08,.10,.15,.20],a=.5,b=.5;
  const observed=rates.map(v=>[v,10*v+.8,-10*v+.8,20*v+1.2,-20*v+1.2]);
  const derived=observed.map(([v,af,ar,bf,br])=>[v,af/a,ar/a,bf/b,br/b]);
  return {observed,derived,headers:["scan_V_s","A_forward_uA","A_reverse_uA","B_forward_uA","B_reverse_uA"],
   derivedHeaders:["scan_V_s","A_forward_uA_cm2","A_reverse_uA_cm2","B_forward_uA_cm2","B_reverse_uA_cm2"],
   controlHeaders:["sample_index","accessible_area_cm2","area_standard_uncertainty_cm2"],controlRows:[[1,a,.025],[2,b,.025]],
   controls:[["Independent synthetic accessible-area estimate, A","0.500 ± 0.025 cm² (standard uncertainty)"],["Independent synthetic accessible-area estimate, B","0.500 ± 0.025 cm² (standard uncertainty)"],["Area method boundary","An illustrative independent area estimate; not a catalytic-site inventory"]],
   correction:"Normalize each signed branch by its own estimated accessible area. Fit (Iforward − Ireverse)/2 versus v for each specimen; direction-independent offsets cancel in the constructed example. Original and normalized currents have different units, so they are not overlaid.",
   plotMode:"paired-charging",analysisSettings:{},derivedLabel:"Area-normalized response",derivedExportLabel:"Export selected area-normalized CSV",derivedFileKind:"area-normalized"};
 }
 if(c.id==="reference-drift-controls"){
  const baseline=wsSim("cv",{area:.196,scan:.1,conc:1.2,diff:1.9e-5,n:1,cap:0,ru:0,noise:0}).transfer.map(r=>r.slice());
  const observed=baseline.map(([t,e,i])=>[t,e+.04,i]),derived=observed.map(([t,e,i])=>[t,ref(e,-.04,0,298.15),i]);
  const extrema=rows=>[rows.reduce((a,b)=>a[2]<b[2]?a:b)[1],rows.reduce((a,b)=>a[2]>b[2]?a:b)[1]];
  const [ec,ea]=extrema(baseline);
  return {observed,derived,headers:wsModes.cv.headers,repeat:baseline,repeatHeaders:wsModes.cv.headers,
   controlHeaders:["scan_index","reference_offset_relative_to_initial_V"],controlRows:[[1,0],[2,-.04]],
   controls:[["Comparison reference check","Initial offset 0 V; second-scan offset −0.040 V"],["Baseline sampled cathodic peak",fvValue(ec,"V")],["Baseline sampled anodic peak",fvValue(ea,"V")],["Calibration relation","E_WE/initial = E_WE/working_reference + ΔE_reference"]],
   correction:"Add the independently specified −0.040 V reference offset to each second-scan potential. Current and acquisition time remain unchanged. The repeat CSV is the original baseline scan.",
   plot:[1,2],axes:["Potential relative to initial formal coordinate (V)","Signed I (mA)"],analysisSettings:{lo:-1,hi:1,blank:0,qref:0},repeatExportLabel:"Export original baseline CV"};
 }
 if(c.id==="product-recovery-controls"){
  const n=2,recovery=.75,observed=[1,2,4,8].map(q=>[q,productMoles(q,n,.8)*recovery]),derived=observed.map(([q,m])=>[q,m/recovery]);
  return {observed,derived,headers:["charge_magnitude_C","recovered_product_mol"],derivedHeaders:["charge_magnitude_C","recovery_adjusted_product_mol"],
   controlHeaders:["electron_count","recovery_fraction","recovery_standard_uncertainty","relative_charge_standard_uncertainty","relative_amount_standard_uncertainty"],controlRows:[[n,recovery,.03,.01,.02]],
   controls:[["Matched synthetic recovery fraction","0.75 ± 0.03 (standard uncertainty, absolute fraction)"],["Charge and recovered amount","Relative standard uncertainties 1% and 2%; independent for the propagation"],["Stoichiometric electron count","2 per target product unit"]],
   correction:"Nestimated = Nrecovered/0.75; FE = 100 n F Nestimated/|Q|. First-order relative uncertainty adds the independent relative charge, amount and recovery variances. The unaccounted charge is not assigned to a reaction.",
   plot:[0,1],yScale:1e6,axes:["Charge magnitude (C)","Target product amount (µmol)"],analysisSettings:{n,uCharge:.01,uAmount:.02},derivedLabel:"Recovery-adjusted estimate",derivedExportLabel:"Export recovery-adjusted inventory CSV",derivedFileKind:"recovery-adjusted"};
 }
 throw Error("Unknown experimental case "+c.id);
}
function ecCaseWindow(c,data,id,derived=false){
 const w=c.windows.find(x=>x.id===id);if(!w)throw Error("Unknown case interval");
 const rows=derived?data.derived:data.observed,dimension=c.mode==="tafel"?1:0;
 const selected=w.lo===undefined?rows.slice():rows.filter(r=>r[dimension]>=w.lo*(1-1e-12)&&r[dimension]<=w.hi*(1+1e-12));
 if(selected.length<3)throw Error("Too few samples for the selected teaching interval.");
 return selected;
}

// Case-only reductions use the existing regression or stoichiometric engine,
// not a new general-purpose Research analyzer. Keep unsupported import modes explicit.
const ecTeachingModes={
 capacitance:{title:"Paired charging-current linear regression",fields:[]},
 recovery:{title:"Product inventory and uncertainty propagation",fields:[["n","Electron count"],["uCharge","Relative charge standard uncertainty"],["uAmount","Relative amount standard uncertainty"],["recovery","Recovery fraction"],["uRecovery","Absolute recovery standard uncertainty"]]}
};
function ecAnalysisSpec(mode){return wsModes[mode]||ecTeachingModes[mode];}
function ecChargingPoints(rows,index){return rows.map(r=>[r[0],(r[index]-r[index+1])/2]);}
function ecTeachingAnalyze(mode,rows,settings,normalized=false){
 if(mode==="capacitance"){
  const a=wsFit(ecChargingPoints(rows,1)),b=wsFit(ecChargingPoints(rows,3)),unit=normalized?"µF/cm²":"µF";
  const summary="Apparent charging slope A: "+fvValue(a.slope,unit)+"; B: "+fvValue(b.slope,unit)+". B/A = "+fvNum(b.slope/a.slope)+".";
  return {summary,out:a.rows.map((r,i)=>[...r,...b.rows[i].slice(1)]),warnings:["Fits include an intercept; the half-difference cancels only a common-direction contribution. These are charging slopes, not a measurement of catalytic active-site density.","A and B area estimates have 5% relative standard uncertainty each; for normalized slopes the area contribution alone is 5% under the stated assumptions. Noiseless regression residuals do not quantify this systematic uncertainty."]};
 }
 if(mode==="recovery"){
  const p=settings,relative=Math.hypot(p.uCharge,p.uAmount,normalized?p.uRecovery/p.recovery:0);
  const out=rows.map(([q,m])=>{const fe=faradaicPercent(q,p.n,m);return [q,m,fe,fe*relative,100-fe];});
  const first=out[0],summary="Target "+(normalized?"recovery-adjusted":"apparent")+" FE: "+fvNum(first[2])+" ± "+fvNum(first[3],3)+" percentage points (standard uncertainty); unaccounted fraction "+fvNum(first[4])+" percentage points. All four constructed batches have the same ratio.";
  return {summary,out,warnings:["First-order propagation of independent input standard uncertainties. No clipping and no allocation of the unaccounted fraction to a specific reaction.",...(normalized?["The shared recovery calibration induces between-batch correlation; averaging cannot eliminate its contribution."]:[])]};
 }
 throw Error("Unsupported case-only analysis.");
}
function ecChargingPlot(rows,normalized=false){
 const a=ecChargingPoints(rows,1),b=ecChargingPoints(rows,3),max=Math.max(...a.map(r=>r[1]),...b.map(r=>r[1]));
 return fvPlot({series:[{label:"Specimen A",points:a},{label:"Specimen B",points:b,dash:true}],xRange:[0,Math.max(...rows.map(r=>r[0]))*1.05],yRange:[0,max*1.08],xLabel:"Scan rate (V/s)",yLabel:normalized?"Half-difference (µA/cm²)":"Half-difference (µA)"});
}
function ecCaseAnalyze(c,data,id,derived=false){
 const rows=ecCaseWindow(c,data,id,derived);
 const settings={...data.analysisSettings};
 // Preselect by the physical independent variable; tell the existing engine to
 // include exactly this supplied subset, without a second, different window.
 if(c.mode==="tafel"||c.mode==="chrono"){
  const values=rows.map(r=>r[0]);settings.lo=Math.min(...values);settings.hi=Math.max(...values);
 }
 if(c.mode==="recovery"&&derived)Object.assign(settings,{recovery:data.controlRows[0][1],uRecovery:data.controlRows[0][2]});
 return {rows,settings,result:wsModes[c.mode]?wsAnalyze(c.mode,rows,settings):ecTeachingAnalyze(c.mode,rows,settings,derived)};
}
function ecCasePlot(data,showControl=false){
 if(data.plotMode==="paired-charging")return ecChargingPlot(data.observed);
 const points=rows=>rows.map(r=>[data.logX?Math.log10(r[data.plot[0]]):r[data.plot[0]],r[data.plot[1]]*(data.yScale??1)]);
 const series=[{label:"Original synthetic observation",points:points(data.observed)}];
 if(showControl)series.push({label:data.derivedSeries||"Derived after stated correction",dash:true,points:points(data.derived)});
 const all=series.flatMap(s=>s.points),range=k=>{const lo=Math.min(...all.map(x=>x[k])),hi=Math.max(...all.map(x=>x[k])),pad=Math.max((hi-lo)*.055,1e-12);return [lo-pad,hi+pad];};
 return fvPlot({series,xRange:range(0),yRange:range(1),xLabel:data.axes[0],yLabel:data.axes[1],equalScale:data.equalScale})+(data.equalScale?'<p class="model-scope">Equal impedance scale on both axes (Ω per displayed length). Axis limits may expand when the repeat is revealed.</p>':"");
}
// Exact round-trip settings: display the same decimal representation as CSV/Number.
// A rounded inclusive bound can silently exclude a selected endpoint in Research.
function ecCaseSettingsMarkup(mode,settings){
 return '<dl class="fv-values" data-ec-settings>'+Object.entries(settings).map(([k,v])=>{
  if(!Number.isFinite(v))throw Error("Nonfinite case analysis setting: "+k);
  const label=ecAnalysisSpec(mode).fields.find(f=>f[0]===k)?.[1]||k;
  return '<div><dt>'+esc(label)+'</dt><dd data-ec-setting="'+esc(k)+'">'+esc(String(v))+'</dd></div>';
 }).join("")+'</dl>';
}
function ecCaseFitMarkup(c,data,id,derived=false){
 const {rows,settings,result:r}=ecCaseAnalyze(c,data,id,derived);
 // Display the actual existing analyzer output and residuals, not an invented grade.
 const residual=c.mode==="tafel"||c.mode==="chrono";
 const native=Object.hasOwn(wsModes,c.mode),heading=derived?(data.derivedLabel||"Derived trace"):"Original observation";
 let chart="";
 if(residual){
  const pts=r.out.map(a=>[a[0],a[3]]),xs=pts.map(p=>p[0]),ys=pts.map(p=>p[1]),m=Math.max(1e-12,...ys.map(Math.abs))*1.12;
  chart=fvPlot({series:[{label:"Fit residual",points:pts}],xRange:[Math.min(...xs),Math.max(...xs)],yRange:[-m,m],xLabel:c.mode==="tafel"?"log₁₀ |j / (mA/cm²)|":"t⁻¹/² (s⁻¹/²)",yLabel:c.mode==="tafel"?"Residual (V)":"Residual (mA)"});
 }
 if(c.mode==="eis"){
  const re=r.out.map(a=>[Math.log10(a[0]),a[5]]),im=r.out.map(a=>[Math.log10(a[0]),a[6]]),xs=re.map(a=>a[0]),m=Math.max(1e-12,...re.map(a=>Math.abs(a[1])),...im.map(a=>Math.abs(a[1])))*1.12;
  chart=fvPlot({series:[{label:"Real residual",points:re},{label:"Imaginary residual (signed)",dash:true,points:im}],xRange:[Math.min(...xs),Math.max(...xs)],yRange:[-m,m],xLabel:"log₁₀(f/Hz)",yLabel:"Residual (Ω)"});
 }else if(c.mode==="capacitance")chart=ecChargingPlot(rows,derived);
 const description=c.mode==="eis"?"Separate equivalent-circuit fit; independently scaled residuals do not validate stationarity or unique physical identity.":c.mode==="capacitance"?"Paired signed branch half-differences; linear regression with intercept.":c.mode==="recovery"?"Independent batches; first-order uncertainty, not confidence intervals.":residual?"Residual = observation − fit. Axes scale independently to the residual magnitudes; compare the labeled values, not visual height alone.":"Sampled extrema; no kinetic parameter inferred.";
 const headers=derived?(data.derivedHeaders||data.headers):data.headers;
 return '<section class="ec-case-result"><h4>'+esc(heading)+'</h4><p data-ec-summary>'+esc(r.summary)+'</p><p class="model-scope">'+rows.length+' included samples. '+esc(description)+'</p>'+chart+(r.warnings.length?foundationList(r.warnings):"")+'<details><summary>Analysis settings and CSV columns</summary><p class="model-scope">'+(native?"Exact numeric settings for reproducing this result in Research. Use the values below without rounding, including inclusive interval bounds.":"Fixed teaching calculation settings; see the formula and control evidence. No dedicated Research import mode exists for this case.")+'</p>'+ecCaseSettingsMarkup(c.mode,settings)+'<p>'+esc(headers.join(", "))+'</p></details></section>';
}
function ecCaseQuestion(q,group){
 return '<fieldset class="ec-case-question" data-ec-question="'+esc(group)+'"><legend>'+esc(q.question)+'</legend>'+q.options.map(([label],i)=>'<label class="study-choice"><input type="radio" name="ec-case-'+esc(group)+'" value="'+i+'"> '+esc(label)+'</label>').join("")+'<button type="button" data-ec-check="'+esc(group)+'">Check reasoning</button><p data-ec-feedback role="status"></p></fieldset>';
}
function ecCaseMarkup(c,url){
 const data=ecCaseData(c);
 const anchor='experimental-case';
 const links=c.links.map(id=>{const n=kgRegistry().nodes.get(id);if(!n)throw Error("Missing case resource "+id);return '<li><a href="'+esc(kgURL(n,url))+'">'+esc(n.title)+'</a></li>';}).join("");
 const analysisNode=kgRegistry().nodes.get("analysis:"+c.mode),native=Object.hasOwn(wsModes,c.mode);
 const exportTitle=native?"Export and reproduce in Research":"Export and reproduce the teaching calculation";
 const exportNote=native?"All files are synthetic. Export the complete original first; selected-interval files reproduce the displayed analysis. Exported comparison data retain the original acquisition order where applicable. Open the linked existing analyzer, load the appropriate CSV as headered data, reproduce the displayed settings, and run it. Do not apply a second correction to a derived file. Retain independent control CSV and the correction formula with your report.":"All files are synthetic. Export the original branch currents or recovered inventories, comparison CSV and control calibration. Reproduce the displayed calculation using the stated equations and units. The linked models provide the underlying scientific relations; no dedicated Research import mode is claimed.";
 const literature=(c.literature||[]).map(([label,href])=>'<li><a href="'+esc(href)+'">'+esc(label)+'</a></li>').join("");
 return '<div class="foundation-investigation ec-case" data-foundation-kind="'+esc(c.kind)+'" data-foundation-module="'+esc(c.id)+'" data-ec-case="'+esc(c.lesson)+'"><p class="model-scope"><strong>Constructed experimental reasoning case · synthetic data only · independent scientific review pending.</strong></p><h3>'+esc(c.title)+'</h3><p><strong>Learning objective:</strong> '+esc(c.objective)+'</p><p>'+esc(c.context)+'</p><h4>1. Inspect the observation</h4><p>'+esc(c.observation)+'</p><p class="model-scope">'+esc(c.known)+'</p><div data-ec-plot>'+ecCasePlot(data)+'</div><details><summary>Observation preview and column definitions</summary>'+wsTable(data.headers,data.observed,5)+'<p class="model-scope">First five rows shown. Original full numeric data can be exported below. Column names specify the original quantities and units; signed values remain unchanged.</p></details><h4>2. Consider competing explanations</h4>'+foundationList(c.hypotheses)+'<div data-ec-interactive hidden>'+ecCaseQuestion(c.decision,"decision")+'<h4>3. Request discriminating evidence</h4><p>'+esc(c.control)+'</p><div class="study-actions"><button type="button" data-ec-reveal>Reveal synthetic control evidence</button><button type="button" data-ec-reset>Reset case</button></div><section data-ec-control hidden><h4>Constructed control observations</h4><dl class="fv-values">'+data.controls.map(([k,v])=>'<div><dt>'+esc(k)+'</dt><dd>'+esc(v)+'</dd></div>').join("")+'</dl><p>'+esc(data.correction)+'</p><div class="study-actions"><button type="button" data-ec-export="control">Export control CSV</button>'+(data.repeat?'<button type="button" data-ec-export="repeat">'+esc(data.repeatExportLabel||"Export repeat scan CSV")+'</button>':"")+'</div></section><h4>4. Analyze the data</h4><label>Analysis interval<select data-ec-window>'+c.windows.map(w=>'<option value="'+esc(w.id)+'">'+esc(w.label)+'</option>').join("")+'</select></label><p class="model-scope">Uses the existing '+esc(ecAnalysisSpec(c.mode).title)+'. Intervals are selected by the stated physical independent variable. No automated mechanism identification.</p><div data-ec-results></div><details><summary>'+esc(exportTitle)+'</summary><p>'+esc(exportNote)+'</p><div class="study-actions"><button type="button" data-ec-export="original">Export complete original CSV</button><button type="button" data-ec-export="selected">Export selected original CSV</button><button type="button" data-ec-export="derived" hidden>'+esc(data.derivedExportLabel||"Export selected derived CSV")+'</button></div>'+(analysisNode?'<p><a href="'+esc(kgURL(analysisNode,url))+'">Open existing Research analysis →</a></p>':"")+'</details><section data-ec-assessment hidden><h4>5. Interpret the evidence</h4>'+ecCaseQuestion(c.assessment,"assessment")+'</section><p data-ec-status role="status"></p></div><noscript><p>Enable JavaScript for staged controls, regression, formative feedback and CSV export.</p></noscript><h4>Scientific limitations</h4><p>'+esc(c.limitations)+'</p><details><summary>Connected scientific resources and literature</summary><ul>'+links+'</ul>'+(literature?'<h4>Case literature</h4><ul>'+literature+'</ul>':"")+'<p>See the assigned sources in this canonical lesson and the linked model/method pages. This case is an original constructed teaching dataset, not a reproduction of a published experiment.</p></details></div>';
}

const foundationModuleRenderers={"model-investigation":foundationModelInvestigation,"experimental-case":ecCaseMarkup};
function foundationModuleMarkup(module,url){
 if(!Object.hasOwn(foundationModuleRenderers,module.kind))throw Error("Unsupported lesson module kind: "+module.kind);
 const isCase=module.kind==="experimental-case";
 return foundationHeading(isCase?"experimental-case":"guided-investigation",isCase?"Experimental case study":"Guided model investigation",foundationModuleRenderers[module.kind](module,url));
}
function foundationFront(record){return foundationHeading("objectives","Learning objectives",foundationList(record.objectives))+foundationHeading("intuition","Physical intuition",foundationParagraphs(record.intuition));}
function foundationTheory(record){return foundationHeading("derivation","Mathematical derivation",'<ol class="foundation-derivation">'+record.derivation.map(([equation,reason])=>'<li><div class="foundation-equation">'+esc(equation)+'</div><p>'+esc(reason)+'</p></li>').join("")+'</ol>')+foundationHeading("domain","Assumptions and domain",foundationParagraphs(record.domain));}
function foundationInterpretation(record){return foundationHeading("interpretation","Data interpretation",'<div class="foundation-evidence">'+record.interpretation.map(([obs,meaning,check])=>'<section><h3>'+esc(obs)+'</h3><p><strong>Possible interpretation:</strong> '+esc(meaning)+'</p><p><strong>Discriminating check:</strong> '+esc(check)+'</p></section>').join("")+'</div>')+foundationHeading("misconceptions","Common misconceptions",foundationPairs(record.misconceptions));}
function foundationAssessment(record,url){
 const registry=kgRegistry();
 const links=record.links.map(([id,type])=>{const n=registry.nodes.get(id);if(!n)return "";return '<li><a href="'+esc(kgURL(n,url))+'">'+esc(n.title)+'</a></li>';}).join("");
 return foundationHeading("assessment","Extended knowledge assessment",record.assessment.map(([question,answer])=>'<details class="check"><summary>'+esc(question)+'</summary><p>'+esc(answer)+'</p></details>').join("")+'<h3>Continue with connected resources</h3><ul>'+links+'</ul>');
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
  } else if (route === "learn/active-sites-tof") {
    body=heading("CHAPTER 09 / ELECTROCATALYSIS",titleFor(route),"Separate reaction-specific active sites, intrinsic turnover frequency and transport.")+originsLesson(url);
  } else if (route === "explore/origins-activity") {
    body=heading("EXPLORE / ELECTROCATALYSIS",titleFor(route),"Active sites, TOF, geometry and mass transport — from macroelectrodes to nanoparticles.")+originsMarkup(url);
  } else if (route === "learn")
    body =
      heading(
        "LEARN",
        "Electrochemistry curriculum",
        "Explore scientific subjects from foundations to research practice, or follow a guided reading sequence.",
      ) +
      a("paths", "Choose a learning path →", "solid") + libSectionLinks(url,[["materials","Materials atlas","Working-state chemistry and catalyst families","Lab"],["characterization","Characterization","Spectroscopy, microscopy and analytical probes","Research"],["knowledge-map","Knowledge map","Explore connected concepts","Paths"]]) +
      libSectionLinks(url,[["learn/active-sites-tof","Active Sites, Turnover Frequency and Intrinsic Activity","Chapter 09 · supplemental electrocatalysis lesson","Learn"]])+curriculumIndexMarkup(url);
  else if (route==="materials"||route.startsWith("materials/"))
    body=heading("MATERIALS",route==="materials"?"Materials and catalyst atlas":esc(libMaterials.find(m=>m[0]===route.slice(10))[2]),"Structure, working-state chemistry, stability and experimental evidence.")+libMaterialPage(route==="materials"?null:route.slice(10),url)+(route==="materials"?"":kgOverview("material:"+route.slice(10),url));
  else if (route==="characterization"||route.startsWith("characterization/"))
    body=heading("CHARACTERIZATION",route==="characterization"?"Spectroscopy and characterization atlas":esc(libMethods.find(m=>m[0]===route.slice(17))[1]),"Physical principles, measurement geometry, quantitative relations and interpretation.")+libMethodPage(route==="characterization"?null:route.slice(17),url)+(route==="characterization"?"":kgOverview("method:"+route.slice(17),url));
  else if(["surface-explorer","mechanism-library","advanced-lab","comparison"].includes(route))
    body=heading("SCIENTIFIC ATLAS",titleFor(route),"Interactive teaching workspaces with explicit scientific assumptions.")+(route==="advanced-lab"?experimentDiscoveryMarkup(url):"")+advPage(route,url);
  else if(route==="knowledge-map")
    body=heading("KNOWLEDGE MAP","Explore scientific connections","Follow typed relationships between scientific concepts, equations, models, experiments and evidence.")+libMapMarkup(url);
  else if (route === "reactions")
    body=heading("REACTIONS","Electrocatalytic reactions","Compare balanced chemistry, mechanisms, catalyst families, interfacial effects, experimental methods and interpretation.") + reactionEvidenceGuide(url)+atlasCatalogFilters(atlasReactionGroups,reactionCatalog,"reaction-catalog")+'<div id="reaction-catalog" class="reaction-grid all-reactions illustrated-reactions">' + reactionCatalog.map(([id,abbr,label,desc])=>'<a class="reaction-card" data-atlas-category="'+atlasCategory(atlasReactionGroups,id)+'" href="'+url(artPath(id))+'">'+'<div class="reaction-top"><small>'+esc(abbr)+'</small>'+(libMoleculeIds.has(id)?atlasMiniMolecule(id):mpCardIcon(id))+'</div><strong>'+esc(label)+'</strong><span>'+esc(desc)+'</span></a>').join("")+'</div><h2>Common principles</h2>'+rows([["learn/electrocatalyst-metrics","Activity, selectivity and durability","Normalization, product balance and stability","Article"],["learn/pcet","Proton-coupled electron transfer","Formal and microscopic mechanisms","Article"],["learn/adsorption","Surface coverage","Binding and occupancy","Article"]]);
  else if (route === "paths")
    body =
      heading(
        "LEARN",
        "Learning paths",
        paths.length+" structured pathways. Choose a course, open its lessons directly, and optionally track your own completed reading.",
      ) + studyCourseMarkup(url);
  else if (route === "explore")
    body =
      heading(
        "EXPLORE",
        "Interactive workbench",
        "Change a parameter, inspect the predicted response, and export the numerical series.",
      ) +
      libSectionLinks(url,[["explore/nernst","Thermodynamics","Activities and equilibrium potentials","Reference"],["explore/cv","Voltammetry","Reversible solution CV","Explore"],["explore/eis","Impedance","Complex frequency response","Research"]])+'<p class="meta">'+models.length+' standard scientific models · Use search or open a subject group.</p>'+libSectionLinks(url,[["explore/ir-tafel","Influence of iR Compensation on Tafel Analysis","Intrinsic, local and fitted slopes · residual resistance · measurement artifacts","Specialist simulator"]])+
      libSectionLinks(url,[["explore/origins-activity","Origins of Electrocatalytic Activity","Compare site populations, intrinsic kinetics, geometry and physically parameterized transport","Explore"]])+modelDiscoveryMarkup(url)+'<h2>Foundational and established models</h2>'+atlasModelGroups.map(([label,ids])=>{const list=models.filter(m=>!m.sweep&&ids.split(" ").includes(m.id));return list.length?atlasIndex(label,rows(list.map(m=>[toolPath(m.id),m.title,m.question,"Model"])),list.length):"";}).join("")+(()=>{const list=models.filter(m=>!m.sweep&&!atlasModelGroups.some(g=>g[1].split(" ").includes(m.id)));return list.length?atlasIndex("Other established models",rows(list.map(m=>[toolPath(m.id),m.title,m.question,"Model"])),list.length):"";})()+
      '<h2>Extended model library</h2>'+atlasIndex("Browse advanced models by scientific topic",atlasIndexSearch("extended-model-index","Search model titles or scientific topics…")+'<div id="extended-model-index">'+Object.entries(topicToolsV03).map(([id,list])=>atlasIndex(article(id).title,rows(list.map(key=>{const m=tool(key);return [toolPath(key),m.title,m.question,"Model"];})),list.length)).join("")+'</div>',Object.keys(topicToolsV03).length);
  else if (route === "explore/ir-tafel")
    body=heading("EXPLORE / ELECTROCHEMICAL KINETICS · MEASUREMENT ARTIFACTS","Influence of iR Compensation on Tafel Analysis","Explore how residual resistance, total current and fitting range change apparent Tafel slopes while intrinsic kinetics stay constant.")+irTafelMarkup(url)+kgOverview("model:ir-tafel",url);
  else if (route.startsWith("explore/")) {
    let m = tool(route.slice(8));
    body =
      heading("EXPLORE / INTERACTIVE MODEL", m.title, m.question) +
      (m.id==="eis"?'<div id="selected-model-equation">'+eisCircuitMarkup("Rs + (R ∥ C)")+"</div>":typeset(m)+symbolTable(m.id)) + "<p>" +
      m.scope +
      '</p><section id="model"></section>'+modelSourceMarkup(m)+kgOverview("model:"+m.id,url)+'<h2>Read alongside</h2>' +
      topics
        .filter((t) => t.tool === m.id || (topicToolsV03[t.id]||[]).includes(m.id) || (reactionDetails[t.id]?.tools||[]).includes(m.id))
        .map((t) => "<p>" + al(t.id) + "</p>")
        .join("");
  } else if (route.startsWith("learn/")) {
    const t=article(route.slice(6)),d=reactionDetails[t.id],m=t.tool?tool(t.tool):topicToolsV03[t.id]?.length?tool(topicToolsV03[t.id][0]):null;
    const refs=assignedTopicRefs(t),education=curriculumRecords().find(r=>r.id===t.id),deep=foundationLessons[t.id],caseStudy=experimentalCases[t.id];
    const toc=[...(deep?[["objectives","Learning objectives"],["intuition","Physical intuition"]]:[]),["principle","Physical principles"],...(d?[["stoichiometry","Balanced reactions"],["mechanism","Mechanism & pathways"],...d.sections.map(([h],i)=>["reaction-"+i,h])]:[]),...(m?[["equations","Equations & symbols"]]:[]),...(deep?[["derivation","Mathematical derivation"],["domain","Assumptions and domain"],["guided-investigation","Guided model investigation"]]:[]),...(m?[["interactive","Interactive exploration"]]:[]),["experiment","Measurement setup and controls"],["limits","Interpretation & artifacts"],...(deep?[["interpretation","Data interpretation"],["misconceptions","Common misconceptions"]]:[]),...(caseStudy?[["experimental-case","Experimental case study"]]:[]),["knowledge","Knowledge check"],...(Object.hasOwn(studyExerciseMeta,t.id)?[["practice","Interactive practice"]]:[]),...(deep?[["assessment","Extended knowledge assessment"]]:[]),["references","References"]];
    const routeAnchor=key=>url(route)+(url(route).startsWith("#/")?"?open=":"#")+key;
    const additional=[...new Set([...(d?.tools||[]),...(topicToolsV03[t.id]||[])])];
    const picker=additional.length&&m?'<label class="model-picker">Choose a scientific model<select id="article-model-picker">'+[...new Set([m.id,...additional])].map(id=>'<option value="'+esc(id)+'">'+esc(tool(id).title)+'</option>').join("")+'</select></label>':"";
    body=heading("CHAPTER "+String(t.ch).padStart(2,"0")+" / "+chapters[t.ch-1].toUpperCase(),t.title,t.summary)+
    '<div class="meta">Teaching article · '+esc(education.levelLabel)+' · Independent scientific review pending · '+(deep?'7 Dec 2026':'6 Dec 2026')+'</div><article'+(deep?' data-foundation-lesson="'+esc(t.id)+'"':'')+'>'+lessonOpening(t,education,deep,al)+'<details class="article-toc" open><summary>On this page</summary><nav aria-label="Article contents">'+toc.map(([id,label])=>'<a href="'+routeAnchor(id)+'">'+esc(label)+'</a>').join("")+'</nav></details>'+(deep?foundationFront(deep):"")+'<h2 id="principle">Physical principles</h2><p>'+t.body+'</p>'+claimEvidence(t.id)+
    (d?reactionSection(t.id,url):generalFigure(t.id))+
    (m?'<h2 id="equations">Equations and definitions</h2>'+typeset(m)+symbolTable(m.id)+'<p class="model-scope"><strong>Model assumptions.</strong> '+esc(m.scope)+'</p>':"")+
    (deep?foundationTheory(deep):"")+focusedDerivation(t.id,url)+'<section class="example">'+kicker("WORKED EXAMPLE")+'<p>'+t.example+'</p></section>'+(deep?foundationModuleMarkup(deep.module):"")+
    (m?'<h2 id="interactive">Interactive exploration</h2><div class="embedded-model">'+picker+'<div id="active-model-description"><p>'+esc(m.question)+'</p></div>'+(Object.hasOwn(foundationVisuals,t.id)?'<p class="model-scope">The physical illustration follows the primary model parameters below. Change a parameter or load a guided scenario to compare states. Selecting another model retains its original controls and numerical output.</p>':"")+'<section id="model" data-article-model="'+m.id+'"></section><p id="active-model-link">'+a(toolPath(m.id),"Open full tool →")+'</p></div>':"")+
    '<h2 id="experiment">Measurement setup and controls</h2><p>'+t.control+'</p>'+(deep?foundationParagraphs(deep.experiment):"")+studyLinks(t.id,url)+'<h2 id="limits">Limits of interpretation</h2><p>'+t.limit+'</p>'+(deep?foundationInterpretation(deep):"")+(caseStudy?foundationModuleMarkup(caseStudy,url):"")+'<h2 id="knowledge">Knowledge check</h2><details class="check"><summary>Knowledge check · '+t.question+'</summary><p>'+t.answer+'</p></details>'+studyExerciseMarkup(t.id,url)+(deep?foundationAssessment(deep,url):"")+'<h2>Continue reading</h2><ul>'+t.related.map(id=>"<li>"+al(id)+"</li>").join("")+'</ul>'+libArticleNavigation(t.id,url)+kgOverview(t.id,url)+(additional.length?'<h2>Related interactive models</h2><ul>'+additional.map(id=>'<li>'+tl(id)+'</li>').join('')+'</ul>':'')+'<h2 id="references">Sources and further reading</h2>'+
    (refs.length?refs.map(i=>'<p><a href="'+sources[i][1]+'">'+sources[i][0]+'</a><br><span class="source-note">'+esc(sources[i][2])+'</span></p>').join(""):'<p>Topic-specific reference verification is pending. See the shared reference library; this lesson is not independently reviewed.</p>')+
    a("reference","Glossary and equation index →")+studyLessonMarkup(t.id,url)+"</article>";
  } else if (route === "virtual-lab")
    body=heading("VIRTUAL LAB","Virtual electrochemical laboratory","Run controlled synthetic experiments, introduce measurement artifacts and transfer the resulting traces to analysis.")+experimentDiscoveryMarkup(url)+wsLabMarkup(url)+libSectionLinks(url,[["advanced-lab","Advanced virtual experiments","Surface redox, nucleation, mass and spectroscopy","Virtual"]]);
  else if (route === "research")
    body=heading("RESEARCH WORKSPACE","Advanced experimental data analysis","Analyze local numeric traces without uploading experimental data. Document all transformations.")+analysisChoiceMarkup(url)+rdWorkspaceMarkup(wsAnalysisMarkup());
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
      '<p class="meta">'+protocols.length+' protocols · Teaching and interpretation guides, not approved laboratory SOPs.</p>' + atlasProtocolMarkup(al,url);
  else if (route === "analyze")
    body =
      heading(
        "ANALYZE",
        "Data analysis and troubleshooting",
        "Start with the observed symptom. Each diagnostic suggests a control and a direction of bias.",
      ) +
      analysisChoiceMarkup(url) + a("research","Open advanced research analysis →","solid") + libDiagnosticMarkup() + dataWorkbenchMarkup() + "<h2>Experimental diagnostics</h2>" + trouble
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
      '<h2>Glossary</h2>'+atlasIndex("Browse definitions",atlasIndexSearch("glossary-index","Search terms and definitions…")+'<dl id="glossary-index">'+Object.entries(glossary).map(([k,v])=>'<div class="glossary-entry" id="'+glossaryAnchor(k)+'"><dt>'+esc(k)+'</dt><dd>'+esc(v)+(Object.hasOwn(studyGlossaryLessons,k)?' · '+al(studyGlossaryLessons[k]):"")+'</dd></div>').join("")+'</dl>',Object.keys(glossary).length)+
      "<h2>Constants and conventions</h2><p>F = 96,485.33212 C/mol. R = 8.314462618 J/(mol K). Positive current denotes oxidation. 1 mM = 10⁻⁶ mol/cm³ = 1 mol/m³. Every potential needs a named reference.</p><h2>Reference scales</h2><p>SHE has a defined standard potential of 0 V. RHE follows the hydrogen equilibrium at the electrolyte pH. Ag/AgCl, SCE and Hg/HgO require their filling electrolyte and a temperature-specific offset. Use the measured offset in the converter.</p><table><caption>Nominal offsets vs SHE at 25 °C · CEOCOR Table 1</caption><thead><tr><th>Reference / filling solution</th><th>Offset (V)</th></tr></thead><tbody><tr><td>Ag/AgCl · 3 M KCl</td><td>+0.210</td></tr><tr><td>Ag/AgCl · saturated KCl</td><td>+0.197</td></tr><tr><td>SCE · saturated KCl</td><td>≈ +0.240</td></tr></tbody></table><h2>Equation index</h2>" +
      atlasIndex("Browse equations",atlasIndexSearch("equation-index","Search equation or model…")+'<div id="equation-index">'+kgEquationIndex(url)+'</div>',models.length) +
      "<h2>Source library</h2>" +
      atlasIndex("Browse scientific sources",atlasIndexSearch("source-index","Search titles or source descriptions…")+'<div id="source-index">'+kgSourceIndex(url)+'</div>',kgRegistry().sourceEntries.length);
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
      '<label>Resource type<select id="search-type"><option value="all">All types</option></select></label><div id="results"></div>';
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
  const originsReaction={"learn/oer":"OER","learn/orr-chemistry":"ORR","learn/her":"HER","learn/hor":"HOR","learn/co2rr":"CO2RR"};
  if(Object.hasOwn(originsReaction,route)||["learn/area","learn/tafel-method","learn/diffusion","learn/rotation","learn/electrocatalyst-metrics","learn/spectroscopy","learn/cv-method","learn/kinetics","learn/exchange","learn/microelectrodes","learn/lsv","learn/nanoelectrodes","explore/kinetics","explore/tafel","characterization","reactions"].includes(route)||route.startsWith("characterization/")){
    const link='<section class="panel"><h2>Origins of electrocatalytic activity</h2><p>Separate the effects of active-site count, turnover frequency, electrode area and mass transport on polarization curves.</p><p><a href="'+url("explore/origins-activity")+'?reaction='+(originsReaction[route]||"OER")+'">Open interactive laboratory →</a> · <a href="'+url("learn/active-sites-tof")+'">Read theoretical foundations →</a></p></section>';
    if(body.includes('<h2 id="experiment">'))body=body.replace('<h2 id="experiment">',link+'<h2 id="experiment">');else body+=link;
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
    '<div class="actions"><button id="atlas-back" type="button" aria-label="Previous Atlas page" title="Previous Atlas page" disabled>← <span>Back</span></button><button id="atlas-forward" type="button" aria-label="Next Atlas page" title="Next Atlas page" disabled>→ <span>Forward</span></button><button id="theme" aria-label="Change color theme">◐ <span>Theme</span></button><button id="menu" aria-expanded="false" aria-controls="side">☰ Menu</button></div></header><aside id="side"><nav aria-label="Main navigation">' +
    nav("","Home","Home")+nav("search","Search the atlas","Search")+navGroups+
    '</nav></aside><main id="main" tabindex="-1">' +
    (route?'<nav class="atlas-breadcrumb" aria-label="Breadcrumb"><a href="'+url("")+'">Home</a>'+ (route.includes("/")&&titleFor(route.split("/")[0])?' <span aria-hidden="true">/</span> <a href="'+url(route.split("/")[0])+'">'+esc(titleFor(route.split("/")[0]))+'</a>':'')+' <span aria-hidden="true">/</span> <span aria-current="page">'+esc(titleFor(route)||"Page unavailable")+'</span></nav>':'') +
    body +
    ('<footer><div>© 2026 respective rights holders · Created and maintained by <a href="https://drpouyahosseini.github.io/">Dr. Pouya Hosseini</a> · '+a("rights","Rights & attribution")+' · <a href="https://github.com/ElectroChemAtlas/electrochematlas.github.io">Repository</a></div><span>v'+ATLAS_VERSION+' · Scientific review pending</span></footer></main>')
  );
}

function eisCircuitMarkup(kind){
 const parallel=kind==="R ∥ C"||kind==="Rs + (R ∥ C)",series=kind==="Rs + (R ∥ C)";
 const eq=kind==="R"?"Z = R":kind==="C"?"Z = 1/(iωC)":(series?"Z = Rs + ":"Z = ")+"R/(1 + iωRC)";
 const symbols=[["Z","Complex impedance","Ω"],...(series?[["Rs","Series resistance","Ω"]]:[]),...(kind!=="C"?[["R","Resistance","Ω"]]:[]),...(kind!=="R"?[["C","Capacitance (convert µF to F)","F"],["ω = 2πf","Angular frequency","rad/s"],["i","Imaginary unit","dimensionless"]]:[])];
 const resistor=(x,y,label)=>'<path d="M'+x+' '+y+' h10 l5 -8 l10 16 l10 -16 l10 16 l5 -8 h10"/><text fill="currentColor" stroke="none" text-anchor="middle" x="'+(x+30)+'" y="'+(y-14)+'">'+label+'</text>';
 const cap=(x,y)=>'<path d="M'+x+' '+y+' h25 m0 -13 v26 m10 -26 v26 m0 -13 h25"/><text fill="currentColor" stroke="none" text-anchor="middle" x="'+(x+30)+'" y="'+(y+28)+'">C</text>';
 const start=series?100:20;
 const wire=parallel?'<path d="M'+start+' 55 h15 v-25 h25 M'+(start+15)+' 55 v25 h25 M'+(start+100)+' 30 h15 v50 h-15 M'+(start+115)+' 55 h25"/>'+resistor(start+40,30,"R")+cap(start+40,80):'<path d="M20 55 h25 M105 55 h25"/>'+(kind==="R"?resistor(45,55,"R"):cap(45,55));
 return '<div class="math-scroll"><math display="block" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="'+esc(eq)+'"><mtext>'+esc(eq)+'</mtext></math></div><div class="tablewrap symbol-table"><table><thead><tr><th>Symbol</th><th>Meaning</th><th>Unit / convention</th></tr></thead><tbody>'+symbols.map(row=>'<tr>'+row.map(v=>'<td>'+esc(v)+'</td>').join("")+'</tr>').join("")+'</tbody></table></div><svg viewBox="0 0 270 120" width="270" role="img" aria-label="Circuit: '+esc(kind)+'"><g fill="none" stroke="currentColor" stroke-width="2">'+(series?'<path d="M10 55 h15 M85 55 h15"/>'+resistor(25,55,"Rs"):"")+wire+'</g></svg>';
}

function lessonOpening(t,education,deep,al){
 return '<section class="panel lesson-opening" aria-label="Lesson overview"><h2>Learning goal</h2><p>'+esc(t.summary)+'</p><h3>Suggested prerequisites</h3><p>'+(education.prerequisites.length?education.prerequisites.map(al).join(' · '):'No specific lesson prerequisite; basic scientific notation and units are useful.')+'</p><h3>After reading, check your understanding</h3>'+(deep?foundationList(deep.objectives):'<p>Explain the principle in your own words, interpret the worked example, and answer: '+esc(t.question)+'</p>')+'</section>';
}
function reactionEvidenceGuide(url){
 return '<section class="panel"><h2>Read reaction information at the right level</h2><dl><dt>Net reaction</dt><dd>Balanced overall reactants and products; does not establish a sequence of steps.</dd><dt>Formal illustrative pathway</dt><dd>Balanced teaching sequence with bookkeeping of atoms, electrons and sites; not a verified microscopic mechanism.</dd><dt>Proposed elementary mechanism</dt><dd>Material- and condition-specific hypothesis requiring kinetic, spectroscopic or other independent evidence.</dd><dt>Thermodynamic energy profile</dt><dd>State free energies at specified conventions; not activation barriers or rate predictions.</dd></dl><p><a href="'+url("mechanism-library")+'">Inspect formal pathways and their scope</a></p></section>';
}
function analysisChoiceMarkup(url){
 return '<section class="panel"><h2>Choose an analysis workflow</h2><p><a href="'+esc(kgURL({route:"analyze",anchor:"data-workbench"},url))+'">Quick analysis — two-column integration, signed iR correction and regression</a></p><p><a href="'+esc(kgURL({route:"analyze",anchor:"lib-diagnostics"},url))+'">Guided troubleshooting — control checks for unexpected results</a></p><p><a href="'+url("research")+'">Mapped-data workspace — multichannel import, provenance, transformations, fitting and export</a></p><p class="model-scope">Use quick analysis for a small, well-defined trace; troubleshooting to design controls; mapped data for reusable processing and explicit channel units. None uploads user data.</p></section>';
}
function modelDiscoveryMarkup(url){
 const group=m=>atlasModelGroups.find(g=>g[1].split(" ").includes(m.id))?.[0]||Object.entries(topicToolsV03).find(([,ids])=>ids.includes(m.id))?.[0]||"Other models";
 const entries=models.map(m=>{const g=group(m),title=topics.find(t=>t.id===g)?.title||g;let axes=[],label="";try{const v=m.calc(Object.fromEntries(m.fields.map(([k,,v])=>[k,Array.isArray(v)?v[0]:v])));axes=v.axes||[];label=v.label;}catch{}return {id:m.id,title:m.title,group:title,quantity:[label,...axes].join(" · "),question:m.question};});
 entries.push({id:"ir-tafel",title:"Influence of iR Compensation on Tafel Analysis",group:"Interfaces & electrode kinetics",quantity:"Tafel slope · current density · overpotential",question:"Residual resistance and fitting range"});
 return '<section class="panel"><h2>Find a model by technique or quantity</h2><label>Technique or topic<select id="model-category"><option value="all">All techniques</option>'+[...new Set(entries.map(e=>e.group))].sort().map(g=>'<option>'+esc(g)+'</option>').join("")+'</select></label><label>Search models and measured quantities<input type="search" id="model-query" placeholder="e.g. current, capacitance, phase"></label><p id="model-status" role="status">'+entries.length+' models</p><div id="model-discovery">'+entries.map(e=>'<a class="row" data-group="'+esc(e.group)+'" href="'+url(toolPath(e.id))+'"><div><strong>'+esc(e.title)+'</strong><p>'+esc(e.quantity)+'</p><p>'+esc(e.question)+'</p></div><small>'+esc(e.group)+'</small></a>').join("")+'</div></section>';
}
function experimentDiscoveryMarkup(url){
 const rows=[...wsExperiments.map(e=>({id:e.id,title:e.title,scope:e.scope,route:"virtual-lab",kind:"Integrated"})),...Object.entries(advExperiments).map(([id,e])=>({id,title:e.title,scope:e.scope,route:"advanced-lab",kind:"Advanced"}))];
 return '<details class="panel" id="experiment-discovery"><summary>Find any virtual or advanced experiment ('+rows.length+')</summary><p>Choose an experiment or load its default scenario, run it, inspect assumptions, then analyze or export the synthetic trace.</p><label>Experiment search<input type="search" data-simple-filter="experiment-list" placeholder="CV, EIS, spectroscopy…"></label><div id="experiment-list">'+rows.map(e=>'<a class="row" href="'+esc(kgURL({route:e.route,params:{experiment:e.id}},url))+'"><div><strong>'+esc(e.title)+'</strong><p>'+esc(e.scope)+'</p></div><small>'+e.kind+'</small></a>').join("")+'</div></details>';
}

function focusedDerivation(id,url){
 const records={
 potentiostat:{title:"Worked scenario: what does the feedback loop actually control?",rows:[["E_WE − E_RE = E_set","The high-input-impedance reference measurement provides the feedback error. The counter electrode supplies the cell current; it is not the reference."],["E_interface ≈ E_reported − I Ru","With signed total current, this lumped approximation removes the uncompensated solution drop between working interface and reference sensing position."],["I = −5 mA; Ru = 20 Ω; E_reported = 0.400 V","I Ru = −0.100 V, so E_interface ≈ 0.500 V, assuming no prior correction. The sign matters for cathodic currents."],["Compliance and stability","If the required output exceeds the instrument voltage/current compliance, the requested potential may not be maintained. Confirm using instrument status, a suitable dummy cell and the recorded response."]],links:["learn/ohmic","explore/ir","learn/cell"]},
 "tafel-method":{title:"Derivation and worked scenario: intrinsic versus apparent Tafel slope",rows:[["j ≈ j₀ exp(αnFη/RT)","An anodic single-branch approximation requires a justified potential domain; the reverse branch and transport are negligible in this simplified law."],["η = (2.303RT/αnF) log₁₀(j/j₀)","At 298.15 K and assumed αn = 0.5 the ideal slope is about 118 mV/decade. This is not a unique mechanistic assignment."],["η_meas = η_kin + I Ru,res","For positive anodic current I = A_geo j, a residual uncompensated resistance adds a current-dependent term. Use A and Ω, not mA and Ω without conversion."],["b_app = b_kin + ln(10) I Ru,res","For 1 mA and 20 Ω residual resistance, the local slope increases by 46.1 mV/decade; doubling current doubles that contribution. Check the fitting window, product partial current and stationarity."]],links:["explore/ir-tafel","learn/ohmic","learn/rate-control"]},
 impedance:{title:"Derivation and worked scenario: a simple impedance arc",rows:[["Z_C = 1/(iωC); ω = 2πf","Use the e^(iωt) convention; an ideal capacitor has negative imaginary impedance."],["Y_parallel = 1/R + iωC; Z = Rs + 1/Y_parallel","Admittances add in parallel; the ideal circuit gives a high-frequency intercept Rs and low-frequency intercept Rs + R."],["f_max = 1/(2πRC)","For R = 100 Ω and C = 10 µF the arc apex is about 159 Hz. With Rs = 10 Ω the apex is (Re Z, −Im Z) = (60 Ω, 50 Ω)."],["Check the experiment","Amplitude series, repeated spectra, drift controls and appropriate frequency-domain consistency checks precede mechanistic interpretation. Equal time constants can give indistinguishable circuits; a fit alone does not identify a process."]],links:["explore/eis","explore/rc-frequency","learn/cpe-method"]}
 };
 const q=records[id];if(!q)return "";return '<section class="panel"><h2>'+esc(q.title)+'</h2><ol class="foundation-derivation">'+q.rows.map(([eq,reason])=>'<li><div class="foundation-equation">'+esc(eq)+'</div><p>'+esc(reason)+'</p></li>').join("")+'</ol><p class="model-scope">Ideal teaching calculation; independent scientific review pending. See the assigned sources in this lesson.</p><p>Investigate: '+q.links.map(r=>'<a href="'+url(r)+'">'+esc(titleFor(r))+'</a>').join(" · ")+'</p></section>';
}

function claimEvidence(id){
 if(id==="orr-chemistry")return '<p class="source-note">For the oxygen/peroxide standard-state thermodynamic discussion: <a href="https://doi.org/10.1021/acscatal.5c08411">oxygen and peroxide thermodynamics (assigned supporting literature)</a>. Values are stated at the reference conditions above; see the independent-review register for limits.</p>';
 if(id==="tafel-method")return '<p class="source-note">For Tafel-plot interpretation and diagnostic limitations: <a href="https://doi.org/10.1021/acsenergylett.4c00266">2024 Tafel diagnostics study</a> (assigned supporting literature).</p>';
 if(id==="impedance")return '<p class="source-note">For EIS methodology and equivalent-circuit interpretation: <a href="https://doi.org/10.1021/acsmeasuresciau.2c00070">source-linked EIS tutorial</a>. A circuit fit does not uniquely identify an interfacial mechanism.</p>';
 return "";
}
