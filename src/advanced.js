/* Advanced scientific teaching workspaces. Original implementation; see RIGHTS.md. */
const advRefs=[
["Nørskov et al. (2004), Origin of the Overpotential for Oxygen Reduction at a Fuel-Cell Cathode","https://doi.org/10.1021/jp047349j"],
["Quasireversible cyclic voltammetry of a surface confined redox system: a mathematical treatment","https://www.sciencedirect.com/science/article/pii/S1388248105000068"],
["Scharifker and Hills (1983), Theoretical and experimental studies of multiple nucleation","https://www.sciencedirect.com/science/article/pii/0013468683851639"],
["NIST: Effective attenuation lengths for different quantitative applications of X-ray photoelectron spectroscopy","https://www.nist.gov/publications/effective-attenuation-lengths-different-quantitative-applications-x-ray-photoelectron"],
["IUPAC terminology of electrochemical methods of analysis (2019)","https://doi.org/10.1515/pac-2018-0109"]
];
advRefs.push(
 ["Understanding the charging of supercapacitors by electrochemical quartz crystal microbalance","https://doi.org/10.1039/D2IM00038E"],
 ["Surface-enhanced infrared absorption spectroscopy","https://www.nature.com/articles/s43586-023-00253-8"],
 ["IUPAC Cottrell equation","https://goldbook.iupac.org/terms/view/09069"],
 ["Lazanas and Prodromidis (2023), Electrochemical Impedance Spectroscopy—A Tutorial","https://doi.org/10.1021/acsmeasuresciau.2c00070"]
);
function advRef(ids){return '<h3>Scientific basis and further reading</h3><ul>'+ids.map(i=>'<li><a href="'+esc(advRefs[i][1])+'">'+esc(advRefs[i][0])+'</a></li>').join("")+'</ul><p class="model-scope">Source-linked teaching model; independent scientific review pending.</p>';}
const advDot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0),advNorm=a=>{const n=Math.hypot(...a);return a.map(x=>x/n);},advCross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
// Conventional cubic half-lattice coordinates: FCC even sum; BCC identical parity.
// HCP uses a triangular basal lattice and a two-layer basis (ideal c/a).
const advFacets={FCC:["111","100","110"],BCC:["111","100","110"],HCP:["0001"]};
function advSurface(facet,a,structure="FCC"){
 if(!Object.hasOwn(advFacets,structure)||!advFacets[structure].includes(facet)||!Number.isFinite(a)||a<.2||a>.6)throw Error("Choose a supported ideal surface and lattice parameter from 0.2–0.6 nm.");
 const atoms=[];
 if(structure==="HCP"){
  const c=Math.sqrt(8/3)*a;
  for(let layer=0;layer<3;layer++)for(let i=-5;i<=5;i++)for(let j=-5;j<=5;j++){
   const shift=(layer%2)/3,x=i+j/2+1.5*shift,y=Math.sqrt(3)/2*(j+shift);
   if(Math.abs(x)>1.65||Math.abs(y)>1.35)continue;
   atoms.push({x:x*a,y:y*a,z:-layer*c/2,layer,site:[i,j,layer]});
  }
  return {structure,facet,atoms,density:2/(Math.sqrt(3)*a*a),spacing:a,layerGap:c/2,planeSpacing:c,bulkCN:12,surfaceCN:9,stacking:"ABAB",c};
 }
 const h=facet.split("").map(Number),n=advNorm(h),u=advNorm(advCross(n,[0,0,1])),v=advCross(n,u);
 const step=structure==="FCC"?(facet==="111"?2:1):(facet==="110"?2:1);
 const allowed=structure==="FCC"?r=>r.reduce((s,x)=>s+x,0)%2===0:r=>r.every(x=>Math.abs(x%2)===Math.abs(r[0]%2));
 for(let i=-12;i<=12;i++)for(let j=-12;j<=12;j++)for(let k=-12;k<=12;k++){
  const r=[i,j,k];if(!allowed(r))continue;
  const layer=-advDot(r,h)/step;if(!Number.isInteger(layer)||layer<0||layer>2)continue;
  const x=advDot(r,u)/2,y=advDot(r,v)/2;if(Math.abs(x)>1.65||Math.abs(y)>1.35)continue;
  atoms.push({x:x*a,y:y*a,z:advDot(r,n)*a/2,layer,site:r});
 }
 const fcc=structure==="FCC",factor=fcc?{111:4/Math.sqrt(3),100:2,110:Math.sqrt(2)}[facet]:{111:1/Math.sqrt(3),100:1,110:Math.sqrt(2)}[facet];
 const nn=[];for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++)for(let k=-1;k<=1;k++){const r=[i,j,k];if(advDot(r,r)===(fcc?2:3))nn.push(r);}
 return {structure,facet,atoms,density:factor/(a*a),spacing:a*(fcc?Math.sqrt(2)/2:Math.sqrt(3)/2),layerGap:a*step/(2*Math.hypot(...h)),planeSpacing:a/Math.hypot(...h),bulkCN:nn.length,surfaceCN:nn.filter(r=>advDot(r,h)<=0).length,stacking:fcc&&facet==="111"?"ABCABC":null};
}
function advSurfaceSVG(s,a,angle,tilt,depth){
 const az=angle*Math.PI/180,t=tilt*Math.PI/180,scale=68/a;
 const p=s.atoms.filter(r=>r.layer<depth).map(r=>{const x=r.x*Math.cos(az)-r.y*Math.sin(az),y=r.x*Math.sin(az)+r.y*Math.cos(az);return {...r,px:250+x*scale,py:150+(y*Math.cos(t)-r.z*Math.sin(t))*scale,dep:y*Math.sin(t)+r.z*Math.cos(t)};}).sort((a,b)=>a.dep-b.dep);
 return '<svg viewBox="0 0 500 350" class="lib-structure" role="img" aria-label="Projected ideal '+esc(s.structure)+' ('+esc(s.facet)+') atomic slab, with layer colors"><title>'+esc(s.structure+' ('+s.facet+'); a='+a+' nm; view azimuth='+angle+'°, tilt='+tilt+'°; '+depth+' layers; ideal unrelaxed geometry')+'</title><g>'+p.map(r=>'<circle cx="'+r.px.toFixed(2)+'" cy="'+r.py.toFixed(2)+'" r="15" fill="'+["#78b49d","#a0abbc","#64748b"][r.layer]+'" stroke="#456859" stroke-width="1"/>').join("")+'</g></svg>';
}
const advExperiments={
 surface:{title:"Reversible surface-confined voltammetry",fields:[["area","Area (cm²)",.196,.01,2],["gamma","Total redox coverage (nmol/cm²)",1,.01,10],["v","Scan rate (V/s)",.1,.01,1],["n","Electron count",1,1,3]],axes:["E − E°′ (V)","Current (mA)"],scope:"Noninteracting reversible surface redox at 298.15 K; no transport, charging or kinetic lag. Peak current is proportional to scan rate.",refs:[1]},
 nucleation:{title:"Diffusion-controlled nucleation",fields:[["tm","Time of maximum (s)",1,.1,10],["im","Current magnitude at maximum (mA)",1,.01,10]],axes:["Time (s)","Current magnitude (mA)"],scope:"Scharifker–Hills limiting instantaneous and progressive 3D diffusion-controlled growth. Scaling parameters are specified, not fitted. No proof of a unique mechanism.",refs:[2]},
 deposition:{title:"Electrodeposition mass balance",fields:[["i","Current magnitude (mA)",2,.01,10],["eff","Current efficiency (%)",90,0,100],["M","Molar mass (g/mol)",63.546,10,250],["n","Electron count",2,1,6],["time","Duration (s)",60,1,300]],axes:["Time (s)","Deposited mass (µg)"],scope:"Faraday mass balance for constant current and efficiency. No morphology, nucleation or side-reaction kinetics predicted.",refs:[4]},
 eqcm:{title:"EQCM rigid-film mass response",fields:[["i","Current magnitude (mA)",1,.01,10],["M","Molar mass (g/mol)",63.546,10,250],["n","Electron count",2,1,6],["A","Active quartz area (cm²)",.2,.05,2],["Cq","Mass sensitivity (ng cm⁻² Hz⁻¹)",17.7,1,100],["time","Duration (s)",30,1,120]],axes:["Time (s)","Fundamental frequency shift (Hz)"],scope:"100% deposition efficiency and uniform rigid film, calibrated fundamental Sauerbrey sensitivity. No viscoelastic or liquid loading contribution.",refs:[4]},
 xps:{title:"XPS overlayer attenuation",fields:[["d","Film thickness (nm)",2,0,10],["L","Effective attenuation length (nm)",2,.5,5]],axes:["Emission angle from normal (°)","Substrate intensity ratio I/I₀"],scope:"Flat homogeneous film, single fixed effective attenuation length, exponential approximation. Not a composition fit; angular and energy dependence can matter.",refs:[3]},
 ir:{title:"Ideal vibrational orientation sensitivity",fields:[["theta","Dipole angle from surface normal (°)",30,0,90],["coverage","Relative population",.7,0,1],["center","Band position (cm⁻¹)",2000,1500,2500],["width","Gaussian FWHM (cm⁻¹)",30,5,100]],axes:["Wavenumber (cm⁻¹)","Relative absorbance"],scope:"Ideal normal-field projection of a single transition dipole: intensity proportional to population × cos²θ. Fixed enhancement, Gaussian band, no optical transfer function. Not calibrated ATR-SEIRAS or orientation determination.",refs:[4]},
 xrd:{title:"Bragg shift under lattice strain",fields:[["d","Unstrained spacing (nm)",.226,.1,.4],["strain","Uniform normal strain (%)",1,-3,3],["lambda","Wavelength (nm)",.15406,.05,.2],["width","Gaussian FWHM (° 2θ)",.3,.05,1]],axes:["Scattering angle 2θ (°)","Relative intensity"],scope:"First-order Bragg relation and illustrative Gaussian peaks of equal amplitude and width. Strain changes spacing, not domain size or peak shape. No instrument broadening model.",refs:[4]}
};
advExperiments.eqcm.refs=[4,5];advExperiments.ir.refs=[6];
advExperiments.doubleStep={title:"Double-potential-step chronoamperometry",fields:[["area","Area (cm²)",.196,.01,2],["C","Initial Ox concentration (mM)",1,.1,10],["D","Common diffusivity (cm²/s)",1e-5,1e-7,1e-4],["n","Electron count",1,1,3],["tau","First-step duration (s)",1,.1,10]],axes:["Time (s)","Current (mA)"],scope:"Planar semi-infinite diffusion, initially Ox only, equal diffusivities and diffusion-limited reduction followed by complete boundary reoxidation. No kinetic lag, charging or follow-up chemistry. Singular endpoints omitted; plotted points do not connect across reversal.",refs:[7]};
advExperiments.cpeWarburg={title:"CPE and semi-infinite diffusion impedance",fields:[["Rs","Series resistance (Ω)",10,0,100],["Rct","Charge-transfer resistance (Ω)",100,1,1000],["Q","CPE coefficient (µS·s^α)",100,1,1000],["alpha","CPE exponent α",.85,.5,1],["sigma","Warburg coefficient (Ω·s⁻¹/²)",30,0,200]],axes:["Re Z (Ω)","−Im Z (Ω)"],scope:"Rs + [CPE ∥ (Rct + Zw)], with Zw = σ(1−i)/√ω and Y_CPE = Q(iω)^α. Reference omits diffusion, retaining the same CPE. Frequency range 0.01–100,000 Hz. No model selection or kinetic assignment from shape alone.",refs:[8]};
function advCalculate(id,p){
 const spec=advExperiments[id];if(!spec)throw Error("Unknown experiment.");
 for(const [k,,v,lo,hi] of spec.fields)if(!Number.isFinite(p[k])||p[k]<lo||p[k]>hi||(k==="n"&&!Number.isInteger(p[k])))throw Error("Invalid "+k);
 const lin=(a,b,n=201)=>Array.from({length:n},(_,i)=>a+(b-a)*i/(n-1));let points,comparison=null,summary="",scatter=false,frequency=null;
 if(id==="surface"){
  const peak=p.n**2*F**2*p.area*p.gamma*1e-9*p.v/(4*R*298.15)*1000;
  const mag=e=>peak/Math.cosh(p.n*F*e/(2*R*298.15))**2;
  const x=lin(.25,-.25);points=x.map(e=>[e,-mag(e)]).concat(x.slice().reverse().map(e=>[e,mag(e)]));summary="Peak magnitude "+peak.toPrecision(5)+" mA; full-conversion charge "+(p.n*F*p.area*p.gamma*1e-3).toPrecision(5)+" µC.";
 }else if(id==="nucleation"){
  const x=lin(0,5),shape=(t,k,b,power)=>t===0?0:Math.sqrt(k/t)*(-Math.expm1(-b*t**power));
  points=x.map(t=>[t*p.tm,p.im*shape(t,1.9542,1.2564,1)]);comparison=x.map(t=>[t*p.tm,p.im*shape(t,1.2254,2.3367,2)]);summary="Primary: instantaneous; comparison: progressive. Rounded theoretical coefficients give maxima approximately at t/tₘ=1.";
 }else if(id==="deposition"||id==="eqcm"){
  const m=t=>p.i*1e-3*t*p.M/(p.n*F)*(id==="deposition"?p.eff/100:1)*1e6;
  points=lin(0,p.time).map(t=>[t,id==="deposition"?m(t):-m(t)*1000/(p.A*p.Cq)]);
  summary="Final mass "+m(p.time).toPrecision(5)+" µg"+(id==="eqcm"?"; final frequency shift "+points.at(-1)[1].toPrecision(5)+" Hz.":".");
 }else if(id==="doubleStep"){
  const t=p.tau,k=cottrell(1,p.area,p.C,p.D,p.n);
  points=lin(.005*t,t,201).map(x=>[x,-k/Math.sqrt(x)]).concat(lin(.005*t,t,201).map(x=>[t+x,k*(1/Math.sqrt(x)-1/Math.sqrt(t+x))]));scatter=true;
  summary="Reduction followed by anodic recovery of generated Red. First sampled current "+points[0][1].toPrecision(5)+" mA; reversal at "+t+" s.";
 }else if(id==="cpeWarburg"){
  frequency=lin(-2,5,201).map(x=>10**x);
  const z=(f,sigma)=>{const w=2*Math.PI*f,d=sigma/Math.sqrt(w),r=p.Rct+d,den=r*r+d*d,Q=p.Q*1e-6*w**p.alpha,yr=r/den+Q*Math.cos(Math.PI*p.alpha/2),yi=d/den+Q*Math.sin(Math.PI*p.alpha/2),y2=yr*yr+yi*yi;return[p.Rs+yr/y2,yi/y2];};
  points=frequency.map(f=>z(f,p.sigma));comparison=frequency.map(f=>z(f,0));summary="Comparison: identical Rs, Rct and CPE with σ=0. Both traces use the same frequency grid. Nyquist axes preserve equal spatial scaling.";
 }else if(id==="xps"){
  points=lin(0,75).map(angle=>[angle,Math.exp(-p.d/(p.L*Math.cos(angle*Math.PI/180)))]);summary="Normal-emission substrate ratio "+points[0][1].toPrecision(5)+".";
 }else if(id==="ir"){
  const amp=p.coverage*Math.cos(p.theta*Math.PI/180)**2,g=x=>Math.exp(-4*Math.LN2*((x-p.center)/p.width)**2);
  points=lin(p.center-150,p.center+150).map(x=>[x,amp*g(x)]);comparison=points.map(([x])=>[x,p.coverage*g(x)]);summary="Normal-field projection factor "+(Math.cos(p.theta*Math.PI/180)**2).toPrecision(5)+". Comparison: normal dipole at the same population.";
 }else{
  const angle=d=>{const z=p.lambda/(2*d);if(z>=1)throw Error("No first-order Bragg angle for these parameters.");return 2*Math.asin(z)*180/Math.PI;};
  const a=angle(p.d),b=angle(p.d*(1+p.strain/100)),g=(x,c)=>Math.exp(-4*Math.LN2*((x-c)/p.width)**2);
  points=lin(Math.max(0,Math.min(a,b)-2),Math.min(180,Math.max(a,b)+2),401).map(x=>[x,g(x,b)]);comparison=points.map(([x])=>[x,g(x,a)]);summary="Unstrained 2θ "+a.toFixed(4)+"°; strained "+b.toFixed(4)+"°; shift "+(b-a).toFixed(4)+"°.";
 }
 if(points.some(r=>r.some(x=>!Number.isFinite(x))))throw Error("Nonfinite result.");
 return {points,comparison,summary,axes:spec.axes,scatter,frequency};
}
function advAdsorption(kind){
 const oxygen=(x,y)=>'<circle cx="'+x+'" cy="'+y+'" r="17" fill="#cf514c"/><text x="'+x+'" y="'+(y+5)+'" text-anchor="middle" fill="#fff" font-size="12">O</text>';
 const bond=(x,y,X,Y)=>'<path d="M'+x+' '+y+'L'+X+' '+Y+'" stroke="currentColor" stroke-width="3"/>';
 let s='<svg viewBox="0 0 400 190" class="lib-structure" role="img" aria-label="'+esc(kind)+' idealized oxygen adsorption geometry"><g fill="#9aa9b9" stroke="#66788d">';
 for(let j=0;j<2;j++)for(let i=0;i<7;i++)s+='<circle cx="'+(38+54*i)+'" cy="'+(125+j*43)+'" r="23"/>';
 s+='</g>';if(kind==="end-on")s+=bond(146,102,146,69)+bond(146,69,174,35)+oxygen(146,69)+oxygen(174,35);
 else if(kind==="side-on")s+=bond(146,102,146,69)+bond(200,102,200,69)+bond(146,69,200,69)+oxygen(146,69)+oxygen(200,69);
 else s+=bond(146,102,146,69)+bond(254,102,254,69)+oxygen(146,69)+oxygen(254,69);
 return s+'</svg>';
}
function advPage(route,url){
 if(route==="surface-explorer")return '<p class="notice">Ideal single-element FCC, BCC and ideal-ratio HCP geometry. Enter a lattice parameter appropriate to your material and state; no material-specific value is assumed. HCP uses c/a = √(8/3) and currently supports only the basal plane (0001). The finite slab is not a DFT-optimized surface.</p><div class="panel adv-grid"><div><label>Crystal structure<select id="adv-structure"><option>FCC</option><option>BCC</option><option>HCP</option></select></label><label>Surface<select id="adv-facet"><option>111</option><option>100</option><option>110</option></select></label><label>Lattice parameter a (nm)<input id="adv-a" type="number" step=".001" min=".2" max=".6" value=".4"></label><label>Azimuth (°)<input id="adv-angle" type="range" min="0" max="360" value="0"></label><label>Tilt (°)<input id="adv-tilt" type="range" min="0" max="70" value="0"></label><label>Visible layers<select id="adv-depth"><option value="1">Top layer</option><option value="2">Two layers</option><option value="3">Three layers</option></select></label><div id="adv-surface-summary" aria-live="polite"></div></div><div><div id="adv-surface-view"></div><label>Compare a second plane at the same scale<select id="adv-second-facet"><option value="">No comparison</option></select></label><div id="adv-surface-second"></div><p id="adv-geometry" class="model-scope" role="status"></p><button id="adv-surface-export" type="button">Export geometry SVG</button></div></div><p>Surface density counts ideal lattice sites per area, not electrochemically accessible sites. Top layer green, second layer light gray, third layer dark gray. Atom symbols have schematic radii. Coordination counts nearest neighbors of a bulk site and an ideal top-layer site of the infinite half-crystal, not the finite patch edges. The occupied-layer gap can differ from the conventional geometric plane spacing d(hkl); for HCP the geometric basal repeat is c while adjacent layers are c/2. These spacings do not imply allowed diffraction reflections. Relaxation, defects, segregation and adsorbates are omitted.</p><p>Scientific basis: <a href="https://www.iucr.org/what-we-do/education/pamphlets/close-packed-structures">IUCr close-packed structures</a> · <a href="https://lampz.tugraz.at/~hadley/ss1/crystalstructure/structures/hcp/hcp.php/hcp_jsmol.php">TU Graz ideal HCP structure</a>. Cubic densities follow from counting occupied sites in a primitive surface cell. Independent scientific review pending.</p><p>'+libLink(url,"materials","Compare material profiles")+' · '+libLink(url,"materials/pt","Pt (FCC)")+' · '+libLink(url,"materials/fe","Fe (BCC)")+' · '+libLink(url,"materials/co","Co (HCP reference)")+' · '+libLink(url,"learn/surface-state","Working-state reconstruction and oxide formation")+' · '+libLink(url,"learn/adsorption","Adsorbates and coverage")+'</p>';
 if(route==="mechanism-library")return wsMechanismMarkup("orr-chemistry",url,true)+'<p class="notice">These drawings describe possible geometric configurations, not proven adsorption structures or pathways for any particular catalyst.</p><div class="panel"><label>Oxygen adsorption geometry<select id="adv-ads"><option>end-on</option><option>side-on</option><option>dissociative</option></select></label><div id="adv-ads-view"></div></div><h2>Surface reaction energetics</h2><p>Computational hydrogen electrode free-energy diagrams describe thermodynamic states and potential-dependent reaction energies; they do not supply activation barriers, rates or a unique pathway.</p>'+libSectionLinks(url,[["learn/orr-chemistry","ORR mechanism","Associative and peroxide branches","Reactions"],["learn/oer","OER mechanism","Formal oxygen evolution steps","Reactions"],["explore/che","ORR energetics","Computational hydrogen electrode","Explore"],["explore/oer-che","OER energetics","Potential-dependent free energies","Explore"],["materials/pd","Pd hydrogen absorption","Surface versus bulk processes","Lab"]])+advRef([0]);
 if(route==="advanced-lab")return '<p class="notice">All traces are synthetic teaching examples. They are not experimental data or material-specific predictions.</p><div class="panel"><label>Choose experiment<select id="adv-experiment">'+Object.entries(advExperiments).map(([k,v])=>'<option value="'+k+'">'+esc(v.title)+'</option>').join("")+'</select></label><div class="adv-grid"><div><div class="data-fields" id="adv-fields"></div><button id="adv-run" type="button">Run experiment</button><button id="adv-export" type="button" disabled>Export synthetic CSV</button><button id="adv-send" type="button" disabled>Send synthetic trace to Research</button><p id="adv-scope"></p><div id="adv-refs"></div></div><div id="adv-output" aria-live="polite"></div></div></div><p>'+libLink(url,"virtual-lab","Return to integrated virtual laboratory")+'</p>';
 return '<p class="notice">Qualitative comparison only. No ranking is inferred from material identity or reaction name. Compare measurements only at matched potential scales, electrolyte, temperature, normalization and product-accounting conditions.</p><div class="panel"><label>Comparison type<select id="adv-kind"><option value="material">Materials</option><option value="reaction">Reactions</option><option value="method">Characterization methods</option></select></label><div class="adv-grid"><label>First entry<select id="adv-left"></select></label><label>Second entry<select id="adv-right"></select></label></div><fieldset><legend>Comparison evidence context (optional; not a performance ranking)</legend><p class="model-scope">Only enter non-confidential context if you intend to share it: these fields are included in the comparison URL. No experimental trace is attached.</p><div class="data-fields"><label>Reaction<input id="adv-context-reaction" maxlength="160"></label><label>Electrolyte<input id="adv-context-electrolyte" maxlength="160"></label><label>Potential range and reference<input id="adv-context-potential" maxlength="160"></label><label>Surface condition<input id="adv-context-surface" maxlength="160"></label><label>Normalization<input id="adv-context-normalization" maxlength="160"></label></div></fieldset><p><a id="adv-compare-share" href="'+url("comparison")+'">Link to this comparison</a></p><p id="adv-compare-status" class="model-scope" role="status"></p><div id="adv-comparison" class="adv-grid"></div></div>';
}
function advMount(route,url,query=null){
 const el=id=>document.getElementById("adv-"+id);
 if(route==="surface-explorer"){
  const draw=()=>{try{const a=Number(el("a").value),s=advSurface(el("facet").value,a,el("structure").value);const angle=+el("angle").value,tilt=+el("tilt").value,depth=+el("depth").value;el("surface-view").innerHTML=advSurfaceSVG(s,a,angle,tilt,depth);const second=el("second-facet").value;el("surface-second").innerHTML=second?advSurfaceSVG(advSurface(second,a,s.structure),a,angle,tilt,depth):"";el("geometry").textContent=s.structure+" unit cell · plane ("+s.facet+")"+(second?" vs ("+second+")":"")+" · a = "+a+" nm · view normal to plane at zero tilt, azimuth "+angle+"°, tilt "+tilt+"° · "+depth+" visible layer(s) · equal scale, ideal unrelaxed lattice; HCP ideal c/a.";el("surface-summary").textContent="Ideal density "+s.density.toFixed(3)+" atoms/nm²; nearest-neighbor distance "+s.spacing.toFixed(4)+" nm; adjacent occupied-plane gap "+s.layerGap.toFixed(4)+" nm; geometric plane spacing "+s.planeSpacing.toFixed(4)+" nm; bulk/top-layer nearest-neighbor coordination "+s.bulkCN+"/"+s.surfaceCN+(s.stacking?"; stacking "+s.stacking:"")+(s.c?"; c = "+s.c.toFixed(4)+" nm":"")+".";}catch(e){el("surface-summary").textContent=e.message;el("surface-view").textContent="";}};
  el("structure").onchange=()=>{const old=el("facet").value,facets=advFacets[el("structure").value];el("facet").innerHTML=facets.map(f=>'<option value="'+f+'">('+f+')</option>').join("");if(facets.includes(old))el("facet").value=old;const second=el("second-facet").value;el("second-facet").innerHTML='<option value="">No comparison</option>'+facets.map(f=>'<option value="'+f+'">('+f+')</option>').join("");if(facets.includes(second))el("second-facet").value=second;draw();};
  for(const k of ["facet","second-facet","a","angle","tilt","depth"]){el(k).oninput=draw;el(k).onchange=draw;}el("surface-export").onclick=()=>{const svg=el("surface-view").querySelector("svg");if(svg){const copy=svg.cloneNode(true);copy.setAttribute("xmlns","http://www.w3.org/2000/svg");wsDownload("atlas-ideal-"+el("structure").value+"-"+el("facet").value+".svg",copy.outerHTML,"image/svg+xml");}};el("structure").onchange();
 }else if(route==="mechanism-library"){
  const draw=()=>{const k=el("ads").value;el("ads-view").innerHTML=advAdsorption(k)+'<p class="model-scope">'+(k==="end-on"?"Intact O–O; one oxygen shown bonded to the surface.":k==="side-on"?"Intact O–O; both oxygen atoms shown interacting with adjacent sites.":"Separated O atoms; no O–O bond. These drawings do not specify dissociation energetics.")+'</p>';};el("ads").onchange=draw;draw();
 }else if(route==="advanced-lab"){
  const requested=query?.get("experiment");if(requested&&Object.hasOwn(advExperiments,requested))el("experiment").value=requested;
  let result=null,params=null;const run=()=>{try{const id=el("experiment").value,s=advExperiments[id];params=Object.fromEntries(s.fields.map(([k])=>[k,el("fields").querySelector('[name="'+k+'"]').value.trim()===""?NaN:Number(el("fields").querySelector('[name="'+k+'"]').value)]));result=advCalculate(id,params);el("output").innerHTML='<p><strong>'+esc(result.summary)+'</strong></p>'+wsPlot(result.points,result.axes,result.comparison,{scatter:result.scatter})+(result.comparison?'<p class="model-scope">Solid: primary model; dashed: comparison model.</p>':"");el("export").disabled=el("send").disabled=false;}catch(e){el("output").textContent=e.message;el("export").disabled=el("send").disabled=true;result=null;}};
  const setup=()=>{const s=advExperiments[el("experiment").value];el("fields").innerHTML=s.fields.map(([k,label,v,lo,hi])=>'<label>'+esc(label)+'<input type="number" name="'+k+'" value="'+v+'" min="'+lo+'" max="'+hi+'" step="any"></label>').join("");el("scope").textContent=s.scope;el("refs").innerHTML=advEquation(el("experiment").value)+advRef(s.refs);el("fields").oninput=()=>{result=null;el("export").disabled=el("send").disabled=true;el("output").textContent="Parameters changed; run again.";};run();};el("experiment").onchange=setup;el("run").onclick=run;el("export").onclick=()=>{if(!result)return;const keys=Object.keys(params),rows=result.points.map((r,i)=>[...(result.frequency?[result.frequency[i]]:[]),...r,...(result.comparison?result.comparison[i]:[]),...keys.map(k=>params[k])]);wsDownload("atlas-synthetic-"+el("experiment").value+".csv",wsCSV([...(result.frequency?["frequency_Hz"]:[]),...result.axes,...(result.comparison?result.axes.map(x=>"comparison_"+x):[]),...keys.map(k=>"parameter_"+k)],rows));};el("send").onclick=()=>{if(!result)return;const id=el("experiment").value,s=advExperiments[id],columns=[...(result.frequency?["frequency_Hz"]:[]),...result.axes,...(result.comparison?result.axes.map(x=>"comparison_"+x):[])],rows=result.points.map((row,i)=>[...(result.frequency?[result.frequency[i]]:[]),...row,...(result.comparison?result.comparison[i]:[])]),payload={experiment:id,full:{columns,rows,parameters:{...params},lesson:kgAdvancedLessons[id],scope:s.scope,source:"advanced-lab",parameterDefinitions:s.fields.map(([key,label])=>({key,label})),release:ATLAS_VERSION}};if(document.documentElement.hasAttribute("data-single")){wsTransfer=payload;location.href=url("research");}else{try{sessionStorage.setItem("atlas-synthetic-transfer",JSON.stringify(payload));location.href=url("research");}catch{el("output").insertAdjacentHTML("beforeend","<p>Session transfer unavailable; export CSV instead.</p>");}}};setup();
 }else{
  const contextKeys=["reaction","electrolyte","potential","surface","normalization"],requested=query?.get("kind");if(["material","reaction","method"].includes(requested))el("kind").value=requested;
   const setup=()=>{const kind=el("kind").value,list=advComparisonEntries(kind);for(const k of ["left","right"])el(k).innerHTML=list.map(m=>'<option value="'+esc(m.id)+'">'+esc(m.title)+'</option>').join("");el("right").selectedIndex=1;draw();};
  const draw=()=>{const kind=el("kind").value,list=advComparisonEntries(kind),left=el("left").value,right=el("right").value;el("compare-status").textContent=left===right?"Both selections are the same entry. Choose a different entry to compare.":"Comparing "+list.find(m=>m.id===left).title+" and "+list.find(m=>m.id===right).title+". No ranking is inferred.";el("comparison").innerHTML=[left,right].map(id=>advComparisonCard(kind,id,url)).join("");el("compare-share").href=kgURL({route:"comparison",params:{kind,left,right,...Object.fromEntries(contextKeys.filter(k=>el("context-"+k).value).map(k=>["context_"+k,el("context-"+k).value]))}},url);};el("kind").onchange=setup;el("left").onchange=el("right").onchange=draw;setup();for(const k of ["left","right"]){const v=query?.get(k);if(v&&advComparisonEntries(el("kind").value).some(e=>e.id===v))el(k).value=v;}for(const k of contextKeys){const input=el("context-"+k);input.value=(query?.get("context_"+k)||"").slice(0,160);input.oninput=draw;}draw();
 }
}

// The comparison catalog is derived from the canonical profiles, without duplicated scientific text.
function advComparisonEntries(kind){
 const lists={material:()=>libMaterials.map(m=>({id:m[0],title:m[2]})),reaction:()=>reactionCatalog.map(m=>({id:m[0],title:m[2]})),method:()=>libMethods.map(m=>({id:m[0],title:m[1]}))};
 if(!Object.hasOwn(lists,kind))throw Error("Unknown comparison category.");return lists[kind]();
}
function advComparisonCard(kind,id,url){
 const entry=advComparisonEntries(kind).find(m=>m.id===id);if(!entry)throw Error("Unknown comparison entry.");
 const section=(title,body)=>'<h3>'+esc(title)+'</h3><p>'+esc(body)+'</p>';
 let body,route;
 if(kind==="material"){const m=libMaterials.find(x=>x[0]===id);body=section("Material class / reference structure",m[3]+" · "+m[4])+section("Surface state",m[5])+section("Stability",m[6])+section("Reaction relevance",m[7])+section("Experimental controls",m[8])+libSources(m[10],3);route="materials/"+id;}
 else if(kind==="method"){const m=libMethods.find(x=>x[0]===id);body=section("Measurement class",m[2])+section("Physical principle",m[4])+'<h3>Quantitative relation</h3><div class="math-scroll"><math display="block">'+libMath()[id]+'</math></div>'+section("Scope and assumptions",m[6])+section("Experimental controls",m[7])+section("Interpretation and artifacts",m[8])+libSources(m[10],3);route="characterization/"+id;}
 else {const m=reactionCatalog.find(x=>x[0]===id),t=article(id);body='<p>'+esc(m[1])+' · '+esc(m[3])+'</p>'+advReactionComparison(id)+section("Experimental controls",t.control)+section("Limits of interpretation",t.limit);route="learn/"+id;}
 return '<article class="panel" data-comparison-id="'+esc(id)+'"><h2>'+esc(entry.title)+'</h2>'+body+libLink(url,route,"Read full profile →")+'</article>';
}
function advReactionComparison(id){
 const d=reactionDetails[id];if(!d)return "<p>Balanced reaction comparison unavailable; read the linked lesson.</p>";
 return '<h3>Balanced overall reactions</h3>'+d.equations.map(([label,eq])=>'<p class="meta">'+esc(label)+'</p>'+chemEq(eq)).join("")+'<h3>Mechanistic and experimental context</h3>'+d.sections.map(([head,body])=>'<details><summary>'+esc(head)+'</summary><p>'+esc(body)+'</p></details>').join("");
}
function advEquation(id){
 const x={
 surface:'<mrow><msub><mi>I</mi><mi>p</mi></msub><mo>=</mo><mfrac><mrow><msup><mi>n</mi><mn>2</mn></msup><msup><mi>F</mi><mn>2</mn></msup><mi>A</mi><mi>Γ</mi><mi>v</mi></mrow><mrow><mn>4</mn><mi>R</mi><mi>T</mi></mrow></mfrac></mrow>',
 deposition:'<mrow><mi>m</mi><mo>=</mo><mfrac><mrow><mi>η</mi><mrow><mo fence="true" form="prefix" stretchy="false" lspace="0em" rspace="0em">|</mo><mi>I</mi><mo fence="true" form="postfix" stretchy="false" lspace="0em" rspace="0em">|</mo></mrow><mi>t</mi><mi>M</mi></mrow><mrow><mi>n</mi><mi>F</mi></mrow></mfrac></mrow>',
 eqcm:'<mrow><mi>Δf</mi><mo>=</mo><mo>−</mo><mfrac><mi>Δm</mi><mrow><mi>A</mi><msub><mi>C</mi><mi>q</mi></msub></mrow></mfrac></mrow>',
 xps:'<mrow><mfrac><mi>I</mi><msub><mi>I</mi><mn>0</mn></msub></mfrac><mo>=</mo><mi>exp</mi><mo>(</mo><mo>−</mo><mfrac><mi>d</mi><mrow><mi>Λ</mi><mi>cos</mi><mi>θ</mi></mrow></mfrac><mo>)</mo></mrow>',
 ir:'<mrow><mi>A</mi><mo>∝</mo><mi>θ</mi><msup><mi>cos</mi><mn>2</mn></msup><mi>β</mi></mrow>',
 xrd:'<mrow><mn>2</mn><mi>d</mi><mi>sin</mi><mi>θ</mi><mo>=</mo><mi>λ</mi></mrow>',
 nucleation:'<mrow><msup><mrow><mo>(</mo><mfrac><mi>I</mi><msub><mi>I</mi><mi>m</mi></msub></mfrac><mo>)</mo></mrow><mn>2</mn></msup><mo>=</mo><mfrac><mi>A</mi><mi>u</mi></mfrac><msup><mrow><mo>[</mo><mn>1</mn><mo>−</mo><mi>exp</mi><mo>(</mo><mo>−</mo><mi>B</mi><msup><mi>u</mi><mi>p</mi></msup><mo>)</mo><mo>]</mo></mrow><mn>2</mn></msup></mrow>',
 doubleStep:'<mrow><mi>I</mi><mo>(</mo><mi>t</mi><mo>)</mo><mo>=</mo><mi>K</mi><mo>[</mo><mfrac><mn>1</mn><msqrt><mrow><mi>t</mi><mo>−</mo><mi>τ</mi></mrow></msqrt></mfrac><mo>−</mo><mfrac><mn>1</mn><msqrt><mi>t</mi></msqrt></mfrac><mo>]</mo></mrow>',
 cpeWarburg:'<mrow><mi>Z</mi><mo>=</mo><msub><mi>R</mi><mi>s</mi></msub><mo>+</mo><mfrac><mn>1</mn><mrow><mi>Q</mi><msup><mrow><mo>(</mo><mi>iω</mi><mo>)</mo></mrow><mi>α</mi></msup><mo>+</mo><mfrac><mn>1</mn><mrow><msub><mi>R</mi><mi>ct</mi></msub><mo>+</mo><msub><mi>Z</mi><mi>W</mi></msub></mrow></mfrac></mrow></mfrac></mrow>'
 }[id];
 const notes={surface:"Γ is total surface coverage in mol/cm²; convert nmol to mol. Iₚ is a magnitude.",deposition:"η is current efficiency as a fraction; I in A, M in g/mol, t in s.",eqcm:"Δm/A and Cq must use the same mass units.",xps:"Λ is the effective attenuation length; angle θ measured from surface normal.",ir:"θ is relative population and β is transition-dipole angle from surface normal.",xrd:"θ is Bragg angle, half 2θ; d and λ have matching length units.",nucleation:"u=t/tₘ. Instantaneous (A,B,p)=(1.9542,1.2564,1); progressive (1.2254,2.3367,2).",doubleStep:"Shown for t>τ; K=nFAC√(D/π), with consistent units. For 0<t≤τ, I=−K/√t.",cpeWarburg:"Zw=σ(1−i)/√ω, ω=2πf. Q has units S·s^α; only α=1 is an ideal capacitance."}[id];
 return '<h3>Model equation</h3><div class="tablewrap"><math display="block">'+x+'</math></div><p class="model-scope">'+esc(notes)+'</p>';
}
