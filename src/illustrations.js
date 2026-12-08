// Scientific equation and original SVG library. Native MathML runs offline.
// The numerical engine remains the sole implementation of calculations.
const mx=(tag,body)=>"<"+tag+">"+body+"</"+tag+">", mi=x=>mx("mi",x), mn=x=>mx("mn",x), mo=x=>mx("mo",x), mt=x=>mx("mtext",x), mr=(...x)=>mx("mrow",x.join("")), mf=(a,b)=>mx("mfrac",mr(a)+mr(b)), ms=(a,b)=>mx("msub",mi(a)+mt(b)), mp=(a,b)=>mx("msup",mr(a)+mr(b)), mq=x=>mx("msqrt",mr(x));
// Group absolute-value delimiters independently of adjacent roots or fractions.
// Simple operands use fixed-height bars; fraction operands stretch as a matched pair.
const absMath=(body,stretch=false)=>mr('<mo fence="true" form="prefix" stretchy="'+stretch+'" lspace="0em" rspace="0em">|</mo>',body,'<mo fence="true" form="postfix" stretchy="'+stretch+'" lspace="0em" rspace="0em">|</mo>');
const mathSpecs={
 nernst:mr(mi("E"),mo("="),mp(mi("E"),mo("°")),mo("−"),mf(mi("RT"),mi("nF")),mi("ln"),mi("Q")),
 reference:mr(ms("E","RHE"),mo("="),ms("E","ref"),mo("+"),ms("E","ref/SHE"),mo("+"),mf(mi("RT"),mi("F")),mi("ln"),mn("10"),mo("·"),mi("pH")),
 kinetics:mr(mi("j"),mo("="),ms("j","0"),mo("["),mp(mi("e"),mf(mi("αFη"),mi("RT"))),mo("−"),mp(mi("e"),mf(mr(mo("−"),mo("("),mn("1"),mo("−"),mi("α"),mo(")"),mi("Fη")),mi("RT"))),mo("]")),
 tafel:mr(ms("η","meas"),mo("="),mf(mi("RT"),mi("αF")),mi("ln"),mo("("),mf(ms("j","kin"),ms("j","0")),mo(")"),mo("+"),mi("j"),ms("R","Ω")),
 screening:mr(ms("λ","D"),mo("="),mq(mf(mi("εRT"),mr(mn("2"),mp(mi("F"),mn("2")),mi("I"))))),
 cottrell:mr(absMath(mi("I")),mo("="),mi("n"),mi("F"),mi("A"),mi("C"),mq(mf(mi("D"),mr(mi("π"),mi("t"))))),
 cv:mr(absMath(ms("i","p")),mo("="),mn("0.4463"),mi("n"),mi("F"),mi("A"),mi("C"),mq(mf(mr(mi("n"),mi("F"),mi("D"),mi("v")),mr(mi("R"),mi("T"))))),
 levich:mr(absMath(ms("j","L")),mo("="),mn("0.62"),mi("nF"),mp(mi("D"),mf(mn("2"),mn("3"))),mp(mi("ν"),mr(mo("−"),mf(mn("1"),mn("6")))),mi("C"),mq(mi("ω"))),
 rrde:mr(mi("n"),mo("="),mf(mr(mn("4"),mi("D")),mr(mi("D"),mo("+"),mf(mi("R"),mi("N")))),mo(";"),mt(" peroxide % "),mo("="),mf(mr(mn("200"),mf(mi("R"),mi("N"))),mr(mi("D"),mo("+"),mf(mi("R"),mi("N"))))),
 eis:mr(mi("Z"),mo("="),ms("R","s"),mo("+"),mf(ms("R","ct"),mr(mn("1"),mo("+"),mi("iω"),ms("R","ct"),ms("C","dl")))),
 ir:mr(ms("E","int"),mo("="),ms("E","reported"),mo("−"),mi("I"),ms("R","u"),mo("("),mn("1"),mo("−"),mf(mt("prior"),mn("100")),mo(")")),
 faraday:mr(mi("m"),mo("="),mf(mr(mi("ε"),absMath(mi("I")),mi("tM")),mi("nF"))),
 ecsa:mr(ms("A","ECSA"),mo("="),mf(ms("Q","surface"),ms("q","ref"))),
 che:mr(ms("G","4"),mo("="),mo("−"),mn("4"),mo("×"),mn("1.229"),mo("+"),mn("4"),mi("U"),mt(" eV")),
 "peroxide-flux":mr(mf(mi("D"),mi("FA")),mo("="),mn("4"),ms("r","1"),mo("+"),mn("2"),ms("r","2"),mo("+"),mn("2"),ms("r","3"),mo(";"),ms("J","escape"),mo("="),ms("r","2"),mo("−"),ms("r","3"),mo("−"),ms("r","4")),
 langmuir:mr(mi("θ"),mo("="),mf(mi("Ka"),mr(mn("1"),mo("+"),mi("Ka")))),
 "water-window":mr(ms("E","H₂/H⁺"),mo("="),mo("−"),mf(mi("RT"),mi("F")),mi("ln"),mn("10"),mo("·"),mi("pH"),mo(";"),ms("E","O₂/H₂O"),mo("="),mn("1.229"),mo("+"),ms("E","H₂/H⁺")),
 microdisk:mr(ms("I","lim"),mo("="),mn("4"),mi("nFDCa")),
 "diffusion-profile":mr(mf(mr(mi("C"),mo("("),mi("x"),mo(","),mi("t"),mo(")")),ms("C","bulk")),mo("="),mi("erf"),mo("("),mf(mi("x"),mr(mn("2"),mq(mi("Dt")))),mo(")")),
 "capacitive-cv":mr(mi("j"),mo("="),ms("C","dl"),mi("v")),
 "faradaic-efficiency":mr(mt("FE (%)"),mo("="),mf(mr(mn("100"),mi("nF"),ms("N","product")),mr(absMath(mi("Q"))))),
 "gas-yield":mr(mi("N"),mo("="),mf(mr(absMath(mi("Q")),mi("ε")),mi("nF"))),
 "oer-che":mr(ms("G","4"),mo("="),mn("4"),mo("×"),mn("1.229"),mo("−"),mn("4"),mi("U"),mt(" eV")),
 "her-che":mr(ms("G","H*"),mo("="),mi("ΔG"),mo("+"),mi("U"),mo(";"),ms("G","H₂"),mo("="),mn("2"),mi("U")),
 "battery-rate":mr(mi("t"),mo("="),mf(mi("Q"),mi("I")),mo(";"),mt("C-rate"),mo("="),mf(mi("I"),mi("Q"))),
 "beer-lambert":mr(mi("A"),mo("="),mi("εcl")),
 "atr-depth":mr(ms("d","p"),mo("="),mf(mi("λ"),mr(mn("2"),mi("π"),ms("n","1"),mq(mr(mp(mi("sin"),mn("2")),mi("θ"),mo("−"),mp(mr(mo("("),mf(ms("n","2"),ms("n","1")),mo(")")),mn("2"))))))),
 "ratio-uncertainty":mr(ms("σ","r"),mo("≈"),absMath(mf(mi("a"),mi("b")),true),mq(mr(mp(mr(mo("("),mf(ms("σ","a"),mi("a")),mo(")")),mn("2")),mo("+"),mp(mr(mo("("),mf(ms("σ","b"),mi("b")),mo(")")),mn("2"))))),
 "rc-transient":mr(mf(mi("I(t)"),mi("I(0)")),mo("="),mp(mi("e"),mf(mr(mo("−"),mi("t")),mi("RC"))))
};
const symbolNotes={
 nernst:"E, E° | equilibrium and standard potential | V; R, T | gas constant and temperature | J mol⁻¹ K⁻¹, K; n, F | electron count and Faraday constant | 1, C mol⁻¹; Q | activity quotient | dimensionless",
 reference:"E_RHE, E_ref | potentials on indicated scales | V; E_ref/SHE | reference offset | V; pH | −log₁₀ a(H⁺) | dimensionless; R,T,F | gas constant, temperature and Faraday constant | SI",
 kinetics:"j, j₀ | signed and exchange current density | consistent area/current units; η | interfacial overpotential | V; α | anodic transfer coefficient, complementary 1−α | dimensionless; F,R,T | Faraday constant, gas constant, temperature | SI",
 tafel:"η_meas | measured overpotential | V; j_kin,j₀ | kinetic and exchange current densities | consistent; R_Ω | area-specific resistance | Ω cm²; α,R,T,F | transfer coefficient and constants | SI",
 screening:"λ_D | Debye length | m; ε | absolute permittivity | F/m; I | ionic strength | mol/m³; R,T,F | thermodynamic constants | SI",
 cottrell:"I | current magnitude | A; n,F,A,C | electron count, Faraday constant, area, bulk concentration | 1, C/mol, cm², mol/cm³; D,t | diffusivity and time | cm²/s, s",
 cv:"i_p | reversible peak current | A; n,F,A,C | electron count, Faraday constant, area, concentration | 1, C/mol, cm², mol/cm³; D,v | diffusivity and scan rate | cm²/s, V/s; R,T | gas constant and temperature | SI",
 levich:"j_L | limiting current density | A/cm²; D,ν | diffusivity and kinematic viscosity | cm²/s; C | bulk concentration | mol/cm³; ω | angular velocity (2π rpm/60) | rad/s; n,F | electron count, Faraday constant | 1, C/mol",
 rrde:"D,R | cathodic disk magnitude and anodic ring current | same current unit; N | calibrated collection fraction | dimensionless; n | inferred electron count | dimensionless",
 eis:"Z | complex impedance | Ω; R_s,R_ct | series and charge-transfer resistance | Ω; C_dl | ideal double-layer capacitance | F; ω,i | angular frequency and imaginary unit | rad/s, dimensionless",
 ir:"E_int,E_reported | interfacial and reported potential | V; I | signed current, anodic positive | A; R_u | uncompensated resistance | Ω; prior | prior compensation | %",
 faraday:"m,M | product mass and molar mass | g, g/mol; ε | product current fraction | dimensionless (not percent); I,t | current and time | A, s; n,F | electron count and Faraday constant | 1, C/mol",
 ecsa:"A_ECSA | probe-accessible area | cm²; Q_surface | surface reaction charge | C; q_ref | justified charge density | C/cm²",
 che:"G₄ | relative energy of final ORR state per event | eV; U | potential vs RHE | V",
 "peroxide-flux":"D | disk current magnitude | A; F,A | Faraday constant, area | C/mol, cm²; r₁,r₂,r₃,r₄ | primary 4e, primary 2e, secondary reduction, chemical peroxide loss | mol/(cm² s); J_escape | escaping peroxide flux | mol/(cm² s)",
 langmuir:"θ | occupied site fraction | dimensionless; K | equilibrium constant | dimensionless; a | adsorbate activity | dimensionless",
 "water-window":"E_H₂/H⁺,E_O₂/H₂O | equilibrium reduction potentials vs SHE | V; R,T,F | gas constant, temperature, Faraday constant | SI; pH | −log₁₀ proton activity | dimensionless",
 microdisk:"I_lim | steady limiting current | A; n,F | electron count and Faraday constant | 1, C/mol; D,C,a | diffusivity, concentration, disk radius | cm²/s, mol/cm³, cm",
 "diffusion-profile":"C,C_bulk | local and initial bulk concentration | same units; x | distance from electrode | cm; D,t | diffusivity and time | cm²/s, s; erf | Gaussian error function | dimensionless",
 "capacitive-cv":"j | charging current density | A/cm²; C_dl | areal differential capacitance | F/cm²; v | signed scan rate | V/s",
 "faradaic-efficiency":"FE | apparent product charge fraction | %; n,F | electrons per product and Faraday constant | 1, C/mol; N_product | measured amount | mol; Q | passed charge | C",
 "gas-yield":"N | product amount | mol; Q,ε | passed charge and Faradaic fraction | C, dimensionless; n,F | electrons per product, Faraday constant | 1, C/mol",
 "oer-che":"G₄ | relative final OER energy per O₂ | eV; U | electrode potential vs RHE | V",
 "her-che":"G_H*,G_H₂ | formal HER relative state energies | eV; ΔG | hydrogen adsorption energy relative to half H₂ | eV; U | potential vs RHE | V",
 "battery-rate":"t | ideal discharge duration | h; Q | accessible capacity | Ah; I | current magnitude | A",
 "beer-lambert":"A | absorbance | dimensionless; ε | molar absorptivity | L mol⁻¹ cm⁻¹; c,l | concentration and path length | mol/L, cm",
 "atr-depth":"d_p,λ | amplitude 1/e penetration depth and vacuum wavelength | µm; n₁,n₂ | prism and sample refractive index | dimensionless; θ | internal incidence angle | degrees in UI, radians in sin",
 "ratio-uncertainty":"a,b | positive measured quantities | specified; σ_a,σ_b | standard uncertainties | units of a,b; σ_r | ratio standard uncertainty | units of a/b",
 "rc-transient":"I(t),I(0) | current at time t and initial current | A; R,C | series resistance and capacitance | Ω, F; t | elapsed time | s"
};
function typeset(m){return '<div class="math-scroll"><math display="block" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="'+esc(m.eq)+'">'+(mathSpecs[m.id]||mt(esc(m.eq)))+'</math></div>';}
function symbolTable(id){const notes=symbolNotes[id];if(!notes)return "";return '<div class="tablewrap symbol-table"><table><thead><tr><th>Symbol</th><th>Meaning</th><th>Unit / convention</th></tr></thead><tbody>'+notes.split("; ").map(s=>'<tr>'+s.split(" | ").map(x=>'<td>'+esc(x)+'</td>').join("")+'</tr>').join("")+'</tbody></table></div>';}
function chemEq(s){return '<div class="chemical-equation" role="math" aria-label="'+esc(s)+'">'+esc(s)+'</div>';}
const atomColors={O:"#d34b4b",H:"#659fe9",M:"#a0adbf"};
function atom(x,y,e,r=14){return '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+atomColors[e]+'" stroke="#314155" stroke-width="1"/>';}
function bond(x1,y1,x2,y2){return '<path d="M'+x1+' '+y1+'L'+x2+' '+y2+'" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>';}
function svgFigure(title,body,caption,view="0 0 640 260"){return '<figure class="science-figure"><div class="fig-title">'+esc(title)+'</div><svg xmlns="http://www.w3.org/2000/svg" viewBox="'+view+'" role="img" aria-label="'+esc(title+'. '+caption)+'"><g class="diagram-ink">'+body+'</g></svg><figcaption>'+esc(caption)+'</figcaption></figure>';}
const dlabel=(x,y,s,size=15)=>'<text x="'+x+'" y="'+y+'" font-size="'+size+'" text-anchor="middle" fill="currentColor">'+esc(s)+'</text>';
function darr(x1,y1,x2,y2,c="var(--green)"){let a=Math.atan2(y2-y1,x2-x1);return '<path d="M'+x1+' '+y1+'L'+x2+' '+y2+'M'+(x2-9*Math.cos(a-.48))+' '+(y2-9*Math.sin(a-.48))+'L'+x2+' '+y2+'L'+(x2-9*Math.cos(a+.48))+' '+(y2-9*Math.sin(a+.48))+'" fill="none" stroke="'+c+'" stroke-width="2.5"/>';}
function adsState(s){
 let b='<rect x="14" y="82" width="100" height="22" rx="4" fill="'+atomColors.M+'" stroke="#64748b"/>';
 if(s==="H*")b+=bond(64,82,64,59)+atom(64,58,"H",11);
 if(["O*","OH*","OOH*","O₂*"].includes(s)){
  b+=bond(64,82,64,60)+atom(64,58,"O",14);
  if(s==="OH*")b+=bond(64,58,86,35)+atom(86,35,"H",10);
  if(s==="O₂*"||s==="OOH*")b+=bond(64,58,64,29)+atom(64,29,"O",14);
  if(s==="OOH*")b+=bond(64,29,89,13)+atom(89,13,"H",9);
 }
 if(s==="2H*")b+=bond(37,82,37,58)+bond(89,82,89,58)+atom(37,57,"H",10)+atom(89,57,"H",10);
 if(s==="O₂ + *")b+=bond(47,30,78,30)+atom(47,30,"O",14)+atom(78,30,"O",14);
 if(s.startsWith("H₂ +"))b+=bond(52,30,76,30)+atom(52,30,"H",10)+atom(76,30,"H",10);
 return '<svg viewBox="0 0 128 112" aria-hidden="true">'+b+'</svg>';
}
function stateSeries(states,labels,caption){return '<figure class="science-figure mechanism-figure"><div class="fig-title">Idealized surface-intermediate sequence</div><div class="mechanism-grid" style="--state-count:'+states.length+'">'+states.map((s,i)=>'<div class="mechanism-state">'+adsState(s)+'<strong>'+esc(s)+'</strong><span>'+esc(labels[i]||"")+'</span></div>').join("")+'</div><div class="atom-legend"><span><i style="background:'+atomColors.O+'"></i> Oxygen</span><span><i style="background:'+atomColors.H+'"></i> Hydrogen</span><span><i style="background:'+atomColors.M+'"></i> Catalyst</span></div><figcaption>'+esc(caption)+'</figcaption></figure>';}
function adsorptionGeometry(){
 let s="";for(let i=0;i<3;i++){let x=45+i*202;for(let j=0;j<2;j++)for(let k=0;k<4;k++)s+=atom(x+k*44,113+j*44,"M",22);
 if(i===0)s+=bond(x+44,91,x+44,62)+bond(x+44,62,x+79,28)+atom(x+44,62,"O",18)+atom(x+79,28,"O",18);
 if(i===1)s+=bond(x+44,91,x+44,61)+bond(x+88,91,x+88,61)+bond(x+44,61,x+88,61)+atom(x+44,61,"O",18)+atom(x+88,61,"O",18);
 if(i===2)s+=bond(x,91,x,61)+bond(x+132,91,x+132,61)+atom(x,61,"O",18)+atom(x+132,61,"O",18);
 s+=dlabel(x+66,199,["End-on (Pauling)","Side-on / bridge","Dissociative"][i],17)+dlabel(x+66,222,["Intact O–O","Both O contact surface","Cleaved O–O"][i],13);}
 return svgFigure("Oxygen adsorption configurations",s,"Idealized two-dimensional geometries; bond activation and selectivity depend on material and interface. Red: O; grey: catalyst atoms.","0 0 640 240");
}
function reactionFigure(id){
 if(id==="orr-chemistry")return adsorptionGeometry()+stateSeries(["O₂*","OOH*","O*","OH*","*"],["adsorbed O₂","peroxide branch point","H₂O released (acid)","hydroxyl","H₂O released (acid)"],"Formal associative ORR sequence. OOH* may instead release peroxide; acid and alkaline balances follow.").replace("<div class=\"atom-legend\">",'<div class="peroxide-branch"><strong>OOH* ↘ H₂O₂ + * (acid)</strong><span>Competing 2e⁻ branch; HO₂⁻ is the formal alkaline product. Peroxide may escape, reduce further or decompose.</span></div><div class="atom-legend">');
 if(id==="oer")return stateSeries(["*","OH*","O*","OOH*","O₂ + *"],["free site","water activation","deprotonation","O–O formation","oxygen release"],"Conventional adsorbate evolution model. Adjacent O* coupling, lattice oxygen participation and reconstruction are possible alternatives.");
 if(id==="her")return stateSeries(["*","H*","H₂ + *"],["free site","Volmer","Heyrovsky"],"Volmer–Heyrovsky route: two formal electron transfers.")+stateSeries(["2H*","H₂ + 2*"],["two adjacent H*","Tafel recombination"],"Alternative Tafel step combines two H* species and regenerates two sites.");
 if(id==="hor")return stateSeries(["H₂ + 2*","2H*","2*"],["molecular H₂","dissociative activation","site regeneration by oxidation"],"Formal Tafel–Volmer route; each of two H* species undergoes oxidation. Alternative Heyrovsky activation is possible.");
 const nets={hpor:["H₂O₂ / HO₂⁻",[["Reduction","H₂O / OH⁻"],["Oxidation","O₂"],["Chemical loss","H₂O + O₂"]]],co2rr:["CO₂",[["C₁ branch","CO / formate"],["Further reduction","CH₄ / oxygenates"],["C–C coupling","C₂+ products"]]],no3rr:["NO₃⁻",[["Partial reduction","NO₂⁻"],["Further reduction","NH₄⁺ / NH₃"],["Other products","N₂ / intermediates"]]],nrr:["Nitrogen reduction experiment",[["Target","NH₃ / NH₄⁺"],["Competing current","H₂ evolution"],["False positive","NH₃ contamination"]]],"alcohol-oxidation":["Alcohol",[["Partial oxidation","Aldehyde / ketone"],["Oxygenation","Carboxylic acid / carboxylate"],["Complete oxidation","CO₂ / carbonate"]]]};
 if(!nets[id])return "";const [from,branches]=nets[id];
 return '<figure class="science-figure"><div class="fig-title">Product and interpretation network</div><div class="network-root">'+esc(from)+'</div><div class="network-branches">'+branches.map(([a,b])=>'<div><span aria-hidden="true">↓</span><strong>'+esc(b)+'</strong><small>'+esc(a)+'</small></div>').join("")+'</div><figcaption>Conceptual map of products, competing processes or artifacts; arrows are not claims of elementary reaction steps. See balanced reactions and controls.</figcaption></figure>';
}
function reactionSection(id){
 const d=reactionDetails[id];if(!d)return "";
 return '<h2 id="stoichiometry">Balanced reactions</h2>'+d.equations.map(([label,eq])=>'<div class="reaction-line"><small>'+esc(label)+'</small>'+chemEq(eq)+'</div>').join("")+
 '<h2 id="mechanism">Reaction mechanism and pathways</h2>'+reactionFigure(id)+
 (d.steps?'<section class="step-section"><p>Notation: * is a free site; a species with * is adsorbed. These are formal model steps, not universal experimentally established mechanisms.</p><div class="step-tabs" role="group" aria-label="Electrolyte representation"><button type="button" data-medium="both" aria-pressed="true">Both media</button><button type="button" data-medium="acid" aria-pressed="false">Acid</button><button type="button" data-medium="alkaline" aria-pressed="false">Alkaline</button></div><div class="mechanism-steps" data-medium="both">'+d.steps.map(([name,acid,alk],i)=>'<details class="step-card" open><summary><span class="step-num">'+(i+1)+'</span>'+esc(name)+'</summary><div class="acid-step"><small>ACID</small>'+chemEq(acid)+'</div><div class="alk-step"><small>ALKALINE</small>'+chemEq(alk)+'</div></details>').join("")+'</div></section>':"")+
 d.sections.map(([head,body],i)=>'<section><h2 id="reaction-'+i+'">'+esc(head)+'</h2><p>'+esc(body)+'</p></section>').join("");
}
function generalFigure(id){
 let s="";
 if(id==="adsorption"){
  for(let i=0;i<7;i++){s+=atom(90+i*74,160,"M",24);if([0,2,3,6].includes(i))s+=bond(90+i*74,136,90+i*74,93)+atom(90+i*74,91,"O",16);}s+=dlabel(320,218,"Occupied fraction θ = 4/7 in this illustrative configuration",16);
  return svgFigure("Site occupancy",s,"Independent-site picture. Different adsorbate identities, site types and lateral interactions require other models.");
 }
 if(["interface","double-layer-charging"].includes(id)){
  s+='<rect x="54" y="42" width="98" height="170" rx="6" fill="#9eacbd" stroke="#64748b"/>';for(let i=0;i<5;i++){let y=61+i*32;s+=dlabel(130,y+4,"−",21)+'<circle cx="185" cy="'+y+'" r="13" fill="#477fb1"/>'+dlabel(185,y+5,"+",17);if(i%2===0)s+='<circle cx="'+(251+i*20)+'" cy="'+y+'" r="13" fill="#477fb1"/>'+dlabel(251+i*20,y+5,"+",17);}
  for(const [x,y,sign] of [[292,59,"−"],[387,98,"+"],[352,160,"−"],[453,47,"+"],[473,180,"−"],[548,100,"+"],[568,183,"−"]])s+='<circle cx="'+x+'" cy="'+y+'" r="12" fill="'+(sign==="+"?"#477fb1":"#d07759")+'"/>'+dlabel(x,y+5,sign,17);
  s+='<path d="M215 24V225M380 24V225" stroke="currentColor" stroke-dasharray="5 5" opacity=".45"/>'+dlabel(100,246,"Electrode")+dlabel(195,17,"Compact",14)+dlabel(294,17,"Diffuse layer",14)+dlabel(505,246,"Bulk electrolyte");
  return svgFigure("Compact and diffuse interfacial charge",s,"Schematic negative electrode with counterion enrichment. Ion positions are illustrative; specific adsorption and solvation are omitted.");
 }
 if(["cell","potentiostat","cell-geometry","ohmic"].includes(id)){
  s+='<rect x="218" y="16" width="204" height="42" rx="7" fill="var(--pale)" stroke="currentColor"/>'+dlabel(320,42,"Potentiostat",17)+'<path d="M64 106V225H576V106" fill="var(--pale)" stroke="currentColor" stroke-width="2"/><path d="M64 135H576" stroke="var(--green)" stroke-width="2"/>';
  for(const [x,xx,l,c] of [[150,255,"WE","#278568"],[320,320,"RE","#d08f48"],[490,385,"CE","#788da7"]])s+='<path d="M'+xx+' 58V82H'+x+'V124" stroke="currentColor" fill="none" stroke-width="2"/><rect x="'+(x-10)+'" y="114" width="20" height="'+(l==="RE"?43:88)+'" rx="3" fill="'+c+'"/>'+dlabel(x,103,l,17);
  s+='<path d="M440 137V224M540 137V224" stroke="currentColor" stroke-dasharray="5 4"/>'+dlabel(490,246,"Optional separation",13)+dlabel(240,191,"Electrolyte",15)+darr(310,157,179,174)+dlabel(245,148,"Reference sensing",12);
  return svgFigure("Three-electrode configuration",s,"WE and CE carry cell current; RE senses potential with negligible current. Counter separation and reference-tip geometry are experiment-specific.");
 }
 if(id==="microelectrodes"){
  s+='<rect x="35" y="170" width="570" height="24" rx="4" fill="#9eacbd"/><rect x="269" y="170" width="102" height="24" fill="#278568"/>';for(const [x,y] of [[80,45],[180,40],[320,25],[460,40],[560,45]])s+=darr(x,y,320+(x-320)*.16,163);
  s+=dlabel(320,225,"Inlaid disk of radius a")+dlabel(100,211,"Insulator",13)+dlabel(320,14,"Radial diffusion field",15);
  return svgFigure("Steady radial transport to a microdisk",s,"Conceptual flux directions, not calculated streamlines. Edge transport permits finite steady diffusion current.");
 }
 if(id==="rotation"){
  s+='<rect x="300" y="12" width="40" height="67" fill="#9eacbd" stroke="#64748b"/><path d="M198 84v30q122 50 244 0V84" fill="#8396ab" stroke="#64748b"/><ellipse cx="320" cy="84" rx="122" ry="25" fill="#b9c5d0" stroke="#64748b"/><ellipse cx="320" cy="84" rx="67" ry="13" fill="#278568"/>'+dlabel(460,41,"Rotation ω")+darr(284,40,354,39)+darr(320,240,320,143)+darr(320,151,115,151)+darr(320,151,525,151)+dlabel(320,255,"Bulk reactant transport",14);
  return svgFigure("Rotating disk flow geometry",s,"Idealized axial flow toward the disk and radial outward flow. Actual velocity and concentration fields require the hydrodynamic solution.");
 }
 if(id==="migration"){
  s+='<rect x="32" y="30" width="35" height="190" rx="4" fill="#9eacbd"/>'+dlabel(49,245,"WE",14)+dlabel(332,45,"Diffusion: gradient")+darr(570,65,84,65)+dlabel(332,118,"Migration: depends on charge")+darr(84,139,570,139,"#d18b4e")+dlabel(332,189,"Convection: fluid motion")+darr(570,210,84,210,"#659fe9");
  return svgFigure("Three transport contributions",s,"Illustrative directions only; diffusion follows gradients, migration depends on charge and field, and convection follows fluid velocity.");
 }
 if(["diffusion","chronoamperometry"].includes(id)){
  s+='<path d="M70 20V209H605" stroke="currentColor" stroke-width="1.5" fill="none"/><path d="M70 41H605" stroke="currentColor" stroke-dasharray="5 4" opacity=".5"/>'+dlabel(35,45,"1",14)+dlabel(35,208,"0",14)+dlabel(338,249,"Distance from planar electrode")+dlabel(100,15,"C/Cbulk",13);
  for(const [D,col] of [[35,"var(--green)"],[90,"#d18b4e"],[160,"#659fe9"]]){let pts=[];for(let x=0;x<=520;x+=8)pts.push((70+x)+","+(209-168*erfApprox(x/(2*D))));s+='<polyline points="'+pts.join(" ")+'" fill="none" stroke="'+col+'" stroke-width="3"/>';}
  s+=dlabel(470,85,"Increasing elapsed time",15)+darr(475,95,540,95);
  return svgFigure("Planar diffusion concentration profiles",s,"Analytical error-function shape for a perfectly absorbing surface. Colors indicate increasing diffusion length, not measured data.");
 }
 if(id==="impedance"){
  s+='<g stroke="currentColor" stroke-width="3" fill="none"><path d="M35 126H78l10-17 16 34 16-34 16 34 16-34 12 17H230V68H270l10-17 16 34 16-34 16 34 16-34 12 17H456V126H600"/><path d="M230 126V184H332M348 184H456V126M332 160V208M348 160V208"/></g><circle cx="230" cy="126" r="4" fill="currentColor"/><circle cx="456" cy="126" r="4" fill="currentColor"/>'+dlabel(120,98,"Rₛ",18)+dlabel(315,38,"R꜀ₜ",18)+dlabel(340,236,"Cᴅₗ",18)+dlabel(343,111,"Parallel branches",13);
  return svgFigure("Ideal Randles-type circuit without diffusion",s,"Series resistance followed by charge-transfer resistance in parallel with ideal double-layer capacitance. A circuit fit is not unique mechanistic evidence.");
 }
 if(["exchange","tafel-method","rate-control","pcet"].includes(id)){
  s+='<path d="M64 25V212H606" stroke="currentColor" fill="none"/><path d="M80 162C145 162 188 42 310 42S474 187 590 187" stroke="#d18b4e" stroke-width="3" fill="none"/><path d="M80 162C165 162 235 95 310 95S480 187 590 187" stroke="var(--green)" stroke-width="3" fill="none"/>'+dlabel(325,249,"Reaction coordinate")+dlabel(103,18,"Free energy",14)+dlabel(107,151,"Reactants",13)+dlabel(553,177,"Products",13)+dlabel(310,28,"Transition region",14)+darr(325,151,325,52);
  return svgFigure("Activation barrier and reaction energy",s,"Conceptual energy curves with identical end states and different barriers. Potential, coverage and solvent can change barriers; a CHE step diagram is not this kinetic diagram.");
 }
 if(id==="cv-method"){
  s+='<path d="M55 30V210H305M350 30V210H610" stroke="currentColor" fill="none"/><path d="M60 187L180 50L300 187" stroke="var(--green)" stroke-width="3" fill="none"/><path d="M355 135C390 133 420 150 453 181S525 140 603 124M603 124C567 124 532 100 496 65S423 100 355 135" stroke="#d18b4e" stroke-width="3" fill="none"/><path d="M350 126H610" stroke="currentColor" stroke-dasharray="4 4" opacity=".4"/>'+dlabel(180,240,"Time")+dlabel(480,240,"Potential")+dlabel(90,20,"E(t)",15)+dlabel(395,20,"I(E)",15);
  return svgFigure("Potential control and measured response",s,"Illustrative triangular waveform and voltammogram; curves are conceptual, not experimental or a fitted numerical solution.");
 }
 if(["area","nanoparticles","surface-state","nucleation","deposition"].includes(id)){
  s+='<rect x="35" y="191" width="570" height="31" rx="5" fill="#8291a3"/>';for(let i=0;i<4;i++)s+=atom(100+i*70,160,"M",30);for(const [x,y,r] of [[398,160,29],[455,156,34],[508,143,45],[451,100,23]])s+=atom(x,y,"M",r);
  s+=dlabel(205,55,"Dispersed particles",17)+dlabel(470,55,"Aggregated / blocked",17)+darr(180,67,180,123)+darr(470,67,470,91)+dlabel(320,249,"Conductive support",15);
  return svgFigure("Accessible area versus geometric footprint",s,"Equal loading need not imply equal accessible area or site distribution. Particle contacts, aggregation and probe accessibility matter.");
 }
 if(["infrared","spectroscopy"].includes(id)){
  s+='<path d="M60 30H580L490 150H150Z" fill="#b3c2d4" stroke="#64748b"/><rect x="150" y="150" width="340" height="12" fill="#cda95a"/><rect x="150" y="162" width="340" height="61" fill="var(--pale)" stroke="currentColor"/><path d="M85 62L220 150L320 56L420 150L555 62" fill="none" stroke="#d67c42" stroke-width="4"/>';
  for(let i=0;i<5;i++)s+='<path d="M'+(207+i*6)+' 164q13 35 26 0M'+(407+i*6)+' 164q13 35 26 0" fill="none" stroke="#659fe9" opacity="'+(1-i*.15)+'"/>';
  s+=dlabel(320,20,"ATR prism")+dlabel(320,143,"Conductive metal film",14)+dlabel(320,210,"Electrolyte / interface",14)+dlabel(70,87,"IR in",13)+dlabel(567,87,"IR out",13);
  return svgFigure("ATR spectroelectrochemical optical geometry",s,"Conceptual internal reflection and evanescent field near a metal/electrolyte interface. Actual enhancement and penetration require a multilayer optical treatment.");
 }
 if(id==="xps"){
  s+='<rect x="72" y="172" width="496" height="45" rx="5" fill="#9eacbd"/>'+darr(88,31,270,167,"#d18b4e")+darr(270,167,490,40,"#659fe9")+dlabel(102,22,"Incident hν")+dlabel(495,28,"Photoelectron")+dlabel(320,198,"Solid sample")+dlabel(320,246,"Binding energy from kinetic energy and reference");
  return svgFigure("Photoemission energy measurement",s,"Incident photons eject electrons. Only some photoelectrons escape without energy loss; surface sensitivity depends on attenuation and geometry.");
 }
 if(id==="xas"||id==="uvvis"){
  s+='<rect x="245" y="40" width="150" height="170" rx="8" fill="var(--pale)" stroke="currentColor"/>'+darr(40,125,235,125,"#d18b4e")+darr(400,125,600,125,"#d18b4e")+dlabel(140,106,"I₀")+dlabel(500,106,"I")+dlabel(320,232,"Optical path l");
  if(id==="xas")s+=darr(320,90,425,32,"#659fe9")+dlabel(485,25,"Fluorescence");
  return svgFigure(id==="xas"?"X-ray absorption detection":"Transmission absorption geometry",s,id==="xas"?"Transmission measures attenuation; fluorescence detection is an alternative with self-absorption and geometry constraints.":"Homogeneous optical path. Absorbance is −log₁₀(I/I₀); scattering and reflections can break simple scaling.");
 }
 if(id==="microscopy"){
  s+='<path d="M230 30H410L344 145L320 180L296 145Z" fill="#9eacbd" stroke="#64748b"/><path d="M40 222H170Q200 165 230 222H350Q395 170 440 222H605" fill="none" stroke="currentColor" stroke-width="4"/>'+dlabel(320,14,"Probe")+darr(110,130,220,130)+dlabel(165,117,"Scan")+dlabel(320,250,"Surface topography");
  return svgFigure("Scanning probe and surface topography",s,"Conceptual AFM-style tip geometry. Tip convolution, feedback and sampling can alter contrast; height is not chemical identity.");
 }
 if(["mixed-potential","passivation"].includes(id)){
  s+='<path d="M66 23V216H600" fill="none" stroke="currentColor"/><path d="M77 208L550 42" stroke="#d18b4e" fill="none" stroke-width="3"/><path d="M77 38L550 205" stroke="#659fe9" fill="none" stroke-width="3"/><circle cx="318" cy="123" r="5" fill="var(--green)"/>'+dlabel(350,112,"Mixed potential",14)+dlabel(505,35,"Anodic branch",13)+dlabel(485,193,"Cathodic branch",13)+dlabel(320,249,"log |partial current|")+dlabel(100,16,"Potential",13);
  return svgFigure("Conceptual Evans diagram",s,"Opposing partial currents have equal magnitudes at their intersection; zero net current does not imply zero corrosion. Lines are illustrative, not a fit.");
 }
 if(["battery","devices","capacity","supercapacitors"].includes(id)){
  s+='<rect x="64" y="80" width="512" height="143" rx="8" fill="var(--pale)" stroke="currentColor"/><rect x="94" y="97" width="50" height="110" rx="4" fill="#788da7"/><rect x="496" y="97" width="50" height="110" rx="4" fill="#278568"/><path d="M320 83V222" stroke="#d18b4e" stroke-width="5" stroke-dasharray="7 4"/><path d="M119 97V35H275M365 35H521V97" stroke="currentColor" fill="none" stroke-width="2"/><rect x="275" y="20" width="90" height="30" rx="4" fill="var(--surface)" stroke="currentColor"/>'+dlabel(320,40,"Circuit",14)+darr(190,35,263,35)+darr(184,155,456,155)+dlabel(320,144,"Ionic transport",14)+dlabel(119,242,"Electrode 1",14)+dlabel(521,242,"Electrode 2",14)+dlabel(320,239,"Separator",14);
  return svgFigure("Coupled electrode device",s,"Generic two-electrode device with ionic and electronic paths. Arrow directions are illustrative; actual charge carrier and polarity depend on chemistry and operation.");
 }
 if(["calibration","sensors","validation","uncertainty"].includes(id)){
  s+='<path d="M62 20V212H604" stroke="currentColor" fill="none"/><path d="M70 194L590 30" stroke="var(--green)" stroke-width="2.5" fill="none"/>';for(let i=0;i<6;i++){let x=96+i*90,y=194-(x-70)*164/520+(i%2?7:-5);s+='<path d="M'+x+' '+(y-12)+'V'+(y+12)+'M'+(x-5)+' '+(y-12)+'H'+(x+5)+'M'+(x-5)+' '+(y+12)+'H'+(x+5)+'" stroke="#d18b4e" fill="none"/><circle cx="'+x+'" cy="'+y+'" r="4" fill="#d18b4e"/>';}s+=dlabel(320,245,"Known input / concentration")+dlabel(126,15,"Response",14);
  return svgFigure("Calibration and measurement uncertainty",s,"Synthetic points with illustrative uncertainty bars and a reference line. Residuals, blanks, matrix effects and independent standards are necessary.");
 }
 if(id==="data-processing")return '<figure class="science-figure"><div class="fig-title">Traceable analysis workflow</div><div class="network-branches">'+["Raw signals","Calibrate & correct","Normalize","Fit & report"].map(x=>'<div><strong>'+esc(x)+'</strong></div>').join("")+'</div><figcaption>Preserve raw data and every transformation, including units, correction assumptions and fit ranges.</figcaption></figure>';
 if(id==="water-stability"){
  s+='<path d="M70 18V220H605" stroke="currentColor" fill="none"/><path d="M70 40L590 111L590 216L70 145Z" fill="var(--pale)"/><path d="M70 40L590 111M70 145L590 216" stroke="var(--green)" stroke-width="3" fill="none"/>'+dlabel(150,41,"O₂ / H₂O",14)+dlabel(155,146,"H⁺ / H₂",14)+dlabel(320,114,"Equilibrium water window",15)+dlabel(70,235,"0",13)+dlabel(590,235,"14",13)+dlabel(330,252,"pH")+dlabel(115,15,"E vs SHE",13);
  return svgFigure("Ideal water-equilibrium boundaries",s,"Both lines shift −59.16 mV/pH at 298.15 K and remain 1.229 V apart under standard gas and water conventions. Not a material Pourbaix diagram.");
 }
 return "";
}

Object.assign(mathSpecs,{
gcs:mr(mf(mn("1"),mi("C")),mo("="),mf(mn("1"),ms("C","H")),mo("+"),mf(mn("1"),ms("C","D")),mo(";"),ms("C","D"),mo("="),mf(mi("ε"),ms("λ","D")),mi("cosh"),mo("("),mf(mi("Fψ"),mi("2RT")),mo(")")),
kl:mr(mf(mn("1"),absMath(mi("j"))),mo("="),mf(mn("1"),ms("j","k")),mo("+"),mf(mn("1"),ms("j","L"))),
cpe:mr(mi("Z"),mo("="),ms("R","s"),mo("+"),mf(mn("1"),mr(mf(mn("1"),ms("R","ct")),mo("+"),mi("Q"),mp(mr(mo("("),mi("iω"),mo(")")),mi("α"))))),
warburg:mr(mi("Z"),mo("="),ms("R","s"),mo("+"),mf(mr(mi("σ"),mo("("),mn("1"),mo("−"),mi("i"),mo(")")),mq(mi("ω")))),
bragg:mr(mi("nλ"),mo("="),mn("2"),mi("d"),mi("sin"),mi("θ")),
eqcm:mr(mf(mi("Δm"),mi("A")),mo("="),mo("−"),ms("C","f"),mf(ms("Δf","n"),mi("n"))),
"xps-energy":mr(ms("E","B"),mo("="),mi("hν"),mo("−"),ms("E","K"),mo("−"),ms("Φ","spec"))
});
Object.assign(symbolNotes,{
gcs:"C, CH, CD | Total, compact, diffuse capacitance per area | µF/cm²; ε, λD | Permittivity and Debye length | F/m, m; ψ | Diffuse-layer potential | V; F, R, T | Faraday, gas constant, temperature | C/mol, J/(mol K), K",
kl:"j, jk, jL | Observed, kinetic and limiting current magnitudes | mA/cm²",
cpe:"Rs, Rct | Series and parallel resistance | Ω; Q | CPE coefficient | S s^α; α | Empirical exponent | dimensionless; ω | Angular frequency | rad/s",
warburg:"Rs | Series resistance | Ω; σ | Warburg coefficient | Ω s⁻½; ω | Angular frequency | rad/s",
bragg:"n | Diffraction order | integer; λ, d | Wavelength and plane spacing | Å; θ | Half of scattering angle | degrees in input",
eqcm:"Δm/A | Areal mass change | ng/cm²; Cf | Calibrated sensitivity | ng/cm²/Hz; Δfn | Frequency shift at overtone n | Hz; n | Overtone order | integer",
"xps-energy":"EB, EK | Binding and kinetic energy | eV; hν | Photon energy | eV; Φspec | Spectrometer work function in matching convention | eV"
});

const generalFigureOriginal=generalFigure;
generalFigure=function(id){
 if(id==="gcs-interface")return generalFigureOriginal("interface");
 if(id==="kl-method")return generalFigureOriginal("rotation");
 if(id==="cpe-method"){
  const s='<g stroke="currentColor" stroke-width="3" fill="none"><path d="M25 126H78l10-17 16 34 16-34 16 34 16-34 12 17H230V68H270l10-17 16 34 16-34 16 34 16-34 12 17H456V126H600"/><path d="M230 126V184H285M400 184H456V126"/><rect x="285" y="160" width="115" height="48" rx="5"/></g><circle cx="230" cy="126" r="4" fill="currentColor"/><circle cx="456" cy="126" r="4" fill="currentColor"/>'+dlabel(120,98,"Rₛ",18)+dlabel(315,38,"R꜀ₜ",18)+dlabel(342,190,"Q, α",17);
  return svgFigure("Resistance in parallel with a constant-phase element",s,"Circuit used in the CPE model: series Rₛ followed by a parallel R꜀ₜ and CPE (Q, α). At α=1 the element is an ideal capacitor; Q otherwise is not capacitance.");
 }
 if(id==="warburg-method"){
  const s='<g stroke="currentColor" stroke-width="3" fill="none"><path d="M35 126H78l10-17 16 34 16-34 16 34 16-34 12 17H255M440 126H605"/><rect x="255" y="96" width="185" height="60" rx="6"/></g>'+dlabel(130,92,"Rₛ",18)+dlabel(347,132,"Zᴡ",20)+dlabel(347,180,"Diffusion impedance",15);
  return svgFigure("Series resistance and diffusion impedance",s,"The semi-infinite Warburg model contains Rₛ and Zᴡ in series. Finite diffusion models use different boundary conditions; this circuit omits charge transfer and double-layer capacitance.");
 }
 if(id==="xrd"){const s='<g stroke="currentColor" opacity=".55" stroke-width="2"><path d="M75 132H565M75 190H565M75 248H565"/></g><g stroke="var(--green)" stroke-width="3" fill="none"><path d="M110 32L320 132L530 32M110 90L320 190L530 90"/></g>'+dlabel(190,122,"θ",18)+dlabel(440,122,"θ",18)+dlabel(590,164,"d",16)+dlabel(320,270,"Parallel lattice planes",14)+dlabel(120,20,"Incident",14)+dlabel(525,20,"Diffracted",14);return svgFigure("Bragg diffraction geometry",s,"Ideal reflection geometry; θ is measured from the lattice plane, and the scattering angle is 2θ. Constructive interference occurs when the path difference is an integer wavelength.","0 0 640 290");}
 if(id==="eqcm-method"){const s='<rect x="95" y="106" width="450" height="96" rx="8" fill="var(--pale)" stroke="currentColor"/><path d="M95 106H545M95 202H545" stroke="var(--green)" stroke-width="10"/><path d="M95 92H545" stroke="#d18b4e" stroke-width="18"/>'+dlabel(320,153,"Quartz resonator",19)+dlabel(320,69,"Rigid coupled film",17)+dlabel(320,229,"Electrodes",14)+darr(205,170,435,170)+darr(435,185,205,185);return svgFigure("Quartz shear-mode mass sensing",s,"Conceptual rigid-film loading on a thickness-shear resonator. Liquid and viscoelastic changes may violate the Sauerbrey approximation.");}
 return generalFigureOriginal(id);
};

// Scientific notation for the new model catalog. Explicit fraction markers
// produce native MathML fractions; other notation remains readable Unicode.
const xmlV03=s=>String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
for(const [id,title,question,equation,scope,fields,label,unit] of targetModelSpecs){
 const pieces=equation.split(/(\{\{[^}]+\}\})/g).filter(Boolean);
 mathSpecs[id]=mr(...pieces.map(piece=>{
   const match=piece.match(/^\{\{([^|]+)\|([^}]+)\}\}$/);
   return match?mf(mt(xmlV03(match[1].trim())),mt(xmlV03(match[2].trim()))):mt(xmlV03(piece));
 }));
 symbolNotes[id]=null;
}
const oldSymbolTableV03=symbolTable;
symbolTable=function(id){
 const spec=targetModelSpecs.find(r=>r[0]===id);
 if(!spec)return oldSymbolTableV03(id);
 const [, , , , ,fields,label,unit]=spec;
 const rows=fields.map(([key,name])=>{
   const m=name.match(/^(.*?) \(([^()]*)\)$/);
   return [key,m?m[1]:name,m?m[2]:"dimensionless or as indicated"];
 }).concat([["Output",label,unit]]);
 return '<div class="tablewrap symbol-table"><table><thead><tr><th>Input / output</th><th>Quantity</th><th>Unit / convention</th></tr></thead><tbody>'+rows.map(r=>'<tr>'+r.map(x=>'<td>'+esc(x)+'</td>').join("")+'</tr>').join("")+'</tbody></table></div>';
};

const oldReactionFigureV03=reactionFigure;
reactionFigure=function(id){
 const m=reactionModulesV03.find(r=>r.id===id);
 if(!m)return oldReactionFigureV03(id);
 const [root,...nodes]=m.network;
 return '<figure class="science-figure v03-network"><div class="fig-title">Reaction and interpretation network</div><div class="network-root"><strong>'+esc(root[0])+'</strong><span>'+esc(root[1])+'</span></div><div class="network-branches">'+nodes.map(([a,b])=>'<div><span aria-hidden="true">↓</span><strong>'+esc(a)+'</strong><small>'+esc(b)+'</small></div>').join("")+'</div><figcaption>Original conceptual product/adsorbate network. Arrows group possible branches and observations, not universally established elementary steps. See balanced reactions and controls.</figcaption></figure>';
};


// Model-linked physical illustrations v1. These are views of canonical model state,
// never additional calculation engines, experimental measurements or fit results.
// Deliberately keep lesson-specific, explanatory derivations here, and call
// science.js for transport, charge inventory and waveform calculations.
const foundationVisuals={
 "electron-balance":{model:"faraday",title:"Where the passed charge goes",kind:"partition"},
 cell:{model:"ir",title:"Current path and potential sensing",kind:"cell"},
 "electrochemical-potential":{model:"nernst",title:"Chemical and electrical energy balance",kind:"signed"},
 potential:{model:"nernst",title:"Activity quotient and equilibrium displacement",kind:"quotient"},
 "reference-scale":{model:"reference",title:"One electrode state, three potential coordinates",kind:"reference"},
 interface:{model:"screening",title:"Diffuse-layer screening length",kind:"profile"},
 ohmic:{model:"ir",title:"Signed full, prior and residual ohmic terms",kind:"signed"},
 exchange:{model:"kinetics",title:"Opposing partial currents and their net",kind:"signed"},
 diffusion:{model:"cottrell",title:"Concentration profiles at two elapsed times",kind:"profile"},
 "cv-method":{model:"cv",title:"Follow the potential waveform and current together",kind:"cv"}
};
function fvNum(x,digits=4){
 if(!Number.isFinite(x))throw Error("Nonfinite illustration value.");
 if(x===0)return "0";
 const y=Number(x.toPrecision(digits)),a=Math.abs(y);
 return a>=1e5||a<.001?y.toExponential(digits-1).replace(/\.?0+e/,"e"):String(y);
}
function fvValue(x,unit){return fvNum(x)+(unit?" "+unit:"");}
function fvState(id,p,result){
 const spec=foundationVisuals[id];
 if(!spec||!Number.isFinite(result.value))throw Error("Unknown or invalid illustration state.");
 const state={...spec,id,rows:[],note:""};
 const row=(label,value,unit)=>state.rows.push({label,value,unit});
 if(id==="electron-balance"){
  const q=p.I*p.t/1000,target=q*p.eff/100,other=q-target;
  Object.assign(state,{total:q,target,other});
  row("Passed charge magnitude",q,"C");row("Assigned target charge",target,"C");row("Charge not assigned to target",other,"C");
  row("Predicted target amount",productMoles(q,p.n,p.eff/100)*1e6,"µmol");row("Predicted mass",result.value,"mg");
  state.note="A specified efficiency partitions the charge budget; it does not identify a competing reaction or measure product recovery. At zero charge both parts are zero.";
 }else if(id==="cell"){
  Object.assign(state,{current:p.I});
  row("Working-electrode current",p.I,"mA");row("Balancing counter current (ideal)",-p.I,"mA");
  row("Reported WE–RE potential",p.E,"V");row("Estimated interfacial potential",result.value,"V");
  state.note="Arrows represent conventional interfacial current only (anodic positive), with negligible RE sensing current. They are not ion trajectories, electrode voltages or a calculated spatial field. The model estimates a lumped resistance correction.";
 }else if(id==="electrochemical-potential"){
  const chemical=R*p.T*Math.log(p.Q)/1000,electrical=p.n*F*(result.value-p.E)/1000;
  state.bars=[{label:"RT ln Q",value:chemical},{label:"nF(E − E°)",value:electrical}];state.barUnit="kJ/mol reaction";
  row("Chemical Gibbs-energy change relative to Q = 1",chemical,state.barUnit);row("Opposing electrical term",electrical,state.barUnit);
  row("Sum (rounding residual)",chemical+electrical,state.barUnit);
  state.note="For the balanced reversible reduction expressed against a fixed reference, RT ln Q + nF(E − E°) = 0. This is a reaction-level equilibrium change relative to the standard state, not the absolute energy of an individual ion or a measured Galvani potential.";
 }else if(id==="potential"){
  state.logQ=Math.log10(p.Q);
  row("Dimensionless quotient Q",p.Q,"");row("log₁₀ Q",state.logQ,"");
  row("Standard potential E°",p.E,"V");row("Equilibrium potential E",result.value,"V");row("E − E°",1000*(result.value-p.E),"mV");
  state.note=state.logQ>0?"Q > 1 shifts the reduction potential below E°; this is equilibrium thermodynamics, not a rate or abundance measurement.":state.logQ<0?"Q < 1 shifts the reduction potential above E°; this is equilibrium thermodynamics, not a rate or abundance measurement.":"At Q = 1 the reversible potential equals E° in the specified standard-state convention.";
 }else if(id==="reference-scale"){
  const offset=p.refkind==="Measured offset"?p.off:offsets[p.refkind],phShift=ref(0,0,p.ph,p.T),reverse=p.dir.startsWith("RHE"),eref=reverse?result.value:p.E,erhe=reverse?p.E:result.value,eshe=eref+offset;
  Object.assign(state,{eref,erhe,eshe,offset,phShift});
  row("E vs selected reference",eref,"V");row("E vs SHE",eshe,"V");row("E vs RHE",erhe,"V");
  state.note="The three values are coordinate labels for the same ideal working-electrode state, not spatial drops. The stated offset is "+(p.refkind==="Measured offset"?"a supplied measurement.":"a nominal reference value; junction effects are excluded.")+" The RHE relation assumes unit hydrogen fugacity and stated hydrogen-ion activity.";
 }else if(id==="interface"){
  const lambda=result.value,xmax=5*lambda;
  state.plot={series:[{label:"Linearized potential",points:Array.from({length:81},(_,i)=>{const x=xmax*i/80;return [x,Math.exp(-x/lambda)];})}],xRange:[0,xmax],yRange:[0,1],xLabel:"Distance (nm)",yLabel:"ψ / ψ(0)",marker:[lambda,Math.exp(-1)],guide:true};
  row("Ionic strength",p.c,"mM");row("Debye length λD",lambda,"nm");row("Normalized potential at x = λD",Math.exp(-1),"");
  state.note="The point marks the 1/e decay of a weak diffuse-layer potential. The horizontal range rescales to 5λD; use the numerical length when comparing ionic strengths. This is not a sharp double-layer boundary or measured capacitance.";
 }else if(id==="ohmic"){
  const full=p.I*p.ru/1000,prior=full*p.prior/100,residual=p.E-result.value;
  state.bars=[{label:"Full IRu",value:full},{label:"Previously removed",value:prior},{label:"Residual IRu",value:residual}];state.barUnit="V";
  row("Reported potential",p.E,"V");row("Full ohmic term",full,"V");row("Residual to subtract",residual,"V");row("Interfacial estimate",result.value,"V");
  state.note="The correction subtracts the signed residual from the reported potential. Prior correction is a supplied model assumption, not a hardware setting recommendation. Overcompensation can reverse the residual sign; a pointwise correction cannot restore the original waveform.";
 }else if(id==="exchange"){
  const x=F*p.eta/(R*p.T),ja=p.j0*Math.exp(p.a*x),jc=-p.j0*Math.exp(-(1-p.a)*x);
  state.bars=[{label:"Anodic partial current",value:ja},{label:"Cathodic partial current",value:jc},{label:"Net current",value:result.value}];state.barUnit="mA/cm²";
  row("Overpotential",p.eta,"V");row("Anodic partial current",ja,state.barUnit);row("Cathodic partial current",jc,state.barUnit);row("Net current",result.value,state.barUnit);
  state.note="Both partial currents are present in this elementary one-electron, fixed-surface-activity model. The plot is linear and rescales to the largest magnitude. The net is evaluated by the existing numerically stable Butler–Volmer engine; it vanishes at equilibrium.";
 }else if(id==="diffusion"){
  const t2=4*p.t,xmax=6*Math.sqrt(p.D*t2)*1e4;
  state.plot={series:[{label:"At t",points:Array.from({length:81},(_,i)=>{const x=xmax*i/80;return [x,diffusionFraction(x,p.D,p.t)];})},{label:"At 4t",dash:true,points:Array.from({length:81},(_,i)=>{const x=xmax*i/80;return [x,diffusionFraction(x,p.D,t2)];})}],xRange:[0,xmax],yRange:[0,1],xLabel:"Distance (µm)",yLabel:"C / Cbulk"};
  row("Elapsed time t",p.t,"s");row("Comparison time 4t",t2,"s");row("Current magnitude at t",result.value,"mA");row("Current magnitude at 4t",cottrell(t2,p.A,p.C,p.D,p.n),"mA");
  row("Characteristic √Dt at t",Math.sqrt(p.D*p.t)*1e4,"µm");
  state.note="Same ideal perfectly absorbing planar boundary and bulk concentration at both times; x = 0 is the electrode. The later depleted profile extends farther into solution and the Cottrell magnitude halves. √Dt is a length scale, not a sharp boundary. The 4t comparison is an analytic idealization, including when outside the primary input slider range.";
 }else if(id==="cv-method"){
  const series=reversibleSweep(p.v,p.A,p.C,p.D,p.n,p.T);
  const x=series.map(a=>a[1]),y=series.map(a=>a[2]),yMax=Math.max(...y.map(Math.abs),1e-20)*1.06;
  Object.assign(state,{series,half:Math.floor((series.length-1)/2),timeRange:[0,series.at(-1)[0]],eRange:[Math.min(...x),Math.max(...x)],iRange:[-yMax,yMax]});
  row("Scan rate",p.v,"V/s");row("Analytical peak magnitude (not cursor current)",result.value,"mA");
  state.note="Both traces come from the same existing reversible-sweep calculation, with equal diffusivities and an initially equilibrated surface. The cursor follows acquisition order; its current is a numerical trace sample, not the separate analytical peak metric. No charging, finite kinetics or iR. The displayed potential is relative to E½.";
 }
 if(state.rows.some(r=>!Number.isFinite(r.value)))throw Error("Nonfinite physical illustration result.");
 return state;
}
function fvSvg(body,height,label){
 return '<svg class="fv-svg" viewBox="0 0 360 '+height+'" role="img" aria-label="'+esc(label)+'"><title>'+esc(label)+'</title>'+body+'</svg>';
}
function fvText(x,y,label,opts=""){
 return '<text x="'+x+'" y="'+y+'" '+opts+' fill="currentColor">'+esc(String(label))+'</text>';
}
function fvRows(rows){
 return '<dl class="fv-values">'+rows.map(r=>'<div><dt>'+esc(r.label)+'</dt><dd>'+esc(fvValue(r.value,r.unit))+'</dd></div>').join("")+'</dl>';
}
// Equal physical units per SVG coordinate for a Nyquist plot. Extend, never crop,
// the requested domains. Other charts retain their original independent axes.
function fvDomains(spec){
 const [x0,x1]=spec.xRange,[y0,y1]=spec.yRange;
 if(!spec.equalScale)return {xRange:[x0,x1],yRange:[y0,y1]};
 const scale=Math.max((x1-x0)/275,(y1-y0)/150),dx=(275*scale-(x1-x0))/2,dy=(150*scale-(y1-y0))/2;
 return {xRange:[x0-dx,x1+dx],yRange:[y0-dy,y1+dy]};
}
function fvPlot(spec){
 const {xRange:[xmin,xmax],yRange:[ymin,ymax]}=fvDomains(spec);
 if(!(Number.isFinite(xmin)&&Number.isFinite(xmax)&&Number.isFinite(ymin)&&Number.isFinite(ymax)&&xmax>xmin&&ymax>ymin))throw Error("Invalid illustration axes.");
 const X=x=>65+275*(x-xmin)/(xmax-xmin),Y=y=>184-150*(y-ymin)/(ymax-ymin);
 let b='<path d="M65 34V184H340" fill="none" stroke="currentColor" stroke-width="1.2"/>';
 for(const y of [ymin,(ymin+ymax)/2,ymax]){const yp=Y(y);b+='<path d="M65 '+yp+'H340" stroke="currentColor" opacity=".14"/>'+fvText(59,yp+4,fvNum(y,3),'font-size="11" text-anchor="end"');}
 for(const x of [xmin,(xmin+xmax)/2,xmax]){const xp=X(x);b+='<path d="M'+xp+' 184v5" stroke="currentColor"/>'+fvText(xp,203,fvNum(x,3),'font-size="11" text-anchor="'+(x===xmax?"end":x===xmin?"start":"middle")+'"');}
 if(ymin<0&&ymax>0)b+='<path d="M65 '+Y(0)+'H340" stroke="currentColor" opacity=".4" stroke-dasharray="3 4"/>';
 b+=fvText(65,19,spec.yLabel,'font-size="12"')+fvText(203,225,spec.xLabel,'font-size="12" text-anchor="middle"');
 for(const s of spec.series){
  if(!s.points.length||s.points.some(a=>a.length!==2||a.some(v=>!Number.isFinite(v))))throw Error("Invalid illustration series.");
  b+='<polyline class="'+(s.dash?"fv-secondary":"fv-primary")+'" fill="none" stroke-width="2.4" '+(s.dash?'stroke-dasharray="7 4" ':'')+'points="'+s.points.map(([x,y])=>X(x).toFixed(2)+","+Y(y).toFixed(2)).join(" ")+'"/>';
 }
 if(spec.marker){const [x,y]=spec.marker,px=X(x),py=Y(y);
  if(spec.guide)b+='<path d="M'+px+' 184V'+py+'H65" stroke="currentColor" opacity=".55" fill="none" stroke-dasharray="4 4"/>';
  b+='<circle class="fv-marker" cx="'+px+'" cy="'+py+'" r="4.8" stroke="currentColor" stroke-width="1.5"/>';
 }
 return fvSvg(b,238,spec.yLabel+" versus "+spec.xLabel+". "+spec.series.map(s=>s.label).join(" and "))+'<div class="fv-legend">'+spec.series.map(s=>'<span><i class="'+(s.dash?"fv-key-secondary":"fv-key-primary")+'" aria-hidden="true"></i>'+esc(s.label)+'</span>').join("")+'</div>';
}
function fvSigned(state){
 const max=Math.max(...state.bars.map(b=>Math.abs(b.value)),1e-30),height=state.bars.length*57+28;
 let b='<path d="M180 12V'+(height-19)+'" stroke="currentColor" opacity=".55" stroke-dasharray="3 3"/>';
 state.bars.forEach((v,i)=>{
  const y=12+i*57,w=146*Math.abs(v.value)/max;
  b+=fvText(12,y+12,v.label,'font-size="12" font-weight="600"')+
     '<rect class="'+(v.value<0?"fv-fill-secondary":"fv-fill-primary")+'" x="'+(v.value<0?180-w:180)+'" y="'+(y+19)+'" width="'+w+'" height="15" rx="2"/>';
  if(v.value===0)b+='<circle class="fv-marker" cx="180" cy="'+(y+26.5)+'" r="3"/>';
 });
 b+=fvText(16,height-4,"Negative",'font-size="11"')+fvText(180,height-4,"0",'font-size="11" text-anchor="middle"')+fvText(344,height-4,"Positive",'font-size="11" text-anchor="end"');
 return fvSvg(b,height,"Signed quantities on a common linear scale. Numerical values and units follow the graphic.");
}
function fvPartition(state){
 const w=state.total>0?320*state.target/state.total:0,w2=state.total>0?320-w:0;
 const b='<rect x="20" y="34" width="320" height="32" rx="4" fill="var(--pale)" stroke="currentColor" opacity=".6"/><rect class="fv-fill-primary" x="20" y="34" width="'+w+'" height="32"/><rect class="fv-fill-secondary" x="'+(20+w)+'" y="34" width="'+w2+'" height="32"/>'+fvText(20,19,state.total>0?"Total passed charge":"No charge passed",'font-size="12" font-weight="600"')+fvText(20,85,"0",'font-size="11"')+fvText(340,85,fvValue(state.total,"C"),'font-size="11" text-anchor="end"');
 return fvSvg(b,98,"Target and unassigned charge fractions. Exact charge values follow.")+'<div class="fv-legend"><span><i class="fv-key-primary"></i>Assigned target</span><span><i class="fv-key-secondary"></i>Not assigned to target</span></div>';
}
function fvArrow(x,from,to){
 const d=Math.sign(to-from);return '<path d="M'+x+' '+from+'V'+to+'" stroke="currentColor" stroke-width="2.4" fill="none"/><path d="M'+(x-5)+' '+(to-8*d)+'L'+x+' '+to+'L'+(x+5)+' '+(to-8*d)+'" stroke="currentColor" stroke-width="2.4" fill="none"/>';
}
function fvCell(state){
 let b='<rect x="91" y="9" width="178" height="35" rx="5" fill="var(--pale)" stroke="currentColor"/>'+fvText(180,31,"Potentiostat",'text-anchor="middle" font-size="13" font-weight="600"')+
 '<path d="M24 89V194H336V89" fill="var(--pale)" stroke="currentColor" stroke-width="1.5"/><path d="M24 111H336" stroke="var(--green)" opacity=".75"/>'+
 '<path d="M117 44V60H75V111M243 44V60H285V111" stroke="currentColor" fill="none" stroke-width="2"/><path d="M180 44V118" stroke="currentColor" fill="none" stroke-dasharray="5 4" stroke-width="1.8"/>'+
 '<rect class="fv-fill-primary" x="66" y="102" width="18" height="62" rx="3"/><rect class="fv-fill-secondary" x="276" y="102" width="18" height="62" rx="3"/><rect x="174" y="111" width="12" height="24" rx="3" fill="var(--surface)" stroke="currentColor"/>'+
 fvText(75,84,"WE",'font-size="13" font-weight="600" text-anchor="middle"')+fvText(180,84,"RE",'font-size="13" font-weight="600" text-anchor="middle"')+fvText(285,84,"CE",'font-size="13" font-weight="600" text-anchor="middle"')+
 fvText(180,153,"Sensing ≈ 0 current",'font-size="11" text-anchor="middle"')+fvText(180,184,"Electrolyte",'font-size="11" text-anchor="middle"');
 if(state.current!==0){const positive=state.current>0;b+=fvArrow(97,positive?118:160,positive?160:118)+fvArrow(263,positive?160:118,positive?118:160);}
 b+=fvText(180,217,state.current>0?"WE oxidation · CE reduction (net)":state.current<0?"WE reduction · CE oxidation (net)":"Zero net cell current",'font-size="12" text-anchor="middle"');
 return fvSvg(b,232,"Schematic working and counter net current directions, with a negligible reference sensing current. "+(state.current>0?"Working electrode anodic.":state.current<0?"Working electrode cathodic.":"Zero net current."));
}
function fvQuotient(state){
 const x=25+(state.logQ+10)*310/20;
 let b='<path d="M25 51H335" stroke="currentColor" stroke-width="1.5"/><path d="M180 35V70" stroke="currentColor" stroke-dasharray="3 3"/><path d="M'+x+' 27V51" stroke="var(--green)" stroke-width="2"/><circle cx="'+x+'" cy="51" r="5" class="fv-marker" stroke="currentColor"/>';
 for(const [xp,t] of [[25,"−10"],[180,"0"],[335,"10"]])b+=fvText(xp,84,t,'font-size="12" text-anchor="'+(xp===25?"start":xp===335?"end":"middle")+'"');
 b+=fvText(180,103,"log₁₀ Q (dimensionless)",'font-size="12" text-anchor="middle"')+fvText(180,17,"Q = 1 at the standard-state marker",'font-size="11" text-anchor="middle"')+fvText(25,126,"E > E°",'font-size="12"')+fvText(335,126,"E < E°",'font-size="12" text-anchor="end"');
 return fvSvg(b,140,"Fixed log quotient axis from −10 to 10. Standard state at zero. Current quotient and potential shift appear below.");
}
function fvReference(state){
 const block=(label,v)=>'<div class="fv-coordinate"><span>'+esc(label)+'</span><strong>'+esc(fvValue(v,"V"))+'</strong></div>';
 const shift=(name,v)=>'<div class="fv-coordinate-shift"><span aria-hidden="true">↓</span> '+esc(name)+" = "+esc(fvValue(v,"V"))+'</div>';
 return '<div class="fv-ladder" role="group" aria-label="Potential coordinate conversion, not a spatial potential profile">'+block("Selected reference",state.eref)+shift("Add reference offset",state.offset)+block("Standard hydrogen electrode",state.eshe)+shift("Add ideal pH term",state.phShift)+block("Reversible hydrogen electrode",state.erhe)+'</div>';
}
function fvCVSample(state,index){
 const k=Math.max(0,Math.min(state.series.length-1,Math.round(index))),[t,e,i]=state.series[k];
 return {index:k,t,e,i,branch:k===0?"Initial state":k<state.half?"Cathodic-going sweep":k===state.half?"Switching vertex":k===state.series.length-1?"End of return sweep":"Anodic-going return"};
}
function fvCVPlots(state,index){
 const s=fvCVSample(state,index);
 const a={series:[{label:"Potential waveform",points:state.series.map(([t,e])=>[t,e])}],xRange:state.timeRange,yRange:state.eRange,xLabel:"Time (s)",yLabel:"E − E½ (V)",marker:[s.t,s.e]};
 const b={series:[{label:"Cathodic-going",points:state.series.slice(0,state.half+1).map(([,e,i])=>[e,i])},{label:"Return",dash:true,points:state.series.slice(state.half).map(([,e,i])=>[e,i])}],xRange:state.eRange,yRange:state.iRange,xLabel:"E − E½ (V)",yLabel:"Current (mA)",marker:[s.e,s.i]};
 return '<div class="fv-cv-grid"><div class="fv-cv-item">'+fvPlot(a)+'</div><div class="fv-cv-item">'+fvPlot(b)+'</div></div>';
}
function fvCursorSummary(state,index){
 const s=fvCVSample(state,index);
 return s.branch+" · t = "+fvValue(s.t,"s")+" · E − E½ = "+fvValue(s.e,"V")+" · I = "+fvValue(s.i,"mA");
}
function fvMarkup(state,cursor=200){
 let figure="";
 if(state.kind==="partition")figure=fvPartition(state);
 else if(state.kind==="cell")figure=fvCell(state);
 else if(state.kind==="signed")figure=fvSigned(state);
 else if(state.kind==="quotient")figure=fvQuotient(state);
 else if(state.kind==="reference")figure=fvReference(state);
 else if(state.kind==="profile")figure=fvPlot(state.plot);
 else if(state.kind==="cv"){
  const sample=fvCVSample(state,cursor);
  figure='<label class="fv-scrub-label">Follow acquisition time<input type="range" min="0" max="'+(state.series.length-1)+'" step="1" value="'+sample.index+'" data-fv-scrub aria-label="Select acquisition-time sample"></label><p class="fv-cursor-status" data-fv-cursor-status role="status">'+esc(fvCursorSummary(state,sample.index))+'</p><div data-fv-cv-plots>'+fvCVPlots(state,sample.index)+'</div>';
 }else throw Error("Unsupported illustration kind.");
 return '<h3>'+esc(state.title)+'</h3><p class="fv-kicker">Physical illustration · calculated or schematic</p>'+figure+fvRows(state.rows)+'<p class="model-scope">'+esc(state.note)+'</p>';
}
