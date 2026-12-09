// Shared specialist workbench and companion lesson. No external runtime dependencies.
function originsLink(url,reaction="OER"){return url("explore/origins-activity")+"?reaction="+encodeURIComponent(reaction);}
function originsLesson(url){
 return '<article><p class="meta">Supplemental electrocatalysis lesson · Independent scientific review pending</p><p><a class="solid" href="'+originsLink(url)+'">Open Origins of Electrocatalytic Activity →</a></p>'+
 '<h2>1 · Where does current come from?</h2><p>For a single quantified product, Iₖ = nFN<sub>active</sub>TOF, where N is in mol of active sites and TOF is product molecules per site per second. For alkaline OER, n = 4 and 4OH⁻ → O₂ + 2H₂O + 4e⁻. The identity requires a product-specific faradaic current, not the total measured current.</p><p>N = A<sub>accessible</sub> Γ f<sub>active</sub>(1 − f<sub>blocked</sub>). Accessible area may differ from ECSA, which depends on the probe and calibration; neither is necessarily a count of reaction-specific sites. An intermediate population, exposed geometric area and projected footprint are different observables.</p>'+
 '<h2>2 · Kinetics and surface geometry</h2><p>For a Tafel-like local regime, TOF = TOF<sub>ref</sub>10<sup>(η−ηref)/b</sup>. For a protruding cylinder, top area = πr² and side area = 2πrh. Sum kinetic currents from different surfaces, not their TOFs. A sigmoid f(η) can represent an illustrative change in active-state population. For a single population, dlog₁₀Iₖ/dη = dlog₁₀N/dη + dlog₁₀TOF/dη. A changed apparent slope does not establish a changed mechanism.</p>'+
 '<h2>3 · Transport and geometry</h2><p>For species conductance G (m³/s), flux = G(Cbulk − Csurface). Planar fixed layer: G = DA/δ. Inlaid disk: G = 4Dr. Isolated sphere: G = 4πDr. Hemisphere on an insulating plane: G = 2πDr. Ideal rotating disk: G = 0.620AD<sup>2/3</sup>ν<sup>−1/6</sup>ω<sup>1/2</sup>. The steady radial capacity grows as r while disk kinetic current grows as r²; the footprint-normalized disk capacity grows as 1/r. A Cottrell transient is not a full LSV model.</p><p>OH⁻ consumption = I/F; O₂ production = I/(4F). A fixed dissolved oxygen ceiling is an explicit phenomenological constraint, not an inherent universal OER plateau. Migration, pH, supersaturation, bubbles, solution resistance and changing local thermodynamics may matter. A shared external diffusion envelope avoids counting overlapping diffusion fields twice. Supported, recessed, porous and protruding geometries in the workbench are approximate.</p>'+
 '<h2>4 · What can an LSV identify?</h2><p>Doubling the site population and halving per-site TOF preserves the full kinetic curve if all other dependencies are unchanged. Identical transport and concentration dependencies also preserve the observable curve. More samples of the same curve cannot resolve structural non-identifiability. Independently measured site populations, product detection, transport or size series can reduce the ambiguity.</p>'+
 '<h2>5 · Complementary experiments</h2><div class="tablewrap"><table><thead><tr><th>Probe</th><th>Observable and limitation</th></tr></thead><tbody>'+
 [["Cdl / ECSA","Capacitance needs a justified specific-capacitance calibration; redox and porosity can confound area."],["Redox charge / stripping / titration","Charge or selective adsorbate uptake needs calibrated stoichiometry, selectivity and accessibility."],["Poisoning","Suppression can reflect changed kinetics, occupancy or interfacial chemistry; not automatically a site count."],["Size, rotation and potential steps","Vary transport and timescale independently; characterize geometry, background and resistance."],["Product detection / DEMS","Calibrated product flux and collection efficiency establish faradaic selectivity, not the site count."],["UV–Vis / ATR-SEIRAS / PM-IRRAS / Raman","Optical bands and intensity need species assignment, optical calibration, selection rules and sampling-depth awareness. A band can be a spectator."],["XAS / XPS / Mössbauer","Element-specific or surface/bulk-weighted state populations; standards, sampling depth, fitting and material-specific sensitivity matter."]].map(([a,b])=>'<tr><td>'+a+'</td><td>'+b+'</td></tr>').join("")+'</tbody></table></div>'+
 '<h2>6 · Operando and electrolyte perturbations</h2><p>Calibrated absorbance A = εℓc can track a species population. Optical coefficients, overlapping bands and spectators prevent a unique inversion without independent calibration. A population decay at open circuit does not establish oxygen formation: simultaneous oxygen detection is valuable. TMA⁺, TEA⁺, TPA⁺ and TBA⁺ may alter interfacial water, adsorption, double-layer structure or kinetics. A Langmuir θ = KC/(1+KC) is only an illustrative perturbation; tetraalkylammonium is not a universal stoichiometric poison. Control hydroxide activity, ionic strength and conductivity.</p>'+
 '<h2>Verified reading</h2><ul><li><a href="https://doi.org/10.1021/ja407115p">McCrory et al., Benchmarking heterogeneous electrocatalysts for the oxygen evolution reaction (2013)</a> — activity and surface-area benchmarking.</li><li><a href="https://doi.org/10.1351/goldbook.09140">IUPAC: Levich equation</a> — rotating-disk transport.</li><li><a href="https://doi.org/10.1038/s41929-024-01168-7">Unravelling the effects of active site density and energetics on the water oxidation activity of iridium oxides (2024)</a> — calibrated working-state populations and intrinsic rates.</li><li><a href="https://doi.org/10.1038/s41563-026-02514-9">Key role of oxidizing species driving water oxidation revealed by time-resolved optical and X-ray spectroscopies (2026)</a> — complementary measurements of oxidized species.</li><li><a href="https://doi.org/10.1016/j.electacta.2004.07.019">Reference values of the diffusion-limited current at a microdisk electrode (2004)</a> — transient reference values and the radial steady-state benchmark.</li><li><a href="https://doi.org/10.1021/jacs.9b04516">Intrinsic Activity of Oxygen Evolution Catalysts Probed at Single CoFe₂O₄ Nanoparticles (2019)</a> — single-particle measurements; consult the associated correction.</li><li><a href="https://doi.org/10.1002/cctc.202501234">Probing the Intrinsic Oxygen Evolution Kinetics at Single CoFe₂O₄ Nano-Catalysts (2025)</a> — compare individual, immobilized and ensemble particles.</li><li><a href="https://doi.org/10.1021/acscatal.2c03898">In Situ Quantification of the Active Sites, Turnover Frequency, and Stability of Ni–Fe (Oxy)hydroxides for the Oxygen Evolution Reaction (2022)</a> — material-specific site quantification.</li><li><a href="https://doi.org/10.1002/anie.201701984">Yang et al., Chemical Recognition of Active Oxygen Species on the Surface of Oxygen Evolution Reaction Electrocatalysts (2017)</a> — tetraalkylammonium as a chemical probe.</li></ul><p>See also <a href="'+url("learn/area")+'">ECSA and normalization</a>, <a href="'+url("learn/tafel-method")+'">Tafel slope</a>, <a href="'+url("learn/diffusion")+'">Diffusion</a>, <a href="'+url("learn/rotation")+'">Rotating disk</a> and <a href="'+url("learn/spectroscopy")+'">Spectroelectrochemistry</a>.</p></article>';
}
const originsFields={
 global:[["radius","Radius (µm)"],["height","Cylinder height (µm)"],["recess","Recess depth (µm)"],["internal","Pore area / footprint"],["exposed","Accessible exposed fraction"],["etaRef","Reference overpotential (mV)"],["activity","Relative bulk kinetic activity"],["D","Reactant D (m²/s)"],["C","Reactant bulk (mM)"],["Dp","Product D (m²/s)"],["Cp","Product bulk (mM)"],["critical","Critical product concentration (mM)"],["delta","Planar layer δ (µm)"],["rpm","RDE speed (rpm)"],["nu","Kinematic viscosity (m²/s)"],["inhibit","Product inhibition (mM⁻¹)"],["scan","Scan rate (V/s; capacitive only)"],["cap","Specific Cdl (µF/cm²)"]],
 surface:[["rough","Roughness factor"],["density","Candidate density (µmol/m²)"],["active","Active fraction"],["blocked","Blocked fraction"],["tof","Reference TOF (s⁻¹)"],["b","Tafel slope (mV/dec)"],["activation","Enable sigmoid activation (0/1)"],["mid","Activation midpoint (mV)"],["width","Activation width (mV)"],["order","Reactant kinetic order"],["util","Utilization fraction"]]
};
const originsHelp={
 "radius": "Radius r in µm. Disk footprint = πr². At fixed surface properties, kinetic current scales as r², while ideal radial diffusion capacity scales as r.",
 "height": "Cylinder height h in µm. Side area = 2πrh. More side sites do not create an independent external diffusion field.",
 "recess": "Depth in µm. A deeper recessed disk increases the model's series diffusion resistance.",
 "internal": "Internal pore-wall area divided by footprint. Adds candidate sites in porous mode, without automatically multiplying external supply.",
 "exposed": "Dimensionless exposed fraction (0–1) of the geometric surface; changes accessible area and site population.",
 "etaRef": "Overpotential in mV where the reference TOF is specified. TOF = TOFref × 10^((η−ηref)/b).",
 "activity": "Dimensionless kinetic activity factor relative to the reference, raised to the reaction order. Independent of transport concentration.",
 "D": "Reactant diffusion coefficient in m²/s. Planar and radial supply scale with D; ideal RDE supply scales with D^(2/3).",
 "C": "Bulk reactant concentration in mM (numerically mol/m³). For fixed conductance, supply scales with concentration.",
 "Dp": "Product diffusion coefficient in m²/s. Faster product diffusion reduces interfacial buildup at fixed current.",
 "Cp": "Bulk dissolved product concentration in mM. In the explicit ceiling mode, headroom is max(0, Ccritical−Cbulk).",
 "critical": "Critical dissolved product concentration in mM. An imposed ceiling only in the explicit product-ceiling mode, not a universal OER limitation.",
 "delta": "Fixed planar diffusion-layer thickness in µm. Conductance G = DA/δ; larger δ reduces planar supply.",
 "rpm": "Rotation rate in revolutions/min. Ideal RDE supply scales as √ω; no direct change to intrinsic TOF.",
 "nu": "Kinematic viscosity in m²/s. Ideal RDE supply scales as ν^(−1/6).",
 "inhibit": "Illustrative product inhibition strength in mM⁻¹. Larger values increase the kinetic penalty from product buildup in OER inhibition modes.",
 "scan": "Scan rate magnitude in V/s. Main plot adds ideal capacitive current Cdl × scan rate, not transient diffusion.",
 "cap": "Specific double-layer capacitance in µF/cm² of accessible area. Contributes charging current when scan rate is nonzero.",
 "rough": "Accessible / geometric area ratio for this surface. More roughness adds sites, but does not multiply shared external diffusion conductance.",
 "density": "Candidate-site molar density Γ per accessible area in µmol/m². At fixed active fraction and TOF, doubling Γ doubles kinetic current.",
 "active": "Fraction (0–1) of candidate sites able to catalyze, before blocking, utilization and optional activation.",
 "blocked": "Fraction (0–1) of otherwise active sites blocked. This is a population factor, not proof of a real poisoning mechanism.",
 "tof": "Intrinsic reference turnover frequency in s⁻¹: product molecules per active site per second at ηref. Iₖ = nFNactiveTOF. Transport can cap measured current.",
 "b": "Intrinsic Tafel slope in mV per decade. With reference TOF fixed, smaller b makes TOF rise more rapidly above ηref and fall more rapidly below ηref.",
 "activation": "0 = fixed active fraction; 1 = illustrative sigmoid activation. Population changes can alter apparent slope even with constant intrinsic b.",
 "mid": "Activation midpoint in mV: the illustrative sigmoid is one-half here. A higher midpoint delays activation.",
 "width": "Sigmoid width in mV. Smaller width gives a sharper transition when activation is enabled.",
 "order": "Dimensionless kinetic order in the relative activity or concentration ratio. Not an elementary stoichiometric coefficient.",
 "util": "Dimensionless site utilization (0–1), e.g. accessibility inside pores. Not an explicit local diffusion solver.",
 "reaction": "Selects product-specific electron number and synthetic species parameters. Changing reaction resets reference and modified electrodes.",
 "geometry": "Determines derived areas and external diffusion conductance; some geometries use approximate shared envelopes. Also loads a teaching radius.",
 "mode": "Select kinetic control, reactant depletion or the explicitly illustrative OER product modes. Unrestricted accumulation does not create a plateau.",
 "view": "Select current, area-normalized current density, TOF, sites, concentration or local slope. Does not change the calculation.",
 "scale": "Log axes show orders of magnitude; nonpositive values are omitted. Linear axes show absolute magnitude.",
 "window": "Upper driving overpotential in mV. Changes only plotted range.",
 "cursor": "Selected overpotential in mV for the quantitative comparison. Does not change the calculated curves.",
 "components": "Show additive surface faradaic contributions, not independent transport capacities.",
 "kinetic": "Show intrinsic kinetic response and applicable transport capacity. Intrinsic current excludes transport loss and charging.",
 "experiment": "Apply to reference for a controlled comparison, or to modified for cumulative changes.",
 "target": "Target current multiplier in the single-population inverse problem.",
 "perturb": "Hypothetical effect of cation occupancy, not a mechanism assigned to real tetraalkylammonium experiments.",
 "optical": "Relative conversion coefficient for the modeled population signal, not a calibrated extinction coefficient.",
 "spectator": "Relative contribution of a spectator to optical signal, without necessarily changing current.",
 "cation": "Dimensionless K·C in illustrative occupancy θ = KC/(1+KC), not a measured site-blocking fraction.",
 "id-sites": "Log₁₀ multiplier of active-site population in the inverse exercise.",
 "id-tof": "Log₁₀ multiplier of intrinsic TOF in the inverse exercise.",
 "id-constraint": "Exclude site multipliers outside 1 ± 0.1 to mimic an independent measurement.",
 "dyn-scan": "Scan rate in V/s for the separate planar finite-volume experiment.",
 "dyn-start": "Initial driving overpotential in mV; starts from uniform bulk concentration.",
 "dyn-end": "Final driving overpotential in mV; must exceed the initial value.",
 "dyn-limit": "Impose an ideal absorbing boundary for comparison with the Cottrell potential-step benchmark.",
 "op-form": "Lumped precursor formation constant in s⁻¹ during bias; zero at open circuit.",
 "op-turn": "Productive consumption constant in s⁻¹; contributes to modeled O₂ generation.",
 "op-loss": "Competing nonproductive consumption constant in s⁻¹; consumes stored precursor without measured O₂.",
 "op-step": "Time in seconds under bias.",
 "op-relax": "Time in seconds after switching to open circuit."
};
function originsMarkup(url){
 const labels={reaction:"Reaction",geometry:"Electrode geometry",mode:"Transport model",view:"Plot quantity",scale:"Vertical scale",experiment:"Choose experiment",target:"Target current",perturb:"Perturbation type"};
 const info=(key,label)=>'<details class="oa-help"><summary aria-label="About '+esc(label)+'">ⓘ <span>About</span></summary><p>'+esc(originsHelp[key])+'</p></details>';
 const sel=(id,items)=>'<div class="oa-field"><label>'+esc(labels[id]||id)+'<select id="oa-'+id+'">'+items.map(([v,t])=>'<option value="'+esc(v)+'">'+esc(t)+'</option>').join("")+'</select></label>'+info(id,labels[id]||id)+'</div>';
 const fields=(rows,group)=>rows.map(([key,label])=>{const [lo,hi]=(group==="global"?origins.bounds:origins.surfaceBounds)[key];return '<div class="oa-field"><label>'+esc(label)+'<input type="number" step="any" min="'+lo+'" max="'+hi+'" data-oa-field="'+key+'" data-oa-group="'+group+'"></label>'+info(key,label)+'</div>';}).join("");
 // Add the same accessible inline help to explicitly authored slider and experiment controls.
 const helpLabels={"quick-density":"Top site density","quick-tof":"Top reference TOF","quick-radius":"Electrode radius","window":"Upper potential","cursor":"Inspection potential","components":"Surface contributions","kinetic":"Intrinsic response and transport capacities","id-sites":"Site multiplier","id-tof":"TOF multiplier","id-constraint":"Independent site measurement","optical":"Relative absorption coefficient","spectator":"Spectator signal","cation":"Cation perturbation","dyn-scan":"Transient scan rate","dyn-start":"Initial transient overpotential","dyn-end":"Final transient overpotential","dyn-limit":"Absorbing boundary","op-form":"Precursor formation rate","op-turn":"Productive consumption","op-loss":"Nonproductive loss","op-step":"Biased step duration","op-relax":"Open-circuit relaxation duration"};
 // Use explicitly authored plain-text labels, never attempt to sanitize HTML by stripping tags.
 const annotate=html=>html.replace(/<label>([\s\S]*?)<\/label>/g,(match,inside)=>{const id=inside.match(/\bid="oa-([^"]+)"/)?.[1];const key=id?.startsWith("quick-")?id.slice(6):id;return key&&Object.hasOwn(helpLabels,id)&&Object.hasOwn(originsHelp,key)?'<div class="oa-field">'+match+info(key,helpLabels[id])+'</div>':match;});
 const geometryLabels=["Planar macroelectrode","Inlaid microdisk","Nanodisk","Hemisphere","Isolated sphere","Protruding cylinder","Recessed disk","Supported nanoparticle","Porous layer","Rotating disk"];
 const modeLabels=["Pure kinetic control","Reactant supply","Explicit product ceiling","Product inhibition","Reactant + product inhibition","Unrestricted product accumulation"];

 const introduction='<section id="oa-expert" hidden><p class="model-scope"><strong>Quasi-steady-state teaching model.</strong> Current magnitude for the selected reaction; positive η is driving overpotential, not signed electrode potential. All parameters are synthetic. No FEM or bubble dynamics in this main model. A separate transient planar solver is provided below. Product ceiling/inhibition is available for OER only. <a href="'+url("learn/active-sites-tof")+'">Theory, assumptions and sources →</a></p>';
 const setup='<div class="oa-controls">'+sel("reaction",Object.keys(origins.reactions).map(k=>[k,k]))+sel("geometry",origins.geometries.map((k,i)=>[k,geometryLabels[i]]))+sel("mode",origins.modes.map((k,i)=>[k,modeLabels[i]]))+'</div>';
 const viewControls='<div class="oa-controls">'+sel("view",[["current","Absolute current (A)"],["foot","Footprint j (mA/cm²)"],["exposed","Exposed j (mA/cm²)"],["accessible","Accessible j (mA/cm²)"],["tof","TOF (s⁻¹)"],["sites","Active sites (mol)"],["concentration","Surface concentrations (mM)"],["slope","Local apparent Tafel slope (mV/dec)"]])+sel("scale",[["linear","Linear"],["log","Log (positive values only)"]])+'</div>';
 const quick=annotate('<div class="oa-controls"><label>Top site density (log slider; µmol/m²)<input id="oa-quick-density" type="range" min="-2" max="4" step=".05"><output id="oa-quick-density-out"></output></label><label>Top reference TOF (log slider; s⁻¹)<input id="oa-quick-tof" type="range" min="-3" max="5" step=".05"><output id="oa-quick-tof-out"></output></label><label>Radius (log slider; µm)<input id="oa-quick-radius" type="range" min="-2.3" max="4" step=".05"><output id="oa-quick-radius-out"></output></label><label>Upper potential (mV)<select id="oa-window"><option>400</option><option>500</option><option>600</option><option selected>700</option></select></label></div>');
 const experiments='<div class="oa-controls">'+sel("experiment",origins.presets.map(([n],i)=>[i,n]))+'<button id="oa-apply">Apply to reference</button><button id="oa-combine">Apply to modified</button></div>';
 const graph='<div id="oa-plot" role="img" aria-label="Reference and modified simulated polarization curves"></div>';
 const cursorOptions=annotate('<div class="oa-controls"><label>Inspect η (mV)<input id="oa-cursor" type="range" min="0" max="700" step="5" value="300"></label><output id="oa-cursor-value"></output><label><input id="oa-components" type="checkbox" checked> Surface contributions</label><label><input id="oa-kinetic" type="checkbox" checked> Intrinsic response / capacities</label></div>');
 const tools='<div class="oa-buttons"><button id="oa-reference">Set modified as reference</button><button id="oa-freeze">Freeze comparison</button><button id="oa-clear">Clear frozen</button><button id="oa-reset">Reset</button><button id="oa-csv">CSV</button><button id="oa-svg">SVG</button><button id="oa-png">PNG</button><button id="oa-share">Share configuration</button></div><input id="oa-share-url" aria-label="Shareable configuration link" readonly hidden><p id="oa-status" aria-live="polite"></p>';
 const geometryFigure='<div id="oa-geometry-figure"></div><p class="model-scope">Schematic sites and diffusion envelope; dot count is illustrative, not molecular resolution or a calculated field.</p>';
 const parameterGroups='<h3>Independent electrode parameters</h3><details data-oa-tier="intermediate"><summary>Geometry and intrinsic reference conditions</summary><div class="oa-controls">'+fields(originsFields.global.slice(0,7),"global")+'</div><p>Derived areas follow the selected geometry. Roughness changes accessible area; it does not multiply the external conductance.</p></details><details data-oa-tier="intermediate"><summary>Transport and capacitive contribution</summary><div class="oa-controls">'+fields(originsFields.global.slice(7),"global")+'</div><p>Scan-rate input adds Cdl × scan rate to the quasi-steady curve only. It is not a dynamic diffusion LSV. Bulk activity is an independent kinetic factor; concentration is a transport input.</p></details>'+
 ["top","side","internalSurface"].map((k,i)=>'<details data-oa-tier="'+(i===0?"intermediate":"advanced")+'"><summary>'+["Top / external surface","Side surface (cylinder)","Internal surface (porous layer)"][i]+'</summary><div class="oa-controls">'+fields(originsFields.surface,k)+'</div></details>').join("");
 const inverse='<h2>Can you determine the origin of higher activity?</h2><p>Match a synthetic target at fixed transport and potential dependence. The error heatmap shows the exact population × TOF degeneracy for a single population. The optional site constraint represents an independent population measurement, not an LSV measurement.</p><div class="oa-controls">'+sel("target",[["2","2× current"],[".5","0.5× current"],["4","4× current"]])+'<label>Site multiplier<input id="oa-id-sites" type="range" min="-1" max="1" step=".025" value="0"></label><label>TOF multiplier<input id="oa-id-tof" type="range" min="-1" max="1" step=".025" value="0"></label><label><input id="oa-id-constraint" type="checkbox"> Independent site measurement: 1× ± 10%</label></div><div id="oa-heat"></div><p id="oa-id-result"></p>';
 const perturbation='<p>Illustrative calibrated-signal thought experiment. At the selected potential, absorbance proxy is coefficient × active population plus spectator signal. This is not a time-resolved kinetic scheme or experimental spectrum.</p><div class="oa-controls"><label>Relative absorption coefficient<input id="oa-optical" type="range" min="0" max="4" step=".1" value="1"></label><label>Spectator signal (relative)<input id="oa-spectator" type="range" min="0" max="4" step=".1" value="0"></label><label>Cation perturbation K·C<input id="oa-cation" type="range" min="0" max="10" step=".1" value="0"></label>'+sel("perturb",[["sites","Reduce active fraction"],["tof","Reduce TOF"],["increase","Increase TOF"],["slope","Change Tafel slope"],["both","Reduce both"],["activation","Shift activation"]])+'<button id="oa-perturb-apply">Apply perturbation to reference</button></div><div id="oa-optical-result"></div><p>θ = KC/(1+KC) is a hypothetical occupancy proxy, not a measured cation coverage. Tetraalkylammonium effects are material and electrolyte dependent; current changes alone do not quantify site blocking.</p>';
 const advancedLabs='<h2>Dynamic planar LSV</h2><details><summary>Open separate transient diffusion experiment</summary><p>First-order, single top-surface reaction at a planar electrode. The finite-volume diffusion solver assumes an initially uniform concentration, fixed bulk concentration at the outer boundary and a Robin kinetic boundary. It uses the modified electrode radius, top properties, D and C, but does not use side/pore surfaces, non-first-order kinetics or product inhibition. Positive current magnitudes only; no iR or migration. The capacitive term is separate.</p><div class="oa-controls"><label>Scan rate (V/s)<input id="oa-dyn-scan" type="number" min=".001" max="10" step=".001" value=".05"></label><label>Initial η (mV)<input id="oa-dyn-start" type="number" min="0" max="695" value="0"></label><label>Final η (mV)<input id="oa-dyn-end" type="number" min="5" max="700" value="700"></label><label><input id="oa-dyn-limit" type="checkbox"> Ideal absorbing boundary (Cottrell benchmark)</label><button id="oa-dyn-run">Run transient experiment</button></div><div id="oa-dyn-plot"></div><p id="oa-dyn-status" aria-live="polite"></p></details><h2>Time-resolved optical potential-step experiment</h2><details><summary>Open precursor formation and relaxation</summary><p>Illustrative lumped precursor stores four oxidizing equivalents per molecule. During bias, current fills precursor sites; turnover releases O₂ and a competing first-order loss consumes stored equivalents without measured oxygen. At open circuit external formation stops. Neither the precursor nor its loss is asserted to be an elementary OER mechanism.</p><div class="oa-controls"><label>Formation rate (s⁻¹)<input id="oa-op-form" type="number" min="0" max="100" step=".1" value="1"></label><label>Productive consumption (s⁻¹)<input id="oa-op-turn" type="number" min="0" max="100" step=".1" value=".5"></label><label>Nonproductive loss (s⁻¹)<input id="oa-op-loss" type="number" min="0" max="100" step=".1" value=".1"></label><label>Biased step (s)<input id="oa-op-step" type="number" min=".1" max="100" step=".1" value="5"></label><label>Open-circuit relaxation (s)<input id="oa-op-relax" type="number" min=".1" max="100" step=".1" value="10"></label><button id="oa-op-run">Simulate step → open circuit</button></div><div id="oa-op-plot"></div><div id="oa-op-spectrum"></div><p id="oa-op-status" aria-live="polite"></p></details>';
 return '<section id="oa-lab" class="oa-lab" data-oa-mode="landing">'+originsDiscoverMarkup()+'<div id="oa-expert-nav" class="od-expert-nav" hidden><button type="button" data-od-mode="landing">← Choose mode</button><button type="button" data-od-mode="discover">Discover mode →</button></div>'+introduction+
 '<section class="oa-intro"><h2>Start here: what makes a catalyst more active?</h2><p>Blue is the reference electrode; orange is the modified electrode. If the curves overlap, the displayed responses coincide. Change the number of active sites or how quickly each site produces product (TOF), and watch the graph. The intrinsic kinetic current follows <strong>Iₖ = nF × Nactive × TOF</strong>. A higher measured current does not by itself prove a higher intrinsic TOF.</p><p><strong>How to use:</strong> choose a learning level, try a guided experiment, then adjust the controls. The live graph stays alongside the controls on wide screens and above them on phones. Collapse or unpin it any time. Learning levels change which groups are expanded, never your scientific settings.</p></section>'+
 '<div class="oa-workspace"><section class="oa-plot-panel oa-live" id="oa-live" aria-label="Live polarization comparison"><div class="oa-live-head"><strong>Live response</strong><div><button id="oa-pin" type="button" aria-pressed="true" aria-label="Pin live graph while scrolling">Unpin</button><button id="oa-collapse" type="button" aria-expanded="true" aria-controls="oa-plot">Collapse</button></div></div>'+
 graph+'<div class="oa-live-values" aria-label="Faradaic comparison at selected overpotential"><div><span>Current ratio</span><strong id="oa-live-current">—</strong></div><div><span>Active-site ratio</span><strong id="oa-live-sites">—</strong></div><div><span>Intrinsic TOF ratio</span><strong id="oa-live-tof">—</strong></div></div><p class="oa-live-caption" id="oa-live-caption">Faradaic modified / reference</p></section>'+
 '<div class="oa-control-column"><div class="oa-level-row"><label>Learning level <select id="oa-level"><option value="beginner">Beginner — sites and TOF</option><option value="intermediate">Intermediate — geometry and transport</option><option value="advanced">Advanced — all surface populations</option></select></label><p class="oa-level-description" id="oa-level-description"></p></div>'+
 '<section class="oa-guide"><h3>Guided comparison</h3><p>For a clean demonstration reset both electrodes first. Each step applies to the current reference; it replaces the modified electrode. Watch the orange curve and the three ratios above.</p><div class="oa-guide-buttons"><button type="button" data-oa-guide="0">1 · Double sites</button><button type="button" data-oa-guide="1">2 · Double TOF</button><button type="button" data-oa-guide="6">3 · Double sites, halve TOF</button><button type="button" data-oa-guide="22">4 · Introduce reactant supply</button></div><button type="button" class="oa-guide-reset" data-oa-guide-reset>Reset both electrodes</button><p id="oa-guide-note" aria-live="polite">Start with step 1. More sites and faster sites can yield the same current.</p></section>'+
 '<h3>Quick controls</h3><p class="oa-brief">Sliders use logarithmic spacing so you can explore several orders of magnitude. For exact values use the independent parameters below.</p>'+quick+
 '<details data-oa-tier="intermediate"><summary>Reaction, electrode geometry and transport model</summary>'+setup+'</details>'+
 '<details open><summary>Graph settings and inspection potential</summary>'+viewControls+cursorOptions+'</details>'+
 '<details open><summary>Virtual experiments, reference and export</summary>'+experiments+tools+'</details>'+
 '<p id="oa-explain" class="oa-interpretation"></p>'+parameterGroups+
 '<details data-oa-tier="advanced"><summary>Optical signal and cation perturbation</summary>'+annotate(perturbation)+'</details>'+
 '<details open><summary>Geometry and active-site visualization</summary>'+geometryFigure+'</details>'+
 '<h3>Quantitative comparison</h3><div id="oa-results" class="tablewrap"></div></div></div>'+
 '<section class="oa-extra"><h2>Further investigations</h2><p>These independent exercises have their own results; the main live graph is not pinned over them.</p>'+annotate(inverse)+annotate(advancedLabs)+'</section><button id="oa-return" type="button" hidden>Return to live graph</button></section></section>';

}
let originsResizeCleanup=null;
function originsMount(query){
 const root=document.getElementById("oa-lab");if(!root)return;
 originsResizeCleanup?.();
 const $=id=>root.querySelector("#oa-"+id),key="ec-origins-activity-v1";
 let stored=null;try{stored=JSON.parse(sessionStorage.getItem(key));}catch{}
 let shared=null;try{shared=JSON.parse(query.get("config"));}catch{}
 const rx=query.get("reaction"),validRx=Object.hasOwn(origins.reactions,rx);
 let state=shared||(!validRx||stored?.p?.reaction===rx?stored:null)||{};
 let p=origins.validate(state.p||origins.defaults(validRx?rx:"OER")),ref=origins.validate(state.ref||p),frozen=[];
 if(ref.reaction!==p.reaction)ref=origins.defaults(p.reaction);
 let data=[],baseData=[],svg="",frame=0,compactPlot=false,resizeFrame=0,discover=null,initialized=false,cachedRef=null;
 let pinned=state.pinned!==false,collapsed=state.collapsed===true,level=["beginner","intermediate","advanced"].includes(state.level)?state.level:"beginner";
 const choose=(id,v)=>{$(id).value=v;};
 const inputs=[...root.querySelectorAll("[data-oa-field]")],groups=[...root.querySelectorAll("#oa-expert details:not(.oa-help)")];
 function persist(){try{sessionStorage.setItem(key,JSON.stringify({p,ref,view:$("view").value,scale:$("scale").value,cursor:+$("cursor").value,window:$("window").value,level,pinned,collapsed,components:$("components").checked,kinetic:$("kinetic").checked,openGroups:groups.map(g=>g.open)}));}catch{}}
 function sync(){
  choose("reaction",p.reaction);choose("geometry",p.geometry);choose("mode",p.mode);
  inputs.forEach(el=>{const g=el.dataset.oaGroup,k=el.dataset.oaField;el.value=(g==="global"?p:p[g])[k];});
  for(const [k,v] of [["density",p.top.density],["tof",p.top.tof],["radius",p.radius]]){$("quick-"+k).value=Math.log10(Math.max(v,1e-8));$("quick-"+k+"-out").textContent=fmt(v);}
  [...$("mode").options].forEach(o=>o.disabled=p.reaction!=="OER"&&["product-cap","inhibition","combined","accumulation"].includes(o.value));
 }
 const fmt=v=>v===null||!Number.isFinite(v)?"—":v===0?"0":Math.abs(v)<.001||Math.abs(v)>=1e4?v.toExponential(3):Number(v.toPrecision(4)).toString();
 const colors=["#2474c8","#db681b","#178b55","#8657bd","#008b91","#ae4779","#87939b"];

 function updateObstruction(){
  const mobile=root.dataset.oaMode==="expert"&&window.matchMedia("(max-width:1099px)").matches;
  const short=(window.visualViewport?.height||window.innerHeight)<=500;
  root.dataset.oaShort=String(short);
  root.style.setProperty("--oa-obstruction",(mobile&&!short&&pinned?Math.ceil($("live").getBoundingClientRect().height):0)+"px");
 }
 function setPin(){
  root.dataset.oaPinned=String(pinned);
  $("pin").setAttribute("aria-pressed",String(pinned));$("pin").setAttribute("aria-label",pinned?"Unpin live graph":"Pin live graph");$("pin").textContent=pinned?"Unpin":"Pin";
  $("return").hidden=pinned;updateObstruction();
 }
 function setCollapse(){
  root.dataset.oaCollapsed=String(collapsed);
  $("plot").hidden=collapsed;
  $("collapse").setAttribute("aria-expanded",String(!collapsed));$("collapse").textContent=collapsed?"Expand":"Collapse";
  if(!collapsed&&data.length)plot();
  updateObstruction();
 }
 function setLevel(value){
  level=value;$("level").value=value;
  const rank={beginner:0,intermediate:1,advanced:2};
  for(const group of root.querySelectorAll("details[data-oa-tier]"))group.open=rank[group.dataset.oaTier]<=rank[value];
  $("level-description").textContent={beginner:"Start with site density, TOF and radius. Other parameter groups remain available below.",intermediate:"Explore electrode geometry, intrinsic kinetics and transport. Advanced surface and optical groups can still be opened.",advanced:"All main parameter groups are expanded. Existing model values remain unchanged."}[value];
 }
 $("level").onchange=()=>{setLevel($("level").value);persist();};
 $("pin").onclick=()=>{pinned=!pinned;setPin();persist();};
 $("collapse").onclick=()=>{collapsed=!collapsed;setCollapse();persist();};
 $("return").onclick=()=>{pinned=true;collapsed=false;setPin();setCollapse();$("live").scrollIntoView({block:"start"});$("pin").focus({preventScroll:true});persist();};
 const guideText={0:"Step 1: the candidate population increases. At fixed TOF and without clipping or transport loss, kinetic current doubles.",1:"Step 2: faster sites can yield exactly the same kinetic curve as more sites, with otherwise identical dependencies.",6:"Step 3: twice as many sites and half the TOF cancel in Iₖ = nFNactiveTOF. A current curve alone cannot identify both.",22:"Step 4: a finite supply may cap the orange curve at high driving force. The dashed kinetic curve shows what the surface could produce without that constraint."};
 for(const button of root.querySelectorAll("[data-oa-guide]"))button.onclick=()=>{
  const i=+button.dataset.oaGuide;$("experiment").value=String(i);experiment(ref);
  $("guide-note").textContent=guideText[i]+" Inspect the actual ratios; existing reference settings and transport can affect them.";
 };
 function onResize(){
  if(!root.isConnected){window.removeEventListener("resize",onResize);window.visualViewport?.removeEventListener("resize",onResize);return;}
  if(resizeFrame)return;
  resizeFrame=requestAnimationFrame(()=>{resizeFrame=0;if(!root.isConnected)return;if(data.length&&!collapsed&&root.dataset.oaMode==="expert")plot();updateObstruction();});
 }
 window.addEventListener("resize",onResize,{passive:true});
 window.visualViewport?.addEventListener("resize",onResize,{passive:true});
 originsResizeCleanup=()=>{window.removeEventListener("resize",onResize);window.visualViewport?.removeEventListener("resize",onResize);if(resizeFrame)cancelAnimationFrame(resizeFrame);};
 root.querySelector(".oa-control-column").addEventListener("focusin",event=>{
  const target=event.target;
  requestAnimationFrame(()=>{
   if(!root.isConnected||document.activeElement!==target||!pinned||root.dataset.oaShort==="true"||!window.matchMedia("(max-width:1099px)").matches)return;
   const box=$("live").getBoundingClientRect(),field=target.getBoundingClientRect();
   if(box.top<90&&box.bottom>0&&field.top<box.bottom+8)window.scrollBy(0,field.top-box.bottom-8);
  });
 });
 function trace(rows,view,k){return rows.map((z,i)=>{
  if(view==="tof")return k==="Ik"?z.intrinsicTOF:z.tof;
  if(view==="sites")return z.sites;
  if(view==="concentration")return k==="cp"?z.cp:z.cs;
  if(view==="slope"){const a=rows[Math.max(0,i-1)],b=rows[Math.min(rows.length-1,i+1)];return a.I>0&&b.I>a.I?(b.eta-a.eta)/Math.log10(b.I/a.I):null;}
  if(typeof k==="number"){const a=view==="foot"?z.geometry.foot:view==="exposed"?z.geometry.exposed:view==="accessible"?z.accessible:1;return a?z.contributions[k]/a*(view==="current"?1:.1):0;}
  return origins.value(z,view,k);
 });}
 function plot(){
  const view=$("view").value,log=$("scale").value==="log",ordinary=["current","foot","exposed","accessible"].includes(view);
  const traces=[["Reference",colors[0],trace(baseData,view,"total")],["Modified",colors[1],trace(data,view,"total")]];
  if($("kinetic").checked&&(ordinary||view==="tof"))traces.push(["Modified kinetic",colors[2],trace(data,view,"Ik"),true]);
  if(ordinary&&$("components").checked)for(let i=0;i<3;i++)traces.push([["Top","Side","Internal"][i],colors[3+i],trace(data,view,i)]);
  if(ordinary&&$("kinetic").checked&&["reactant","combined","product-cap"].includes(p.mode))traces.push(["Transport capacity",colors[6],trace(data,view,p.mode==="product-cap"?"removal":"supply"),true]);
  if(view==="concentration"&&p.reaction==="OER")traces.push(["Modified product",colors[2],trace(data,view,"cp"),true]);
  for(let i=0;i<frozen.length;i++)traces.push(["Frozen "+(i+1),["#b58a25","#64748b","#a85c38"][i],trace(frozen[i],view,"total"),true]);
  const tr=v=>v===null||!Number.isFinite(v)||log&&v<=0?null:log?Math.log10(v):v;
  const last=+$("window").value/5;
  const all=traces.flatMap(t=>t[2].slice(0,last+1).map(tr)).filter(v=>v!==null);
  let min=all.length?Math.min(...all):0,max=all.length?Math.max(...all):1;
  if(!log)min=Math.min(0,min);if(max===min)max=min+1;
  const width=$("plot").clientWidth;if(width>0)compactPlot=width<480;
  const W=compactPlot?380:600,H=compactPlot?218:320,left=compactPlot?72:66,right=W-24,top=compactPlot?30:39,bottom=H-50;
  const X=i=>left+i/last*(right-left),Y=v=>bottom-(v-min)/(max-min)*(bottom-top);
  let marks="";for(let i=0;i<=4;i++){const v=min+(max-min)*i/4,y=Y(v);marks+='<path d="M'+left+' '+y+'H'+right+'" stroke="#a1aaa5" opacity=".35"/><text x="'+(left-6)+'" y="'+(y+4)+'" text-anchor="end">'+fmt(log?10**v:v)+'</text>';}
  for(let i=0;i<=last/20;i++){const x=X(i*20);marks+='<text x="'+x+'" y="'+(bottom+17)+'" text-anchor="middle">'+(i*100)+'</text>';}
  const paths=traces.map(([name,color,vals,dash])=>{let d="",open=false;vals.slice(0,last+1).forEach((v,i)=>{const a=tr(v);if(a===null){open=false;return;}d+=(open?"L":"M")+X(i).toFixed(2)+" "+Y(a).toFixed(2);open=true;});return '<path d="'+d+'" stroke="'+color+'" stroke-width="2.2" fill="none" '+(dash?'stroke-dasharray="6 4"':'')+'/>';}).join("");
  const cursor=X(Math.min(last,+$("cursor").value/5));
  const label={current:"Current (A)",foot:"Footprint j (mA/cm²)",exposed:"Exposed j (mA/cm²)",accessible:"Accessible j (mA/cm²)",tof:"TOF (s⁻¹)",sites:"Sites (mol)",concentration:"Concentration (mM)",slope:"Tafel slope (mV/dec)"}[view];
  svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+W+' '+H+'" width="'+W+'" height="'+H+'" role="img" aria-label="'+label+'"><rect width="'+W+'" height="'+H+'" rx="6" fill="#ffffff"/><g fill="#233c35" font-family="system-ui,sans-serif" font-size="'+(compactPlot?12:13)+'"><text x="'+left+'" y="'+(compactPlot?17:21)+'" font-weight="600">'+label+(log?" · logarithmic":"")+'</text>'+marks+'<path d="M'+left+' '+top+'V'+bottom+'H'+right+'" fill="none" stroke="#52685c"/>'+paths+'<path d="M'+cursor+' '+top+'V'+bottom+'" stroke="#444" stroke-dasharray="3 4"/><text x="'+((left+right)/2)+'" y="'+(H-8)+'" text-anchor="middle">Driving overpotential η (mV)</text></g></svg>';
  $("plot").innerHTML=svg+'<div class="oa-legend">'+traces.map(([n,c])=>'<span><i style="background:'+c+'"></i>'+n+'</span>').join("")+'</div>';
  updateObstruction();
 }
 function diagram(a,z){
  const g=p.geometry,shape=g==="sphere"?'<circle cx="150" cy="100" r="48" fill="#a9c5b7" stroke="#427b68"/>':["hemisphere","supported"].includes(g)?'<path d="M102 142A48 48 0 0 1 198 142Z" fill="#a9c5b7" stroke="#427b68"/>':g==="cylinder"?'<rect x="102" y="'+(138-Math.min(90,Math.max(14,p.height/p.radius*38)))+'" width="96" height="'+Math.min(90,Math.max(14,p.height/p.radius*38))+'" fill="#a9c5b7" stroke="#427b68"/><ellipse cx="150" cy="'+(138-Math.min(90,Math.max(14,p.height/p.radius*38)))+'" rx="48" ry="12" fill="#e1efe5" stroke="#427b68"/>':'<rect x="102" y="'+(g==="recessed"?142:130)+'" width="96" height="12" rx="4" fill="#a9c5b7" stroke="#427b68"/>';
  // Scale visible dots by candidate population relative to the larger electrode;
  // animation rate is a bounded visual proxy of intrinsic top-surface TOF.
  const candidates=[a,z].map((row,j)=>row.geometry.accessible[0]*(j?p:ref).top.density);
  const maxCandidates=Math.max(1e-30,...candidates);
  const surfaces=[ref.top,p.top].map((s,j)=>{const row=j?z:a,active=s.active*(1-s.blocked)*s.util*(s.activation?1/(1+Math.exp(-(row.eta-s.mid)/s.width)):1);
   const count=candidates[j]===0?0:Math.max(1,Math.round(48*candidates[j]/maxCandidates));
   let dots="",products="";
   for(let i=0;i<count;i++){const fraction=(i+.5)/count,xx=15+i%12*10,yy=24+Math.floor(i/12)*10,col=fraction<active?"#21845d":fraction<active+s.blocked?"#c55d40":"#a8b4ac";dots+='<circle cx="'+xx+'" cy="'+yy+'" r="3.1" fill="'+col+'"/>';
    if(i<Math.round(active*count)&&i%4===0&&row.contributions[0]>0){const duration=Math.max(.35,Math.min(4,2.4/(1+Math.log10(1+row.tofs[0]))));products+='<circle class="oa-product-dot" cx="'+xx+'" cy="'+(yy-4)+'" r="2.1" fill="#2474c8" style="--oa-duration:'+duration+'s;--oa-delay:-'+(i*.17)+'s"/>';}
   }
   return '<g transform="translate('+(j*148)+' 0)">'+dots+products+'<text x="15" y="71">'+(j?"Modified":"Reference")+'</text></g>';
  }).join("");
  $("geometry-figure").innerHTML='<svg viewBox="0 0 300 180" role="img" aria-label="Schematic electrode geometry"><path d="M15 154H285" stroke="#8c9b94" stroke-width="2"/><path d="M65 95Q150 20 235 95M45 75Q150 -10 255 75" stroke="#5795b2" stroke-dasharray="5 5" fill="none"/>'+shape+'<g stroke="#427b68"><path d="M102 166H198M102 161V171M198 161V171"/></g><text x="150" y="179" text-anchor="middle" fill="currentColor" font-size="11">2r = '+fmt(2*p.radius)+' µm</text></svg><svg viewBox="0 0 300 80" role="img" aria-label="Schematic active, blocked and inactive sites"><g fill="currentColor" font-size="11">'+surfaces+'</g></svg><p class="meta">Green active · orange blocked · gray inactive · moving blue product. Top-surface dot count is relative to the larger candidate population; animation is a bounded TOF proxy, not a molecular trajectory.</p>';
 }
 function results(){
  const eta=+$("cursor").value,a=baseData[Math.round(eta/5)],b=data[Math.round(eta/5)];
  $("cursor-value").textContent=eta+" mV";
  const fields=[["Radius (µm)",ref.radius,p.radius],["Height (µm)",ref.height,p.height],["Footprint (m²)",a.geometry.foot,b.geometry.foot],["Exposed geometric area (m²)",a.geometry.exposed,b.geometry.exposed],["Accessible area (m²)",a.accessible,b.accessible],["Active sites (mol)",a.sites,b.sites],["Active sites (count)",a.sites*origins.NA,b.sites*origins.NA],["Intrinsic TOF (s⁻¹)",a.intrinsicTOF,b.intrinsicTOF],["Apparent TOF (s⁻¹)",a.tof,b.tof],["Kinetic current (A)",a.Ik,b.Ik],["Faradaic current (A)",a.I,b.I],["Capacitive current magnitude (A)",a.cap,b.cap],["Footprint j (mA/cm²)",origins.value(a,"foot","I"),origins.value(b,"foot","I")],["Accessible j (mA/cm²)",origins.value(a,"accessible","I"),origins.value(b,"accessible","I")],["Reactant supply capacity (A)",a.supply,b.supply],["OER product ceiling capacity (A)",ref.reaction==="OER"?a.removal:null,p.reaction==="OER"?b.removal:null],["Reactant G (m³/s)",a.G,b.G],["Surface reactant (mM)",a.cs,b.cs],["Surface product (mM)",a.cp,b.cp],["Product rate (mol/s)",a.rate,b.rate],["Top current (A)",a.contributions[0],b.contributions[0]],["Side current (A)",a.contributions[1],b.contributions[1]],["Internal current (A)",a.contributions[2],b.contributions[2]],["Diffusion timescale r²/D (s)",a.tau,b.tau]];
  $("results").innerHTML='<table><thead><tr><th>Quantity</th><th>Reference</th><th>Modified</th></tr></thead><tbody>'+fields.map(([n,x,y])=>'<tr><td>'+n+'</td><td>'+fmt(x)+'</td><td>'+fmt(y)+'</td></tr>').join("")+'</tbody></table>';
  const ratio=a.I?b.I/a.I:null,site=a.sites?b.sites/a.sites:null,tof=a.intrinsicTOF?b.intrinsicTOF/a.intrinsicTOF:null;
  for(const [id,v] of [["live-current",ratio],["live-sites",site],["live-tof",tof]])$(id).textContent=v===null?"—":fmt(v)+"×";
  $("live-caption").textContent="At "+eta+" mV · modified / reference (I is faradaic)";
  $("explain").textContent="At "+eta+" mV: faradaic current ratio "+fmt(ratio)+"; active-site ratio "+fmt(site)+"; intrinsic population-weighted TOF ratio "+fmt(tof)+". Modified I/Iₖ = "+fmt(b.fraction)+" ("+(b.fraction>.9?"predominantly kinetic":b.fraction<.1?"strongly constrained":"mixed")+"). Identical current does not establish identical active sites or TOF. "+(p.scan&&b.tau*p.scan>.01?"Timescale warning: quasi-steady approximation may be poor. ":"")+"Check product flux, site population and independent transport.";
  $("optical-result").textContent="Relative optical signal: "+fmt((a.sites?b.sites/a.sites:0)*+$("optical").value + +$("spectator").value)+"; modified product rate "+fmt(b.rate)+" mol/s; apparent TOF "+fmt(b.tof)+" s⁻¹. A spectator can change the optical response without changing current.";
  diagram(a,b);
 }
 function identify(){
  const target=+$("target").value,x=+$("id-sites").value,y=+$("id-tof").value,con=$("id-constraint").checked;
  let cells="";for(let i=0;i<41;i++)for(let j=0;j<41;j++){const a=-1+i/20,b=1-j/20,e=Math.abs(a+b-Math.log10(target));const bad=con&&Math.abs(10**a-1)>.1;const l=bad?83:Math.round(28+Math.min(1,e)*62);cells+='<rect x="'+(48+i*6)+'" y="'+(12+j*6)+'" width="6" height="6" fill="'+(bad?"#b9b9b9":"hsl(165 58% "+l+"%)")+'"/>';}
  $("heat").innerHTML='<svg viewBox="0 0 340 300" role="img" aria-label="Log site multiplier versus log TOF multiplier; darker means lower mismatch"><g font-size="10" fill="currentColor">'+cells+'<circle cx="'+(48+(x+1)*120+3)+'" cy="'+(12+(1-y)*120+3)+'" r="5" fill="none" stroke="#e4512a" stroke-width="2"/><text x="171" y="286" text-anchor="middle">log₁₀(site multiplier)</text><text x="12" y="135" transform="rotate(-90 12 135)" text-anchor="middle">log₁₀(TOF multiplier)</text><text x="48" y="272">−1</text><text x="170" y="272">0</text><text x="281" y="272">1</text><text x="30" y="20">1</text><text x="30" y="138">0</text><text x="26" y="257">−1</text></g></svg>';
  $("id-result").textContent="Site multiplier "+fmt(10**x)+", TOF multiplier "+fmt(10**y)+", predicted kinetic current ratio "+fmt(10**(x+y))+", target "+target+"; relative mismatch "+fmt(Math.abs(10**(x+y)/target-1)*100)+"%. Dark ridge: equal products of the factors. Gray: excluded by independent site measurement.";
 }
 function renderResponses(){
  if(root.dataset.oaMode==="expert"){plot();results();}
  else if(root.dataset.oaMode==="discover")discover?.refresh(p,ref,data,baseData,+$("cursor").value);
 }
 function draw(){data=origins.curve(p);if(cachedRef!==ref){baseData=origins.curve(ref);cachedRef=ref;}renderResponses();persist();if(initialized)originsReplaceModeURL(root.dataset.oaMode,p.reaction,true);}
 function schedule(){if(frame)return;frame=requestAnimationFrame(()=>{frame=0;if(root.isConnected)draw();});}
 inputs.forEach(el=>{el.addEventListener("input",()=>{if(el.value.trim()===""||!el.validity.valid)return;const g=el.dataset.oaGroup,k=el.dataset.oaField;(g==="global"?p:p[g])[k]=+el.value;p=origins.validate(p);schedule();});el.addEventListener("change",()=>{sync();schedule();});});
 $("reaction").onchange=()=>{p=origins.defaults($("reaction").value);ref=origins.copy(p);frozen=[];sync();draw();};
 $("geometry").onchange=()=>{p.geometry=$("geometry").value;if(p.geometry==="planar"||p.geometry==="rde")p.radius=1500;else if(p.geometry==="nanodisk")p.radius=.05;else p.radius=5;sync();draw();};
 $("mode").onchange=()=>{p.mode=$("mode").value;draw();};
 for(const k of ["density","tof","radius"]){$("quick-"+k).oninput=()=>{const v=10**+$("quick-"+k).value;if(k==="radius")p.radius=v;else p.top[k]=v;p=origins.validate(p);sync();schedule();};}
 $("window").onchange=()=>{$("cursor").max=$("window").value;plot();results();persist();};
 for(const k of ["view","scale","components","kinetic","cursor","optical","spectator"])$(k).oninput=()=>{plot();results();persist();};
 for(const k of ["target","id-sites","id-tof","id-constraint"])$(k).oninput=identify;
 function experiment(start){p=origins.experiment(start,+$("experiment").value);if(p.reaction!=="OER"&&["product-cap","inhibition","combined","accumulation"].includes(p.mode))p.mode="reactant";sync();draw();$("status").textContent="Experiment applied: "+origins.presets[+$("experiment").value][0];}
 $("apply").onclick=()=>experiment(ref);$("combine").onclick=()=>experiment(p);
 $("reference").onclick=()=>{ref=origins.copy(p);draw();$("status").textContent="Reference updated.";};
 $("freeze").onclick=()=>{if(frozen.length===3)frozen.shift();frozen.push(origins.curve(p));plot();};
 $("clear").onclick=()=>{frozen=[];plot();};
 $("reset").onclick=()=>{p=origins.defaults(p.reaction);ref=origins.copy(p);frozen=[];sync();draw();$("guide-note").textContent="Teaching baseline restored. Start with step 1.";};
 root.querySelector("[data-oa-guide-reset]").onclick=()=>$("reset").click();
 $("perturb-apply").onclick=()=>{const t=+$("cation").value,theta=t/(1+t),mode=$("perturb").value;p=origins.copy(ref);for(const s of [p.top,p.side,p.internalSurface]){if(mode==="sites"||mode==="both")s.active*=1-theta;if(mode==="tof"||mode==="both")s.tof*=1-theta;if(mode==="increase")s.tof*=1+theta;if(mode==="slope")s.b*=1+theta;if(mode==="activation"){s.activation=1;s.mid+=100*theta;}}p=origins.validate(p);sync();draw();};
 function download(name,blob){const u=URL.createObjectURL(blob),a=document.createElement("a");a.href=u;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(u),1000);}
 $("csv").onclick=()=>{const header="eta_mV,reference_I_F_A,modified_I_F_A,modified_I_total_A,modified_I_k_A,modified_sites_mol,modified_TOF_s-1,modified_top_A,modified_side_A,modified_internal_A,reactant_surface_mM,product_surface_mM";const lines=data.map((z,i)=>[z.eta,baseData[i].I,z.I,z.total,z.Ik,z.sites,z.tof,...z.contributions,z.cs??"",z.cp??""].join(","));download("origins-activity.csv",new Blob([[header,...lines].join("\n")],{type:"text/csv"}));};
 $("svg").onclick=()=>download("origins-activity.svg",new Blob([svg],{type:"image/svg+xml"}));
 $("png").onclick=()=>{const u=URL.createObjectURL(new Blob([svg],{type:"image/svg+xml"})),img=new Image();img.onload=()=>{try{const c=document.createElement("canvas");const v=$("plot").querySelector("svg").viewBox.baseVal;c.width=1200;c.height=Math.round(1200*v.height/v.width);c.getContext("2d").drawImage(img,0,0,c.width,c.height);c.toBlob(b=>{if(b)download("origins-activity.png",b);});}finally{URL.revokeObjectURL(u);}};img.onerror=()=>{URL.revokeObjectURL(u);$("status").textContent="PNG export unavailable; use SVG.";};img.src=u;};
 $("share").onclick=()=>{const u=new URL(location.href),q=new URLSearchParams({mode:"expert",config:JSON.stringify({p,ref,view:$("view").value,scale:$("scale").value,cursor:+$("cursor").value,window:$("window").value})});if(document.documentElement.hasAttribute("data-single"))u.hash="/explore/origins-activity?"+q;else u.search=q;const el=$("share-url");el.hidden=false;el.value=u.href;el.focus();el.select();$("status").textContent="Copy the selected URL to share this configuration.";};

 function smallPlot(container,title,xlabel,x,series,cut=null){
  const xmax=Math.max(...x),xmin=Math.min(...x),all=series.flatMap(s=>s[2]).filter(Number.isFinite),lo=Math.min(0,...all),hi=Math.max(1e-30,...all),X=v=>64+(v-xmin)/Math.max(xmax-xmin,1e-12)*510,Y=v=>220-(v-lo)/Math.max(hi-lo,1e-30)*180;
  const paths=series.map(([name,color,vals])=>'<path d="'+vals.map((v,i)=>(i?"L":"M")+X(x[i]).toFixed(2)+" "+Y(v).toFixed(2)).join("")+'" fill="none" stroke="'+color+'" stroke-width="2.1"/>').join("");
  const ticks=Array.from({length:5},(_,i)=>{const a=lo+(hi-lo)*i/4,b=xmin+(xmax-xmin)*i/4;return '<path d="M64 '+Y(a)+'H574" stroke="#a1aaa5" opacity=".4"/><text x="58" y="'+(Y(a)+4)+'" text-anchor="end">'+fmt(a)+'</text><text x="'+X(b)+'" y="238" text-anchor="middle">'+fmt(b)+'</text>';}).join("");
  container.innerHTML='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 270" role="img" aria-label="'+esc(title)+'"><rect width="600" height="270" rx="6" fill="white"/><g fill="#233c35" font-family="system-ui,sans-serif" font-size="12"><text x="64" y="21" font-weight="600">'+esc(title)+'</text>'+ticks+paths+(cut===null?"":'<path d="M'+X(cut)+' 40V220" stroke="#666" stroke-dasharray="4 4"/>')+'<path d="M64 40V220H574" fill="none" stroke="#52685c"/><text x="320" y="260" text-anchor="middle">'+esc(xlabel)+'</text></g></svg><div class="oa-legend">'+series.map(([name,color])=>'<span><i style="background:'+color+'"></i>'+esc(name)+'</span>').join("")+'</div>';
 }
 $("dyn-run").onclick=()=>{
  const vals=["dyn-scan","dyn-start","dyn-end"].map(k=>$(k));
  if(vals.some(el=>!el.validity.valid||el.value==="")||+vals[2].value<=+vals[1].value){$("dyn-status").textContent="Enter a valid scan rate and increasing driving overpotential range.";return;}
  const options={scan:+vals[0].value,initial:+vals[1].value,final:+vals[2].value,diffusionLimit:$("dyn-limit").checked,steps:140,cells:240,substeps:16};
  const z=origins.planarTransient(p,options),refined=origins.planarTransient(p,{...options,cells:480,substeps:32});
  const rows=refined.rows,series=[["Faradaic",colors[1],rows.map(z=>z.I)],["Faradaic + Cdl",colors[0],rows.map(z=>z.total)],["Cottrell step bound",colors[2],rows.map(z=>z.cottrell)]];
  smallPlot($("dyn-plot"),"Transient planar current (A)","Driving overpotential (mV)",rows.map(z=>z.eta),series);
  const a=z.rows.at(-1),b=rows.at(-1),rel=b.I?Math.abs(a.I-b.I)/b.I:0;
  $("dyn-status").textContent="Refined 480-cell solution; final-current refinement difference "+fmt(100*rel)+"%; relative inventory residual "+fmt(refined.initialInventory?Math.abs(refined.massResidual)/refined.initialInventory:0)+". Diffusion length/radius = "+fmt(refined.edgeRatio)+". "+(refined.edgeRatio>.1?"Warning: radial edge effects may invalidate the planar assumption. ":"")+"Cottrell is a potential-step benchmark, not an LSV fit.";
 };
 $("op-run").onclick=()=>{
  const names=["op-form","op-turn","op-loss","op-step","op-relax"];if(names.some(k=>!$(k).validity.valid||$(k).value==="")){$("op-status").textContent="Enter valid nonnegative rate constants and durations.";return;}
  const eta=+$("cursor").value,s=origins.at(p,eta).sites,options={sites:s,formation:+$("op-form").value,turnover:+$("op-turn").value,loss:+$("op-loss").value,step:+$("op-step").value,relax:+$("op-relax").value,coefficient:+$("optical").value,spectator:+$("spectator").value};
  const a=origins.precursor(options),b=origins.precursor({...options,sites:origins.at(ref,eta).sites,coefficient:1,spectator:0});
  const x=a.rows.map(z=>z.t),peakI=Math.max(1e-30,...a.rows.map(z=>z.I),...b.rows.map(z=>z.I)),peakR=Math.max(1e-30,...a.rows.map(z=>z.rate),...b.rows.map(z=>z.rate));
  smallPlot($("op-plot"),"Normalized current, oxygen rate and optical population","Time (s)",x,[["Modified I / common peak",colors[1],a.rows.map(z=>z.I/peakI)],["Reference I / common peak",colors[0],b.rows.map(z=>z.I/peakI)],["O₂ rate / common peak",colors[2],a.rows.map(z=>z.rate/peakR)],["Modified optical proxy",colors[3],a.rows.map(z=>z.signal)],["Reference optical proxy",colors[4],b.rows.map(z=>z.signal)]],options.step);
  const wave=Array.from({length:101},(_,i)=>350+5*i),peak=a.rows[99].theta,relaxed=a.rows.at(-1).theta,band=w=>Math.exp(-.5*((w-550)/65)**2),spectatorBand=w=>Math.exp(-.5*((w-690)/40)**2);
  smallPlot($("op-spectrum"),"Synthetic bands (arbitrary absorbance)","Wavelength (nm)",wave,[["End of bias",colors[1],wave.map(w=>options.coefficient*peak*band(w)+options.spectator*spectatorBand(w))],["After relaxation",colors[0],wave.map(w=>options.coefficient*relaxed*band(w)+options.spectator*spectatorBand(w))]]);
  $("op-status").textContent="Modified O₂ produced "+fmt(a.product)+" mol; competing loss "+fmt(a.lost)+" mol; remaining precursor "+fmt(a.stored)+" mol; population-balance residual "+fmt(a.residual)+" mol. External current is zero during open circuit, while stored precursor can still produce O₂. Spectator absorption is not a site count.";
 };
 discover=originsDiscoverMount(root,query,{get:()=>({p,ref,eta:+$("cursor").value}),change:(next,newReference,clearFrozen=true,defer=false)=>{p=origins.validate(next);if(newReference){ref=origins.validate(newReference);if(clearFrozen)frozen=[];}sync();if(defer)schedule();else draw();},cursor:eta=>{const el=$("cursor");if(eta>+el.max){$("window").value="700";el.max="700";}el.value=eta;renderResponses();persist();},showExpert:()=>{plot();results();},repaint:()=>{if(data.length)discover?.refresh(p,ref,data,baseData,+$("cursor").value);}});
 if([...$("view").options].some(o=>o.value===state.view))choose("view",state.view);
 choose("scale",["linear","log"].includes(state.scale)?state.scale:"log");
 if(["400","500","600","700"].includes(state.window)){$("window").value=state.window;$("cursor").max=state.window;}
 if(Number.isFinite(state.cursor))$("cursor").value=Math.round(Math.max(0,Math.min(+$("cursor").max,state.cursor))/5)*5;
 setLevel(level);
 if(Array.isArray(state.openGroups)&&state.openGroups.length===groups.length)groups.forEach((g,i)=>{g.open=state.openGroups[i]===true;});
 for(const k of ["components","kinetic"])if(typeof state[k]==="boolean")$(k).checked=state[k];
 for(const group of groups)group.addEventListener("toggle",persist);
 setPin();setCollapse();sync();draw();identify();
 discover.open(query.get("mode")==="discover"?"discover":query.get("mode")==="expert"||shared?"expert":"landing",false);
 initialized=true;
}

/* Discover and Expert are two views of the same originsMount state, not two models. */
const odGeometryNames={planar:"Planar macroelectrode",microdisk:"Inlaid microdisk",nanodisk:"Nanodisk",hemisphere:"Hemisphere",sphere:"Isolated sphere",cylinder:"Protruding cylinder",recessed:"Recessed microdisk",supported:"Supported nanoparticle",porous:"Porous layer",rde:"Rotating disk"};
const odModeNames={kinetic:"Pure kinetic control",reactant:"Finite reactant supply","product-cap":"Explicit product ceiling",inhibition:"Product inhibition",combined:"Reactant + product inhibition",accumulation:"Unrestricted product accumulation"};
const odSurfaceKeys=["top","side","internalSurface"];
const odClusters=[
 ["kinetics","Intrinsic kinetics","k · b","Rate per site",["tof","b","etaRef","activity","order"]],
 ["sites","Active sites","● ●","Population",["density","active","blocked","rough","util","activation","mid","width"]],
 ["transport","Mass transport","⇄","Supply / removal",["mode","D","C","delta","rpm","nu","Dp","Cp","critical","inhibit"]],
 ["geometry","Geometry","◉","Size / shape",["geometry","radius","height","recess","internal","exposed"]],
 ["reaction","Reaction","n e⁻","Chemistry",["reaction"]],
 ["measurement","Measurement","∿","Current signal",["scan","cap"]]
];
const odLabels={tof:"Reference TOF",b:"Tafel slope",density:"Candidate-site density",active:"Active fraction",blocked:"Blocked fraction",rough:"Roughness",util:"Site utilization",activation:"Potential activation",mid:"Activation midpoint",width:"Activation width",order:"Reaction order",etaRef:"Reference overpotential",activity:"Relative kinetic activity",D:"Reactant diffusivity",C:"Bulk reactant concentration",delta:"Diffusion-layer thickness",rpm:"Rotation rate",nu:"Kinematic viscosity",Dp:"Product diffusivity",Cp:"Bulk product concentration",critical:"Product ceiling concentration",inhibit:"Product inhibition",geometry:"Electrode shape",mode:"Transport model",radius:"Electrode radius",height:"Cylinder height",recess:"Recess depth",internal:"Internal area / footprint",exposed:"Exposed fraction",reaction:"Reaction chemistry",scan:"Scan rate",cap:"Specific Cdl"};
const odUnits={tof:"s⁻¹",b:"mV/dec",density:"µmol/m²",mid:"mV",width:"mV",etaRef:"mV",D:"m²/s",Dp:"m²/s",C:"mM",Cp:"mM",critical:"mM",delta:"µm",rpm:"rpm",nu:"m²/s",inhibit:"mM⁻¹",radius:"µm",height:"µm",recess:"µm",scan:"V/s",cap:"µF/cm²"};
const odLogKeys=new Set(["tof","density","rough","D","Dp","C","Cp","critical","delta","rpm","nu","radius","height","recess","internal","inhibit","scan","cap","activity"]);
const odFmt=v=>v===null||!Number.isFinite(v)?"—":v===0?"0":Math.abs(v)<.001||Math.abs(v)>=1e4?v.toExponential(2):Number(v.toPrecision(3)).toString();
function odSurfaceAvailable(p,k){return k==="top"||k==="side"&&p.geometry==="cylinder"||k==="internalSurface"&&p.geometry==="porous";}
function odSlider(key,v,decode=false){
 const [lo,hi]=(origins.surfaceBounds[key]||origins.bounds[key]);
 if(!odLogKeys.has(key))return decode?lo+(hi-lo)*v/100:100*(v-lo)/(hi-lo);
 // A log1p transform includes exact zero where allowed and never changes the stored value until edited.
 const a=lo>0?lo:Math.max(hi*1e-6,1e-12),span=Math.log1p((hi-lo)/a);
 return decode?lo+a*Math.expm1(span*v/100):100*Math.log1p(Math.max(0,v-lo)/a)/span;
}
function odCandidateCounts(p,z){return odSurfaceKeys.map((k,i)=>z.geometry.accessible[i]*p[k].density*1e-6);}
function odRealizedRate(p,z,i){return z.populations[i]>0?z.contributions[i]/(origins.reactions[p.reaction].n*origins.F*z.populations[i]):0;}
function originsDiscoverMarkup(){
 const cards='<section id="od-landing" class="od-landing"><p class="od-kicker">Choose your laboratory</p><h2>One scientific model. Two ways to explore.</h2><p>What makes a catalyst more active? Follow the curve from the electrode surface to the measured current.</p><div class="od-cards"><button type="button" class="od-card od-card-discover" data-od-mode="discover"><span class="od-recommended">Suggested starting point</span><svg viewBox="0 0 280 110" aria-hidden="true"><g fill="none" stroke="#367f68" stroke-width="1.5"><circle cx="30" cy="24" r="13"/><circle cx="30" cy="65" r="13"/><path d="M43 24L70 43M43 65L70 43"/><circle cx="70" cy="43" r="8"/><path d="M99 12V92H267" stroke="#80978b"/><path d="M99 89Q165 90 181 49T267 24" stroke="#2474c8" stroke-width="2.5"/><path d="M99 89Q145 90 167 44T267 14" stroke="#db681b" stroke-width="2.5"/><path d="M20 97H82"/><path d="M37 97A14 14 0 0 1 65 97Z" fill="#b9d8ca"/></g><g fill="#367f68"><circle cx="25" cy="20" r="3"/><circle cx="35" cy="28" r="3"/><circle cx="30" cy="65" r="5"/></g></svg><strong>Discover mode</strong><span>Animated parameter bubbles, live polarization curves and synchronized electrode interfaces.</span><span class="od-card-action">Start exploring →</span></button><button type="button" class="od-card" data-od-mode="expert"><svg viewBox="0 0 280 110" aria-hidden="true"><g stroke="#82968a" fill="none" stroke-width="1.5"><path d="M18 18H90M18 41H90M18 64H90M18 87H90"/><path d="M112 12V95H266"/><path d="M112 93Q168 92 186 52T266 25" stroke="#2474c8" stroke-width="2.5"/><path d="M112 93Q148 91 174 43T266 15" stroke="#db681b" stroke-width="2.5"/></g><g fill="#4a8d75"><circle cx="48" cy="18" r="5"/><circle cx="77" cy="41" r="5"/><circle cx="36" cy="64" r="5"/><circle cx="61" cy="87" r="5"/></g></svg><strong>Expert mode</strong><span>All independent numerical parameters, virtual experiments, advanced analysis and scientific exports.</span><span class="od-card-action">Open full workbench →</span></button></div><p class="od-note">Switch modes at any time without losing the reference or modified electrode configuration.</p></section>';
 const controls=odClusters.map(([id,title,symbol,sub,keys])=>'<section class="od-cluster" data-od-cluster="'+id+'"><button type="button" class="od-bubble" aria-expanded="false" aria-controls="od-children-'+id+'"><span class="od-symbol">'+esc(symbol)+'</span><span><strong>'+esc(title)+'</strong><small>'+esc(sub)+'</small></span></button><div class="od-children" id="od-children-'+id+'" hidden>'+keys.map(k=>'<button type="button" data-od-param="'+k+'" aria-pressed="false">'+esc(odLabels[k])+'</button>').join("")+'</div></section>').join("");
 return cards+'<section id="od-discover" class="od-discover" hidden aria-label="Interactive electrocatalysis discovery laboratory"><div class="od-bar"><button type="button" data-od-mode="landing">← Modes</button><strong>Discover laboratory</strong><button type="button" data-od-mode="expert">Expert →</button></div><div class="od-work"><div class="od-menu" aria-label="Interactive parameter clusters"><div class="od-menu-head"><strong>Explore parameters</strong></div><div class="od-quick"><button type="button" id="od-reset">Reset both</button><button type="button" id="od-micro" title="Reset both electrodes to a 5 µm radius ORR microdisk example">Microdisk ORR</button><button type="button" id="od-reference">Set as reference</button></div><div class="od-clusters">'+controls+'</div><div class="od-editor" id="od-editor"></div></div><div class="od-visuals"><section class="od-panel od-curve"><div class="od-panel-head"><strong>Polarization response</strong><div><select id="od-quantity" aria-label="Polarization quantity"><option value="current">Current (A)</option><option value="foot">Footprint j (mA/cm²)</option><option value="total">Total current (A)</option></select><select id="od-scale" aria-label="Current scale"><option value="linear">Linear</option><option value="log">Log</option></select></div></div><div id="od-plot"></div><div class="od-legend"><span class="od-ref-label">━━ Reference</span><span class="od-mod-label">┄┄ Modified</span><span id="od-regime"></span></div><label class="od-eta">Inspect η <input id="od-cursor" type="range" min="0" max="700" step="5" value="300"><output id="od-eta-value">300 mV</output></label></section><section class="od-panel od-physical"><div class="od-panel-head"><strong>Electrode interface</strong><button type="button" id="od-motion" aria-pressed="true">Pause motion</button></div><div id="od-interface"></div><div class="od-readouts"><div><small>Active sites</small><strong id="od-sites">—</strong></div><div><small>Intrinsic TOF</small><strong id="od-tof">—</strong></div><div><small>Faradaic current</small><strong id="od-current">—</strong></div></div><p class="od-note od-physical-note">Green active · orange blocked · gray inactive · blue product. T/S/P = top/side/pore sites. Geometry and dots schematic; arrows show relative modeled consumption; opacity indicates depletion. Not molecular paths.</p></section></div></div><p id="od-insight" class="od-insight" aria-live="polite"></p></section>';
}
// Preserve the selected mode on native Back/reload without creating a second
// history entry or losing Atlas's per-entry scroll restoration metadata.
function originsReplaceModeURL(mode,reaction,dropConfig=false){
 const u=new URL(location.href),single=document.documentElement.hasAttribute("data-single");
 const q=new URLSearchParams(single?u.hash.split("?")[1]||"":u.search);
 if(mode==="discover"||mode==="expert")q.set("mode",mode);else q.delete("mode");
 q.set("reaction",reaction);
 if(dropConfig)q.delete("config");
 if(single)u.hash="/explore/origins-activity?"+q.toString();
 else u.search=q.toString();
 if(u.href!==location.href)atlasNavReplaceURL(u.href);
}
function originsDiscoverMount(root,query,bridge){
 const $=id=>root.querySelector("#od-"+id),expert=root.querySelector("#oa-expert"),nav=root.querySelector("#oa-expert-nav");
 let mode="landing",group="kinetics",param="tof",surface="top",motion=!window.matchMedia("(prefers-reduced-motion: reduce)").matches,dragging=false;
 const ratio=(a,b)=>a>0?odFmt(b/a)+"×":"—";
 const finiteMode=p=>["reactant","combined","product-cap"].includes(p.mode);
 const setText=(id,text)=>{$(id).textContent=text;};
 function open(next,focus=true){
  if(!["landing","discover","expert"].includes(next))next="landing";
  mode=next;root.dataset.oaMode=mode;
  $("landing").hidden=mode!=="landing";$("discover").hidden=mode!=="discover";expert.hidden=mode!=="expert";nav.hidden=mode!=="expert";
  if(mode==="discover"){buildEditor();bridge.repaint();}
  if(mode==="expert")bridge.showExpert();
  if(focus){originsReplaceModeURL(mode,bridge.get().p.reaction,true);const target=mode==="landing"?$("landing"):mode==="discover"?$("discover"):nav;target.scrollIntoView({block:"start"});target.querySelector("button")?.focus({preventScroll:true});}
 }
 root.querySelectorAll("[data-od-mode]").forEach(b=>b.onclick=()=>open(b.dataset.odMode));
 function getValue(p,key){return Object.hasOwn(origins.surfaceBounds,key)?p[surface][key]:p[key];}
 function isRelevant(p,k){
  if(["Dp","Cp","critical","inhibit"].includes(k)&&p.reaction!=="OER")return false;
  if(k==="delta")return ["planar","porous"].includes(p.geometry);
  if(["rpm","nu"].includes(k))return p.geometry==="rde";
  if(k==="height")return p.geometry==="cylinder";
  if(k==="recess")return p.geometry==="recessed";
  if(k==="internal")return p.geometry==="porous";
  return true;
 }
 function edit(key,value,defer=false){
  let {p}=bridge.get();p=origins.copy(p);
  if(key==="reaction"){const next=origins.defaults(value);surface="top";bridge.change(next,origins.copy(next));buildEditor();return;}
  if(Object.hasOwn(origins.surfaceBounds,key))p[surface][key]=value;
  else p[key]=value;
  if(key==="geometry"){p.radius=value==="planar"||value==="rde"?1500:value==="nanodisk"||value==="supported"?.05:5;if(value==="porous"&&p.internal===0)p.internal=5;if(!odSurfaceAvailable(p,surface))surface="top";}
  if(key==="scan"||key==="cap")$("quantity").value="total";
  bridge.change(p,undefined,true,defer);
 }
 function buildEditor(){
  const {p}=bridge.get();
  if(!odSurfaceAvailable(p,surface))surface="top";
  for(const c of root.querySelectorAll("[data-od-cluster]")){
   const on=c.dataset.odCluster===group;c.querySelector(".od-bubble").setAttribute("aria-expanded",String(on));c.querySelector(".od-children").hidden=!on;
   c.querySelectorAll("[data-od-param]").forEach(b=>{b.setAttribute("aria-pressed",String(on&&b.dataset.odParam===param));b.disabled=!isRelevant(p,b.dataset.odParam);});
  }
  const host=$("editor"),value=getValue(p,param),surfaceParam=Object.hasOwn(origins.surfaceBounds,param);
  host.replaceChildren();
  const heading=document.createElement("strong");heading.textContent=odLabels[param];host.appendChild(heading);
  if(surfaceParam){
   const select=document.createElement("select");select.setAttribute("aria-label","Surface population");
   for(const [k,t] of [["top","Top / external"],["side","Side surface"],["internalSurface","Internal pores"]])if(odSurfaceAvailable(p,k)){const o=document.createElement("option");o.value=k;o.textContent=t;select.appendChild(o);}
   select.value=surface;select.onchange=()=>{surface=select.value;buildEditor();};host.appendChild(select);
  }
  const options=param==="reaction"?Object.keys(origins.reactions).map(k=>[k,k==="CO2RR"?"CO₂RR → CO":k]):param==="geometry"?Object.entries(odGeometryNames):param==="mode"?Object.entries(odModeNames).filter(([k])=>p.reaction==="OER"||["kinetic","reactant"].includes(k)):param==="activation"?[[0,"Fixed active population"],[1,"Potential-dependent activation"]]:null;
  if(options){
   const select=document.createElement("select");select.setAttribute("aria-label",odLabels[param]);select.id="od-value";
   for(const [v,t] of options){const o=document.createElement("option");o.value=String(v);o.textContent=t;select.appendChild(o);}
   select.value=String(value);select.onchange=()=>{edit(param,param==="activation"?+select.value:select.value);buildEditor();};host.appendChild(select);
  }else{
   const output=document.createElement("output");output.id="od-value-label";output.textContent=odFmt(value)+(odUnits[param]?" "+odUnits[param]:"");host.appendChild(output);
   const input=document.createElement("input");input.id="od-value";input.type="range";input.min="0";input.max="100";input.step=".1";input.value=String(odSlider(param,value));input.setAttribute("aria-label",odLabels[param]);input.setAttribute("aria-valuetext",output.textContent);
   input.onpointerdown=()=>{dragging=true;};input.onpointerup=input.onpointercancel=()=>{dragging=false;};input.onblur=()=>{dragging=false;};
   input.oninput=()=>{const v=odSlider(param,+input.value,true);edit(param,v,true);output.textContent=odFmt(getValue(bridge.get().p,param))+(odUnits[param]?" "+odUnits[param]:"");input.setAttribute("aria-valuetext",output.textContent);};
   host.appendChild(input);
   const bounds=origins.surfaceBounds[param]||origins.bounds[param],range=document.createElement("small");range.textContent=odFmt(bounds[0])+" – "+odFmt(bounds[1])+(odLogKeys.has(param)?" · logarithmic spacing":"");host.appendChild(range);
  }
  const help=document.createElement("p");help.textContent=originsHelp[param]+(!isRelevant(p,param)?" This parameter is inactive for the current model.":"");host.appendChild(help);
 }
 function selectCluster(id,key){
  const c=odClusters.find(v=>v[0]===id);if(!c||dragging)return;
  const {p}=bridge.get();const k=key||c[4].find(k=>isRelevant(p,k));if(!k||!isRelevant(p,k))return;
  if(group===id&&param===k&&$("editor").childElementCount)return;
  group=id;param=k;buildEditor();
 }
 for(const c of root.querySelectorAll("[data-od-cluster]")){
  const id=c.dataset.odCluster,b=c.querySelector(".od-bubble");
  b.onclick=()=>selectCluster(id);b.onpointerenter=e=>{if(e.pointerType==="mouse"&&!$("editor").contains(document.activeElement)&&group!==id)selectCluster(id);};
  for(const x of c.querySelectorAll("[data-od-param]")){x.onclick=()=>selectCluster(id,x.dataset.odParam);x.onpointerenter=e=>{if(e.pointerType==="mouse"&&!$("editor").contains(document.activeElement))selectCluster(id,x.dataset.odParam);};}
 }
 $("reset").onclick=()=>{const p=origins.defaults(bridge.get().p.reaction);surface="top";bridge.change(p,origins.copy(p));buildEditor();};
 $("micro").onclick=()=>{const p=origins.defaults("ORR");p.mode="reactant";p.geometry="microdisk";p.radius=5;surface="top";$("quantity").value="foot";$("scale").value="linear";bridge.change(p,origins.copy(p));group="geometry";param="radius";buildEditor();};
 $("reference").onclick=()=>{const {p}=bridge.get();bridge.change(p,origins.copy(p),false);};
 $("motion").onclick=()=>{motion=!motion;$("motion").textContent=motion?"Pause motion":"Play motion";$("motion").setAttribute("aria-pressed",String(motion));bridge.repaint();};
 $("motion").textContent=motion?"Pause motion":"Play motion";$("motion").setAttribute("aria-pressed",String(motion));
 $("cursor").oninput=()=>bridge.cursor(+$("cursor").value);
 $("scale").onchange=$("quantity").onchange=()=>bridge.repaint();
 function plot(p,ref,data,baseData,eta){
  const quantity=$("quantity").value,log=$("scale").value==="log",key=quantity==="total"?"total":"I",norm=quantity==="foot"?"foot":"current";
  const values=rows=>rows.map(z=>origins.value(z,norm,key));
  const a=values(baseData),b=values(data);
  const tr=v=>!Number.isFinite(v)||log&&v<=0?null:log?Math.log10(v):v;
  const valid=[...a,...b].map(tr).filter(v=>v!==null);
  let min=log?(valid.length?Math.min(...valid):-5):0,max=valid.length?Math.max(...valid):1;
  if(max<=min)max=min+1;
  const L=70,R=410,T=12,B=137,X=i=>L+i/140*(R-L),Y=v=>B-(v-min)/(max-min)*(B-T);
  let h='<rect width="420" height="174" rx="5" fill="#fff"/><g fill="#233c35" font-family="system-ui,sans-serif" font-size="10">';
  if(finiteMode(p)||["inhibition","combined"].includes(p.mode)){
   for(let i=0;i<140;i++){const f=data[i].fraction;h+='<rect x="'+X(i)+'" y="'+T+'" width="'+((R-L)/140+.2)+'" height="'+(B-T)+'" fill="'+(f>=.9?"#e6f1e8":f<=.1?"#e3edf8":"#fbf0d9")+'"/>';}
  }
  for(let i=0;i<=4;i++){const v=min+(max-min)*i/4,y=Y(v);h+='<path d="M'+L+' '+y+'H'+R+'" stroke="#8c9b94" opacity=".24"/><text x="'+(L-4)+'" y="'+(y+3)+'" text-anchor="end">'+odFmt(log?10**v:v)+'</text>';}
  for(let i=0;i<=7;i++){const x=X(i*20);h+='<text x="'+x+'" y="151" text-anchor="middle">'+(i*100)+'</text>';}
  const path=vals=>{let d="",on=false;for(let i=0;i<vals.length;i++){const v=tr(vals[i]);if(v===null){on=false;continue;}d+=(on?"L":"M")+X(i).toFixed(2)+" "+Y(v).toFixed(2);on=true;}return d;};
  const idx=Math.round(eta/5),x=X(idx);
  h+='<path d="M'+L+' '+T+'V'+B+'H'+R+'" stroke="#52685c" fill="none"/><path d="'+path(a)+'" stroke="#2474c8" stroke-width="2.8" fill="none"/><path d="'+path(b)+'" stroke="#db681b" stroke-width="2.2" stroke-dasharray="5 3" fill="none"/><path d="M'+x+' '+T+'V'+B+'" stroke="#596b62" stroke-dasharray="2 3"/>';
  const y=tr(b[idx]);if(y!==null)h+='<circle cx="'+x+'" cy="'+Y(y)+'" r="3.3" fill="#db681b" stroke="white"/>';
  h+='<text x="240" y="168" text-anchor="middle">Driving overpotential η (mV)</text><text x="10" y="77" transform="rotate(-90 10 77)" text-anchor="middle">'+(quantity==="foot"?"j (mA/cm²)":quantity==="total"?"Total I (A)":"Faradaic I (A)")+'</text></g>';
  $("plot").innerHTML='<svg viewBox="0 0 420 174" role="img" aria-label="Reference and modified polarization response at selected potential">'+h+'</svg>';
 }
 function geometrySvg(p,z,offset,maxCandidates,maxCurrent){
  const w=Math.max(16,Math.min(49,31+8*Math.log10(p.radius/5))),cx=90,y=61;
  const kind=p.geometry,radial=["microdisk","nanodisk","recessed","hemisphere","sphere","supported","cylinder"].includes(kind);
  let h='<g transform="translate('+offset+' 0)"><rect x="1" y="1" width="178" height="140" rx="6" fill="#f3f8f4" stroke="#d7e4da"/>';
  const disk='<path d="M12 '+y+'H'+(cx-w)+'M'+(cx+w)+' '+y+'H168" stroke="#8b9b91" stroke-width="3"/><rect x="'+(cx-w)+'" y="'+(y-2)+'" width="'+(2*w)+'" height="4" fill="#43836d"/>';
  if(kind==="sphere")h+='<circle cx="'+cx+'" cy="40" r="'+Math.min(w,24)+'" fill="#b1cebf" stroke="#43836d"/>';
  else if(kind==="hemisphere"||kind==="supported")h+='<path d="M12 '+y+'H168" stroke="#8b9b91" stroke-width="2"/><path d="M'+(cx-w)+' '+y+'A'+w+' '+Math.min(w,32)+' 0 0 1 '+(cx+w)+' '+y+'Z" fill="#b1cebf" stroke="#43836d"/>';
  else if(kind==="cylinder"){const height=Math.max(4,Math.min(30,15*p.height/p.radius));h+='<path d="M12 '+y+'H168" stroke="#8b9b91" stroke-width="2"/><rect x="'+(cx-w)+'" y="'+(y-height)+'" width="'+(2*w)+'" height="'+height+'" fill="#b1cebf" stroke="#43836d"/>';}
  else if(kind==="recessed"){const depth=Math.max(3,Math.min(14,8*p.recess/p.radius));h+='<path d="M12 '+y+'H'+(cx-w)+'V'+(y+depth)+'H'+(cx+w)+'V'+y+'H168" fill="none" stroke="#8b9b91" stroke-width="2"/><rect x="'+(cx-w)+'" y="'+(y+depth-2)+'" width="'+(2*w)+'" height="4" fill="#43836d"/>';}
  else if(kind==="porous"){h+='<rect x="'+(cx-w)+'" y="44" width="'+2*w+'" height="17" rx="3" fill="#b1cebf" stroke="#43836d"/>';for(let i=0;i<5;i++)h+='<circle cx="'+(cx-w+(i+.5)*2*w/5)+'" cy="52" r="2.5" fill="#fff"/>';}
  else h+=disk;
  if(radial){for(const d of [8,17])h+='<path d="M'+Math.max(4,cx-w-d)+' 48Q90 '+Math.max(7,28-d)+' '+Math.min(176,cx+w+d)+' 48" stroke="#6ba6b7" fill="none" stroke-dasharray="3 3"/>';}
  else {const yy=kind==="rde"?28:Math.max(14,Math.min(43,38-5*Math.log10(p.delta/100)));h+='<path d="M18 '+yy+'H162" stroke="#6ba6b7" stroke-dasharray="4 3"/>';if(kind==="rde")h+='<path d="M60 14Q90 2 120 14l-7 -1m7 1 -4 -6" fill="none" stroke="#6ba6b7"/>';}
  if(z.cs!==null&&p.C>0&&z.I>0){const depletion=Math.max(0,Math.min(1,1-z.cs/p.C)),arrows=Math.max(1,Math.round(5*Math.sqrt(z.I/maxCurrent)));for(let i=0;i<arrows;i++){const x=20+(i+.5)*140/arrows;h+='<path class="od-reactant" style="--od-flow-delay:-'+i*.21+'s" d="M'+x+' 16v9m-3 -3 3 3 3 -3" fill="none" stroke="#438fa5" opacity="'+(.35+.65*depletion)+'"/>';}}
  h+='<text x="90" y="81" font-size="9" text-anchor="middle" fill="#385a49">2r = '+odFmt(2*p.radius)+' µm</text>';
  const counts=odCandidateCounts(p,z);
  for(let i=0;i<3;i++){
   const k=odSurfaceKeys[i],N=counts[i];if(N<=0)continue;
   const s=p[k],potentialActive=s.active*s.util*(s.activation?1/(1+Math.exp(-(z.eta-s.mid)/s.width)):1);
   const count=Math.max(1,Math.round(21*N/maxCandidates)),frac=Math.max(0,Math.min(1,z.populations[i]/N)),blocked=Math.min(1-frac,potentialActive*s.blocked),rate=odRealizedRate(p,z,i);
   h+='<text x="5" y="'+(97+i*16)+'" fill="#536c5e" font-size="8">'+["T","S","P"][i]+'</text>';
   for(let j=0;j<count;j++){
    const x=17+j*7.3,yy=94+i*16,f=(j+.5)/count,isActive=f<=frac,color=isActive?"#21845d":f<=frac+blocked?"#c55d40":"#a8b4ac";
    h+='<circle cx="'+x+'" cy="'+yy+'" r="2.8" fill="'+color+'"/>';
    if(isActive&&j%3===0&&rate>0){const duration=Math.max(.35,Math.min(7,2/Math.pow(Math.max(.01,rate/10),.35)));h+='<circle class="od-product" cx="'+x+'" cy="'+(yy-3)+'" r="1.9" fill="#2474c8" style="--od-duration:'+duration+'s;--od-delay:-'+j*.19+'s"/>';}
   }
  }
  h+='<text x="90" y="137" text-anchor="middle" font-size="8" fill="#385a49">Realized TOF '+odFmt(z.tof)+' s⁻¹</text></g>';
  return h;
 }
 function refresh(p,ref,data,baseData,eta){
  if(mode!=="discover"||!data.length)return;
  const i=Math.round(eta/5),a=baseData[i],b=data[i];
  $("cursor").value=String(eta);setText("eta-value",eta+" mV");
  setText("sites",ratio(a.sites,b.sites));setText("tof",ratio(a.intrinsicTOF,b.intrinsicTOF));setText("current",ratio(a.I,b.I));
  const regime=b.Ik===0?"No kinetic current":b.fraction>=.9?"Kinetic":b.fraction<=.1?"Strongly constrained":"Mixed";
  setText("regime",regime);
  plot(p,ref,data,baseData,eta);
  const max=Math.max(1e-30,...odCandidateCounts(p,b),...odCandidateCounts(ref,a)),maxCurrent=Math.max(a.I,b.I,1e-30);
  $("interface").innerHTML='<svg viewBox="0 0 364 157" role="img" aria-label="Reference and modified electrode cross sections and surface site populations"><g font-family="system-ui,sans-serif"><text x="90" y="10" fill="#2474c8" font-size="10" text-anchor="middle">Reference</text><text x="274" y="10" fill="#db681b" font-size="10" text-anchor="middle">Modified</text><g transform="translate(0 14)">'+geometrySvg(ref,a,0,max,maxCurrent)+geometrySvg(p,b,184,max,maxCurrent)+'</g></g></svg>';
  $("interface").classList.toggle("od-paused",!motion);
  const species=origins.reactions[p.reaction];
  const supply=b.cs!==null?" · surface "+species.reactant+" "+odFmt(b.cs)+" mM of "+odFmt(p.C)+" mM bulk · reactant supply capacity "+ratio(a.supply,b.supply):"";
  const buildup=b.cp===null?"":" · modeled surface "+species.product+" "+odFmt(b.cp)+" mM";
  const warning=p.mode==="kinetic"?" No transport ceiling imposed.":p.mode==="product-cap"?" Explicit product ceiling, not a universal OER plateau.":p.mode==="accumulation"?" Product buildup alone imposes no ceiling.":"";
  setText("insight",odGeometryNames[p.geometry]+" · "+p.reaction+" · "+regime+" at "+eta+" mV · I/Iₖ "+odFmt(b.fraction)+supply+buildup+". Quasi-steady synthetic current magnitude. "+warning+(p.geometry==="microdisk"||p.geometry==="nanodisk"?" Ideal steady radial conductance 4Dr; at fixed D and concentration, absolute supply scales with r and footprint-normalized supply with 1/r.":""));
 }
 return {open,refresh};
}
