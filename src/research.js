/* ElectroChem Atlas research workspace. Reserved new implementation; see RIGHTS.md.
   All numerical traces are synthetic unless imported by the user. No network or persistent experimental-data storage. */
const wsFields={
 area:["Geometric disk/electrode area (cm²)",.196,.01,2],
 scan:["Scan rate (V/s)",.1,.01,1],
 conc:["Bulk concentration (mM)",1,.1,10],
 diff:["Diffusivity (cm²/s)",1e-5,1e-7,1e-4],
 cap:["Areal capacitance (µF/cm²)",20,0,200],
 ru:["Uncompensated resistance (Ω)",20,0,500],
 rpm:["Rotation (rpm)",1600,100,3600],
 n:["Electron number",1,1,4,1],
 j0:["Kinetic magnitude at η=0 (mA/cm²)",.01,.001,1],
 frac:["Primary 2e fraction (%)",30,0,100],
 secondary:["Secondary peroxide reduction (%)",20,0,100],
 loss:["Chemical peroxide loss (%)",0,0,100],
 collection:["Collection fraction N",.25,.05,.6],
 recovery:["Ring detection recovery (%)",100,0,100],
 ringblank:["Extra anodic ring current (µA)",0,0,100],
 rs:["Series resistance (Ω)",10,0,1000],
 rct:["Charge-transfer resistance (Ω)",100,1,10000],
 cdl:["Capacitance (µF)",100,1,1000],
 step:["Potential step magnitude (V)",.1,.01,.5],
 time:["Duration (s)",2,.2,10],
 center:["Reference band position (cm⁻¹)",2000,1500,2500],
 shift:["Potential-dependent shift (cm⁻¹/V)",30,-100,100],
 width:["Gaussian FWHM (cm⁻¹)",30,5,100],
 potential:["Potential relative to formal potential (V)",.1,-.2,.2],
 amplitude:["Full-coverage peak absorbance",.02,.001,.1],
 baseline:["Linear baseline slope (absorbance/100 cm⁻¹)",0,-.01,.01],
 noise:["Synthetic noise amplitude (% of signal span)",0,0,5]
};
Object.assign(wsFields,{
 alphaC:["Cathodic transfer coefficient αc",.5,.2,.8],
 temperature:["Temperature (K)",298.15,273.15,333.15],
 thermalSpan:["Vertex magnitude |nF(E−E°′)/RT|",12,12,24],
 halfSteps:["Numerical intervals per half-cycle",600,300,1600,1],
 logK0:["log₁₀(k⁰ / (cm/s))",-2,-5,1],
 gamma:["Total immobilized redox coverage (nmol/cm²)",1,.01,10],
 logKs:["log₁₀(ks / (s⁻¹))",0,-3,4]
});
const wsExperiments=[
 {id:"cv",title:"Reversible solution CV",fields:["area","scan","conc","diff","n","cap","ru","noise"],lesson:"cv-method",model:"cv",axes:["Reported E−E°′ (V)","Current (mA)"],columns:["time_s","interfacial_E_V","reported_E_V","faradaic_mA","measured_mA"],scope:"Equal diffusivities, reversible Nernst boundary and planar semi-infinite transport. Charging is added as Cdl·v; reported potential is reconstructed as Eint + I Ru, not a self-consistent potentiostat simulation. Finite starting overpotential."},
 {id:"rde",title:"Rotating disk polarization",fields:["area","rpm","conc","diff","n","j0","ru","noise"],lesson:"rotation",model:"levich",axes:["Reported overpotential (V)","Disk current (mA)"],columns:["eta_interfacial_V","eta_reported_V","ideal_disk_mA","measured_disk_mA"],scope:"One irreversible cathodic Tafel branch (α=0.5, 298.15 K) combined with Levich transport, ν=0.01 cm²/s. The zero-overpotential prefactor is an extrapolation, not a net exchange current. No competing reactions."},
 {id:"rrde",title:"ORR rotating ring–disk experiment",fields:["area","rpm","conc","diff","frac","secondary","loss","collection","recovery","ringblank","noise"],lesson:"orr-balance",model:"rrde",axes:["Potential vs RHE (V)","Current (mA)"],columns:["E_RHE_V","disk_mA","ring_mA","ideal_disk_mA","ideal_ring_mA"],scope:"Illustrative logistic oxygen consumption relative to a Levich oxygen flux, fixed primary branch fraction and fixed secondary/loss fractions. Peroxide-derived ring signal includes a recovery factor and additive interfering current. O₂ recycling, residence-time distributions and catalyst-specific kinetics are omitted. Use measured blank and calibrated N in real RRDE."},
 {id:"eis",title:"Impedance experiment",fields:["rs","rct","cdl","noise"],lesson:"impedance",model:"eis",axes:["Re Z (Ω)","−Im Z (Ω)"],columns:["frequency_Hz","real_ohm","imag_ohm","ideal_real_ohm","ideal_imag_ohm"],scope:"Rs + (Rct ∥ Cdl), no diffusion or inductance. Real and imaginary components receive deterministic synthetic noise. The fitted circuit does not establish a unique mechanism."},
 {id:"chrono",title:"Potential-step transient",fields:["area","conc","diff","n","cap","ru","step","time","noise"],lesson:"chronoamperometry",model:"cottrell",axes:["Time (s)","Current (mA)"],columns:["time_s","faradaic_mA","charging_mA","measured_mA"],scope:"Ideal cathodic Cottrell current plus same-sign series-RC charging after an instantaneous potential step. No coupling between Faradaic and capacitive currents. Ru must be positive for the RC branch; a zero capacitance removes it."},
 {id:"ir",title:"Potential-dependent vibrational spectrum",fields:["center","shift","width","potential","amplitude","baseline","noise"],lesson:"infrared",model:"beer-lambert",axes:["Wavenumber (cm⁻¹)","Absorbance"],columns:["wavenumber_cm-1","reference_absorbance","sample_absorbance","difference_absorbance"],scope:"Synthetic Gaussian band whose amplitude follows a one-electron equilibrium occupancy and whose center shifts linearly with potential. This is not a molecular vibrational simulation or field calibration. IR selection rules, orientation, enhancement and overlapping bands are omitted."}
];
wsExperiments.push(
 {id:"cv-kinetic",title:"Quasi-reversible solution CV (diffusion + kinetics)",fields:["area","scan","conc","diff","n","alphaC","temperature","logK0","thermalSpan","halfSteps","cap","noise"],lesson:"cv-method",model:"cv",axes:["Interfacial E−E°′ (V)","Current (mA)"],columns:["time_s","interfacial_E_V","faradaic_mA","measured_mA","reversible_mA","surface_red_fraction","reversible_surface_red_fraction","faradaic_charge_C"],scope:"Planar semi-infinite equal-D Ox/Red, initially uniform equilibrium at positive vertex, one effective n-electron Butler–Volmer couple (αc cathodic). Implicit Abel product integration, constant flux within time bins, right-endpoint potential. No convection, migration, follow-up chemistry, interactions or uncompensated resistance. Additive ideal double-layer charging and deterministic noise affect only the synthetic measured trace. Wider vertices may be required to resolve slow peaks."},
 {id:"cv-surface-kinetic",title:"Finite-rate surface-confined CV",fields:["area","scan","gamma","n","alphaC","temperature","logKs","thermalSpan","halfSteps","cap","noise"],lesson:"cv-method",model:"surface-cv",axes:["Interfacial E−E°′ (V)","Current (mA)"],columns:["time_mid_s","interfacial_E_mid_V","faradaic_bin_mean_mA","measured_bin_mean_mA","reversible_bin_mean_mA","red_coverage_fraction_end","reversible_red_coverage_fraction_end","faradaic_charge_C_end","time_end_s"],scope:"Noninteracting immobilized Ox/Red, fixed total Γ, no soluble diffusion, initially equilibrated at positive vertex. One effective n-electron BV exchange step; ks in s⁻¹, not solution k⁰ in cm/s. Exponential integration of midpoint-frozen rates. Plot current as bin mean at midpoint potential, coverage and charge at bin end. Additive Cdl and deterministic noise only; no iR, lateral interactions, desorption or coupled chemistry."}
);
function wsIsKineticCV(id){return id==="cv-kinetic"||id==="cv-surface-kinetic";}
function wsKineticCV(id,p,exp){
 const surface=id==="cv-surface-kinetic",solve=surface?kineticSurfaceCV:kineticDiffusionCV;
 const finite=solve(p),rev=solve(p,true);
 const scale=Math.max(...finite.rows.map(r=>Math.abs(r[2]))),cap=p.cap*p.area*p.scan/1000;
 const rows=finite.rows.map((r,i)=>{
  const direction=surface?(i<p.halfSteps?-1:1):(i<=p.halfSteps?-1:1);
  return [r[0],r[1],r[2],r[2]+direction*cap+scale*p.noise/100*wsNoise(i),rev.rows[i][2],r[3],rev.rows[i][3],r[4],...(surface?[r[5]]:[])];
 });
 const pk=finite.peaks,peakText=pk.resolved?"Faradaic sampled peak separation "+(pk.separation*1000).toFixed(1)+" mV. Epc "+pk.cathodic[1].toFixed(4)+" V; Epa "+pk.anodic[1].toFixed(4)+" V.":"Both interior signed Faradaic peaks not resolved; peak separation withheld. Consider a wider vertex and finer grid.";
 const summary=(surface?"Dimensionless rate ks RT/(nFv) = "+finite.kappa.toPrecision(4)+". Full-conversion charge nFAΓ = "+(finite.capacity*1e6).toPrecision(5)+" µC. ":"Nicholson parameter ψ = "+finite.psi.toPrecision(4)+" (equal D); reversible Randles–Ševčík peak magnitude "+peak(p.scan,p.area,p.conc,p.diff,p.n,p.temperature).toPrecision(5)+" mA. ")+peakText+" Numerical Δt = "+finite.dt.toPrecision(4)+" s.";
 return {rows,points:rows.map(r=>[r[1],r[3]]),comparison:rows.map(r=>[r[1],r[4]]),summary,transfer:rows.map(r=>[r[0],r[1],r[3]]),mode:"cv",columns:exp.columns,axes:exp.axes};
}

// Phase C3–C7: original synthetic teaching experiments in the reserved research workspace.
// None of the example spectra or maps is a measurement or a material-specific prediction.
Object.assign(wsFields,{
 caSlope:["Anodic Tafel slope (mV/dec)",60,30,200],ccSlope:["Cathodic Tafel magnitude (mV/dec)",120,30,200],
 corrJ:["Corrosion current density at mixed potential (µA/cm²)",10,.1,1000],
 corrE:["Mixed potential (V, chosen reference)",-.25,-.6,.6],
 passive:["Illustrative anodic current cap (µA/cm²; 0 disables)",0,0,5000],
 molMass:["Dissolving metal molar mass (g/mol)",55.845,20,250],
 density:["Metal density (g/cm³)",7.87,1,25],
 radiusNm:["Nominal wetted radius (nm)",150,20,1000],
 activity:["Local activity contrast (%)",80,0,200],
 wetting:["Wetted-radius variation (%)",20,0,50],
 localJ:["Reference local current density (mA/cm²)",1,.01,100],
 tiltDeg:["Transition dipole angle to surface normal (deg)",25,0,90],
 opticalGain:["Illustrative intensity enhancement factor",3,1,20],
 polarLeak:["s-channel leakage fraction",.05,0,.4],
 bandRatio:["Second-state relative band strength",.7,0,2],
 ramanCenter:["Reference Raman shift (cm⁻¹)",550,200,1600],
 opticalC:["Total solution concentration (mM)",.1,.01,1],
 pathCm:["Optical path length (cm)",.2,.01,1],
 extinction:["Peak molar absorptivity (L mol⁻¹ cm⁻¹)",2000,100,10000],
 xpsDepth:["Overlayer thickness (nm)",2,0,10],xpsLambda:["Effective attenuation length (nm)",2, .5,5],
 emitAngle:["Emission angle from normal (deg)",35,0,75],
 chargeShift:["Common referencing/charging shift (eV)",.4,-2,2],
 xpsWidth:["Illustrative peak FWHM (eV)",1,.3,2],
 lattice:["Cubic lattice parameter (Å)",3.9,3,5],
 strainPct:["Uniform lattice strain (%)",.5,-3,3],
 crystSize:["Coherent domain size (nm)",20,5,100],
 instWidth:["Instrumental Gaussian FWHM (deg 2θ)",.12,.02,.5],
 edgeShift:["Synthetic edge shift (eV)",2,-5,5],
 edgeWidth:["Edge transition width (eV)",2,.5,5],
 whiteLine:["Relative white-line amplitude",.6,0,2],
 xasMix:["Second reference fraction (%)",35,0,100],
 shellR:["Single-shell distance (Å)",2.5,1.5,4],shellN:["Effective coordination number",6,1,12],shellSigma:["Debye–Waller variance (Å²)",.005,.001,.02],shellMfp:["Constant effective mean free path (Å)",8,3,20],
 flowMl:["Downstream optical-cell flow (mL/min)",1,.2,5],
 pulseI:["Applied anodic current during pulse (mA)",.5,.05,5],
 pulseTime:["Total observation time (s)",60,20,120],
 dissolvePct:["Anodic charge assigned to dissolution (%)",20,0,100],
 detectorTau:["Detector washout time constant (s)",4,.2,15],
 detectorRecovery:["Detector recovery (%)",85,0,100],
 initialFilm:["Initial rigid metal film mass (µg)",50,5,500]
});
const cRefs={
 corrosion:[["Stern–Geary scope and polarization resistance","https://www.nationalacademies.org/read/26686/chapter/9"]],
 seccm:[["SECCM practical tutorial","https://doi.org/10.1021/acsmeasuresciau.4c00091"]],
 atr:[["Complementary surface-enhanced IR and Raman spectroscopy","https://doi.org/10.1038/s41467-022-30262-2"]],
 pm:[["PM-IRRAS surface selection rules and molecular orientation","https://www.sciopen.com/article/10.61558/2993-074X.3528"]],
 uv:[["IUPAC Beer–Lambert law","https://goldbook.iupac.org/terms/view/B00626"]],
 xps:[["NIST practical XPS guide","https://doi.org/10.1116/1.5065501"]],
 xrd:[["IUCr Bragg law","https://dictionary.iucr.org/Bragg%27s_law"]],
 xas:[["Operando XAS guidelines","https://doi.org/10.1002/cmtd.202300027"]],
 sync:[["Electrochemistry–mass spectrometry review","https://doi.org/10.1002/celc.202000442"],["Sauerbrey rigid-film sensitivity","https://pmc.ncbi.nlm.nih.gov/articles/PMC9672453/"]]
};
const cExperiment=(id,title,fields,lesson,model,axes,columns,scope,method,refs)=>({id,title,fields:[...fields,"noise"],lesson,model,axes,columns,scope,method,refs});
const cExperiments=[
 cExperiment("corrosion","Mixed-potential corrosion and passivation",["caSlope","ccSlope","corrJ","corrE","passive","molMass","density","n"],"mixed-potential","mixed-tafel",["Potential (V, chosen reference)","Net current density (µA/cm²)"],["E_V","anodic_uA_cm2","cathodic_signed_uA_cm2","net_uA_cm2","measured_uA_cm2","active_reference_net_uA_cm2"],"Independent anodic and cathodic Tafel branches referenced to a specified active mixed potential. Optional hard anodic cap is a phenomenological sensitivity exercise, not a passive-film kinetic model or pitting prediction. Stern–Geary applies to the uncapped active branches. Uniform dissolution conversion assumes all anodic current is metal oxidation with stated electron number, density and molar mass.",null,cRefs.corrosion),
 cExperiment("seccm","SECCM local activity and wetting map",["radiusNm","activity","wetting","localJ"],"microscopy","microdisk",["Raster pixel index","Local current magnitude (pA)"],["pixel","x_um","y_um","intrinsic_j_mA_cm2","wetted_radius_nm","ideal_I_pA","measured_I_pA","constant_radius_I_pA"],"Synthetic 21 × 21 raster. Activity and wetting fields are separately prescribed, not calculated from a nanopipette transport model. Current = local geometric j × circular wetted area; no lateral diffusion, meniscus dynamics, topography feedback or double-barrel conductance model. Current contrast alone cannot identify intrinsic activity.","seccm",cRefs.seccm),
 cExperiment("atr-seiras","ATR-SEIRAS potential-dependent difference spectrum",["center","shift","width","potential","amplitude","tiltDeg","opticalGain","bandRatio"],"infrared","stark-tuning",["Wavenumber (cm⁻¹)","Illustrative absorbance"],["wavenumber_cm_1","reference","sample_ideal","sample_measured","difference"],"Two synthetic Gaussian surface bands with one-electron equilibrium occupancy, apparent linear tuning and cos² tilt weighting for a normal-field-dominated idealization. Enhancement is a user-defined multiplier, not an optical field calculation; no universal selection rule on rough films or molecular assignment is inferred.","atr-seiras",cRefs.atr),
 cExperiment("pm-irras","PM-IRRAS polarization and orientation",["center","shift","width","potential","amplitude","tiltDeg","polarLeak"],"infrared","stark-tuning",["Wavenumber (cm⁻¹)","Illustrative differential response"],["wavenumber_cm_1","p_channel","s_channel","p_minus_s_ideal","p_minus_s_measured","reference_p_minus_s"],"Idealized normal dipole sensitivity in p and adjustable s leakage. The shown p−s response is a linear teaching proxy, not the actual normalized PM signal, transfer function or calibration. No fitted orientation is established from intensity alone.","pm-irras",cRefs.pm),
 cExperiment("raman-sec","Raman spectroelectrochemistry",["ramanCenter","shift","width","potential","amplitude","bandRatio","opticalGain"],"spectroscopy","vibration-isotope",["Raman shift (cm⁻¹)","Illustrative Raman intensity (a.u.)"],["raman_shift_cm_1","reference_intensity","ideal_intensity","measured_intensity","difference"],"Two synthetic Gaussian Raman bands with independent state weights and apparent shifts; arbitrary intensity proportional to occupancy under fixed optical conditions. Raman probes polarizability changes, not IR dipole selection rules. Enhancement factor is illustrative; no Raman tensor, resonance or SERS electromagnetic calculation.","raman",cRefs.atr),
 cExperiment("uvvis-nir","UV–Vis/NIR redox spectroelectrochemistry",["potential","opticalC","pathCm","extinction","bandRatio"],"uvvis","beer-lambert",["Wavelength (nm)","Absorbance"],["wavelength_nm","reference_absorbance","ideal_absorbance","measured_absorbance","oxidized_fraction","reduced_fraction"],"Two homogeneous noninteracting soluble redox states, total concentration fixed, one-electron equilibrium occupancy at 298.15 K and arbitrary Gaussian extinction spectra near 480 and 950 nm. Beer–Lambert additive absorbance; no scattering, gradients, optical saturation correction or molecular assignments.","uvvis",cRefs.uv),
 cExperiment("xps-spectrum","XPS attenuation and energy referencing",["xpsDepth","xpsLambda","emitAngle","chargeShift","xpsWidth"],"xps","xps-attenuation",["Binding energy (eV)","Synthetic intensity (a.u.)"],["binding_energy_eV","uncoated_reference","substrate_component","overlayer_component","ideal_total","measured_total"],"Two fictional Gaussian singlets with a common energy shift, substrate attenuation exp(−d/(λ cosθ)), complementary overlayer proxy 1−attenuation, equal sensitivity in this toy model. Not a real-element spectrum, quantitative overlayer fit, spin-orbit model or chemical-state assignment; no inelastic background.","xps",cRefs.xps),
 cExperiment("xrd-pattern","FCC XRD strain and broadening",["lattice","strainPct","crystSize","instWidth"],"xrd","bragg",["2θ (deg)","Synthetic intensity (a.u.)"],["two_theta_deg","unstrained_reference","strained_ideal","measured_intensity"],"Cubic FCC allowed 111, 200, 220, 311, 222 reflections at Cu Kα nominal λ=1.5406 Å. Uniform lattice strain shifts d spacings; Scherrer size broadening plus Gaussian instrumental width in quadrature. Illustrative fixed reflection heights, no structure-factor intensity refinement, texture, Kα doublet or strain distribution.","xrd",cRefs.xrd),
 cExperiment("xas-edge","XAS normalized edge and reference mixing",["edgeShift","edgeWidth","whiteLine","xasMix"],"xas",null,["Energy relative to nominal edge (eV)","Normalized synthetic absorption"],["relative_energy_eV","reference_A","reference_B","ideal_mixture","measured_mixture"],"Phenomenological logistic absorption edge plus Gaussian white line for two fictional references. Linear mixing of normalized absorption assumes identical edge normalization and no self-absorption. Not ab initio XANES/EXAFS; no oxidation-state calibration, coordination number, bond-length fit or elemental identification.","xas",cRefs.xas),
 cExperiment("exafs-shell","EXAFS single-shell sensitivity",["shellR","shellN","shellSigma","shellMfp"],"xas",null,["k (Å⁻¹)","Illustrative χ(k)"],["k_A_inv","reference_chi","ideal_chi","measured_chi"],"Single-scattering-inspired one-shell expression with constant effective scattering amplitude, phase and mean free path. χ(k) scales as N/(kR²) exp(−2σ²k²−2R/λ) sin(2kR). Reference N=6, R=2.5 Å, σ²=0.005 Å², λ=8 Å. No element-specific scattering factors, multiple scattering, Fourier-transform fitting, or bond-length/coordination inference from real data.","xas",cRefs.xas),
 cExperiment("operando-sync","Synchronized current, EQCM, DEMS and ICP-MS",["area","pulseI","pulseTime","dissolvePct","detectorTau","detectorRecovery","initialFilm","molMass","n","flowMl","pathCm","extinction"],"eqcm-method","eqcm",["Time (s)","Current (mA)"],["time_end_s","current_ideal_mA","current_measured_mA","dissolution_current_mA","OER_current_mA","charge_C","metal_lost_ug","O2_formed_nmol","EQCM_normalized_shift_Hz","ICP_detected_rate_ng_s","DEMS_detected_rate_nmol_s","ICP_recovered_ng","DEMS_recovered_nmol","ICP_pending_ng","DEMS_pending_nmol","downstream_optical_absorbance"],"Prescribed anodic pulse with charge partition between metal dissolution and four-electron OER. Thin rigid uniform film; no other mass exchange. Ideal Sauerbrey response with nominal 17.7 ng cm⁻² Hz⁻¹. First-order detector residence/response and fixed recovery; rates are bin averages, cumulative inventories at bin ends. An optional fictional downstream optical absorbance is computed from recovered metal flux at a stated flow and absorptivity; this is a homogeneous Beer–Lambert proxy, not a metal-specific spectrum. No real instrument calibration, gas fragmentation, simultaneous hardware feasibility or catalyst kinetics is implied.","dems",cRefs.sync)
];
wsExperiments.push(...cExperiments);
function cIsExperiment(id){return cExperiments.some(e=>e.id===id);}
function cGaussian(x,c,w){return Math.exp(-4*Math.LN2*((x-c)/w)**2);}
function cFraction(E){return 1/(1+Math.exp(F*E/(R*298.15)));}
function cCorrosion(p){
 const ja=E=>p.corrJ*10**((E-p.corrE)*1000/p.caSlope),jc=E=>-p.corrJ*10**(-(E-p.corrE)*1000/p.ccSlope),an=E=>p.passive?Math.min(ja(E),p.passive):ja(E);
 let lo=p.corrE-2,hi=p.corrE+2;
 for(let i=0;i<80;i++){const m=(lo+hi)/2;if(an(m)+jc(m)>0)hi=m;else lo=m;}
 const E=(lo+hi)/2,j=an(E),B=(p.caSlope*p.ccSlope)/(Math.LN10*(p.caSlope+p.ccSlope))*1e-3;
 const rate=j*1e-6*p.molMass/(p.n*F*p.density)*10*365.25*86400;
 return {ja,jc,an,E,j,B,Rp:B/(p.corrJ*1e-6),rate};
}
function cLocal(p,x,y){
 const intrinsic=p.localJ*(1+p.activity/100*Math.exp(-((x-.65)**2+(y-.45)**2)/.045));
 const radius=p.radiusNm*(1+p.wetting/100*Math.sin(2*Math.PI*x)*Math.cos(2*Math.PI*y));
 return {intrinsic,radius,I:intrinsic*Math.PI*(radius*1e-7)**2*1e9,ref:intrinsic*Math.PI*(p.radiusNm*1e-7)**2*1e9};
}
function cOptical(id,p,x,E){
 const red=cFraction(E),ox=1-red,g=cGaussian,theta=p.tiltDeg*Math.PI/180;
 if(id==="atr-seiras")return p.amplitude*p.opticalGain*Math.cos(theta)**2*(red*g(x,p.center+p.shift*E,p.width)+p.bandRatio*ox*g(x,p.center-65+p.shift*E,p.width));
 if(id==="pm-irras"){
  const band=p.amplitude*red*g(x,p.center+p.shift*E,p.width);
  return [band*Math.cos(theta)**2,band*p.polarLeak*Math.sin(theta)**2];
 }
 if(id==="raman-sec")return p.amplitude*p.opticalGain*(red*g(x,p.ramanCenter+p.shift*E,p.width)+p.bandRatio*ox*g(x,p.ramanCenter+70+p.shift*E,p.width));
 return p.opticalC*1e-3*p.pathCm*p.extinction*(ox*g(x,480,100)+p.bandRatio*red*g(x,950,180));
}
function cOpticalX(id,p){return id==="uvvis-nir"?wsLin(350,1200,426):id==="raman-sec"?wsLin(p.ramanCenter-180,p.ramanCenter+180,361):wsLin(p.center-180,p.center+180,361);}
function cXrdPeaks(p,strain){
 return [3,4,8,11,12].map((h,i)=>{
  const d=p.lattice*(1+strain/100)/Math.sqrt(h),s=1.5406/(2*d);
  if(s>=1)return null;
  const t=Math.asin(s),width=Math.hypot(p.instWidth,.9*.15406/(p.crystSize*Math.cos(t))*180/Math.PI);
  return {angle:2*t*180/Math.PI,width,height:[1,.5,.32,.25,.12][i]};
 }).filter(Boolean);
}
function cDetector(state,input,dt,tau){
 const a=-Math.expm1(-dt/tau),newState=state*(1-a)+input*tau*a;
 // Output is mass-balanced bin average (input is already recovery-adjusted).
 return {state:newState,output:(state+input*dt-newState)/dt};
}
function cSync(p){
 const N=400,dt=p.pulseTime/N,rec=p.detectorRecovery/100;
 let Q=0,m=0,o=0,im=0,io=0,icp=0,dems=0;
 const rows=[];
 for(let i=0;i<N;i++){
  const t=(i+1)*dt,u=i>=N/4&&i<N/2?p.pulseI:0,jd=u*p.dissolvePct/100,jg=u-jd;
  const massRate=jd*1e-3/(p.n*F)*p.molMass*1e9,gasRate=jg*1e-3/(4*F)*1e9;
  Q+=u*dt/1000;m+=massRate*dt/1000;o+=gasRate*dt;
  if(m>p.initialFilm+1e-9)throw Error("Prescribed dissolution exceeds initial film inventory; reduce current, pulse duration or dissolution fraction, or increase film mass.");
  const a=cDetector(im,massRate*rec,dt,p.detectorTau),b=cDetector(io,gasRate*rec,dt,p.detectorTau);
  im=a.state;io=b.state;icp+=a.output*dt;dems+=b.output*dt;
  const cMolL=a.output*1e-9/p.molMass/(p.flowMl/60000),abs=p.extinction*p.pathCm*cMolL;
  rows.push([t,u,u+p.pulseI*p.noise/100*wsNoise(i),jd,jg,Q,m,o,m*1000/(p.area*17.7),a.output,b.output,icp,dems,im,io,abs]);
 }
 return rows;
}
function cSim(id,p,exp){
 let rows,primary,reference,summary,diagnostics={};
 const noisy=(v,scale,i)=>v+scale*p.noise/100*wsNoise(i);
 if(id==="corrosion"){
  const a=cCorrosion(p),x=wsLin(p.corrE-.18,p.corrE+.18,361),scale=p.corrJ;
  rows=x.map((E,i)=>{const j=a.an(E)+a.jc(E);return [E,a.an(E),a.jc(E),j,noisy(j,scale,i),a.ja(E)+a.jc(E)];});
  primary=4;reference=5;diagnostics={corrosion:a};
  summary="Mixed potential "+a.E.toFixed(4)+" V; anodic partial current "+a.j.toPrecision(4)+" µA/cm². Conditional uniform dissolution "+a.rate.toPrecision(4)+" mm/year. "+(p.passive?"Anodic cap enabled; active Stern–Geary reference only.":"Active Stern–Geary Rp = "+a.Rp.toPrecision(4)+" Ω cm².");
 }else if(id==="seccm"){
  rows=Array.from({length:441},(_,i)=>{const x=i%21/20,y=Math.floor(i/21)/20,a=cLocal(p,x,y);return [i,x,y,a.intrinsic,a.radius,a.I,noisy(a.I,cLocal(p,0,0).I,i),a.ref];});
  primary=6;reference=7;summary="441 synthetic contact positions over 1 × 1 µm. Radius changes quadratically affect geometric current; compare apparent current and prescribed intrinsic activity.";
 }else if(["atr-seiras","pm-irras","raman-sec","uvvis-nir"].includes(id)){
  const x=cOpticalX(id,p),pm=id==="pm-irras",uv=id==="uvvis-nir",scale=uv?p.opticalC*1e-3*p.pathCm*p.extinction:p.amplitude*(p.opticalGain||1);
  rows=x.map((v,i)=>{const a=cOptical(id,p,v,p.potential),b=cOptical(id,p,v,0);
   if(pm){const d=a[0]-a[1];return [v,a[0],a[1],d,noisy(d,scale,i),b[0]-b[1]];}
   const m=noisy(a,scale,i);return uv?[v,b,a,m,1-cFraction(p.potential),cFraction(p.potential)]:[v,b,a,m,m-b];});
  primary=pm?4:3;reference=pm?5:1;summary="Equilibrium reduced fraction "+cFraction(p.potential).toFixed(4)+" at selected potential; dashed reference at E−E°′ = 0 V. All band positions and strengths are fictional.";
 }else if(id==="xps-spectrum"){
  const att=Math.exp(-p.xpsDepth/(p.xpsLambda*Math.cos(p.emitAngle*Math.PI/180)));
  rows=wsLin(68,86,361).map((x,i)=>{const ref=cGaussian(x,72,p.xpsWidth),a=att*cGaussian(x,72+p.chargeShift,p.xpsWidth),b=(1-att)*cGaussian(x,77+p.chargeShift,p.xpsWidth),v=a+b;return [x,ref,a,b,v,noisy(v,1,i)];});
  primary=5;reference=1;summary="Substrate attenuation I/I₀ = "+att.toFixed(4)+". Common energy-reference shift "+p.chargeShift.toFixed(2)+" eV is not a chemical shift.";
 }else if(id==="xrd-pattern"){
  const a=cXrdPeaks(p,0),b=cXrdPeaks(p,p.strainPct),int=(x,peaks)=>peaks.reduce((s,k)=>s+k.height*cGaussian(x,k.angle,k.width),0);
  const xGrid=[...new Set([...wsLin(20,155,801),...a.concat(b).flatMap(k=>wsLin(k.angle-3*k.width,k.angle+3*k.width,41)).filter(x=>x>=20&&x<=155)])].sort((a,b)=>a-b);
  rows=xGrid.map((x,i)=>{const v=int(x,b);return[x,int(x,a),v,noisy(v,1,i)];});
  primary=3;reference=1;summary="First FCC reflection: "+b[0].angle.toFixed(3)+"° 2θ; FWHM "+b[0].width.toFixed(3)+"°. Positions follow Bragg law; heights are illustrative.";
 }else if(id==="xas-edge"){
  const edge=(x,s)=>1/(1+Math.exp(-(x-s)/p.edgeWidth))+p.whiteLine*cGaussian(x,s+6,5);
  rows=wsLin(-25,65,451).map((x,i)=>{const a=edge(x,0),b=edge(x,p.edgeShift),fraction=p.xasMix/100,v=a*(1-fraction)+b*fraction;return [x,a,b,v,noisy(v,1+p.whiteLine,i)];});
  primary=4;reference=1;summary="Prescribed mixture: "+p.xasMix+"% reference B; edge shift is a fictional input, not an oxidation-state estimate.";
 }else if(id==="exafs-shell"){
  const chi=(k,N,d,s,l)=>.5*N/(k*d*d)*Math.exp(-2*s*k*k-2*d/l)*Math.sin(2*k*d);
  rows=wsLin(2,14,481).map((k,i)=>{const a=chi(k,6,2.5,.005,8),v=chi(k,p.shellN,p.shellR,p.shellSigma,p.shellMfp);return[k,a,v,noisy(v,1,i)];});
  primary=3;reference=1;summary="Illustrative one-shell oscillation: distance changes phase, disorder damps high-k amplitude, and coordination scales amplitude; these effects are not unique fitting constraints.";
 }else if(id==="operando-sync"){
  rows=cSync(p);primary=2;reference=1;
  const a=rows.at(-1),q=a[5],closed=F*(p.n*a[6]*1e-6/p.molMass+4*a[7]*1e-9);
  summary="Anodic charge "+(q*1e3).toFixed(3)+" mC; metal lost "+a[6].toFixed(3)+" µg; O₂ formed "+a[7].toFixed(3)+" nmol. Faradaic model closure "+(100*closed/q).toFixed(4)+"%. Finite detector washout leaves pending inventory.";
 }else throw Error("Unknown Phase C experiment");
 if(rows.some(r=>r.length!==exp.columns.length||r.some(v=>!Number.isFinite(v))))throw Error("Nonfinite or inconsistent synthetic data");
 const points=rows.map(r=>[r[0],r[primary]]),comparison=rows.map(r=>[r[0],r[reference]]);
 return {rows,points,comparison,summary,transfer:rows.map(r=>[r[0],r[primary],r[reference]]),mode:"overlay",columns:exp.columns,axes:exp.axes,diagnostics};
}
function cMap(values,title,unit,w=21,h=21){
 const lo=Math.min(...values),hi=Math.max(...values),span=hi-lo||1;
 const cells=values.map((v,i)=>{const q=(v-lo)/span,fill="hsl("+(220-185*q).toFixed(1)+" 66% "+(32+27*q).toFixed(1)+"%)";return '<rect x="'+(28+i%w*250/w)+'" y="'+(22+Math.floor(i/w)*220/h)+'" width="'+(250/w+.2)+'" height="'+(220/h+.2)+'" fill="'+fill+'"><title>'+esc(v.toPrecision(4)+" "+unit)+'</title></rect>';}).join("");
 return '<svg class="c-map" viewBox="0 0 310 280" role="img" aria-label="'+esc(title+"; low "+lo.toPrecision(3)+" high "+hi.toPrecision(3)+" "+unit)+'"><title>'+esc(title)+'</title><rect width="310" height="280" rx="8" fill="#f7faf8"/>'+cells+'<g font-size="10" fill="#20362b"><text x="28" y="13">'+esc(title)+'</text><text x="28" y="258">min '+lo.toPrecision(3)+'</text><text x="278" y="258" text-anchor="end">max '+hi.toPrecision(3)+'</text><text x="153" y="273" text-anchor="middle">'+esc(unit+" · independent color scale")+'</text></g></svg>';
}
function cDiagnostics(exp,p,r){
 const id=exp.id,rows=r.rows,plot=(x,a,b=null,ax=exp.axes)=>wsPlot(rows.map(v=>[v[x],v[a]]),ax,b===null?null:rows.map(v=>[v[x],v[b]]));
 let h="";
 if(id==="corrosion"){
  h='<h3>Evans diagram (partial current magnitudes)</h3>'+wsPlot(rows.map(v=>[Math.log10(v[1]),v[0]]),["log₁₀ |j| (µA/cm²)","Potential (V)"],rows.map(v=>[Math.log10(-v[2]),v[0]]))+'<p class="model-scope">Solid anodic; dashed cathodic. Their intersection defines the mixed potential. Zero net current does not imply zero dissolution.</p>';
 }else if(id==="seccm"){
  h='<h3>Spatial contrast</h3><div class="c-map-grid">'+cMap(rows.map(v=>v[6]),"Apparent current","pA")+cMap(rows.map(v=>v[3]),"Prescribed local activity","mA/cm²")+cMap(rows.map(v=>v[4]),"Wetted radius","nm")+'</div><p class="model-scope">Raster left to right; first row at top. Each panel has its own numerical color scale. The full coordinate/current/area dataset is in CSV.</p>';
 }else if(["atr-seiras","pm-irras","raman-sec","uvvis-nir"].includes(id)){
  const pm=id==="pm-irras",uv=id==="uvvis-nir";
  h=pm?'<h3>Separate polarization channels</h3>'+plot(0,1,2,["Wavenumber (cm⁻¹)","Illustrative intensity"]):'<h3>Sample minus reference</h3>'+wsPlot(rows.map(v=>[v[0],v[3]-v[1]]),[exp.axes[0],uv?"Δ absorbance":"Difference (model units)"]);
  const xs=cOpticalX(id,p).filter((_,i)=>i%8===0),es=wsLin(-.2,.2,21),val=es.flatMap(E=>xs.map(x=>{const a=cOptical(id,p,x,E);return pm?a[0]-a[1]:a;}));
  h+='<h3>Potential-dependent ideal spectral map</h3>'+cMap(val,"E − E°′: −0.2 V (top) to +0.2 V (bottom)","model signal",xs.length,es.length)+'<p class="model-scope">Horizontal axis: '+esc(exp.axes[0])+' from '+xs[0].toFixed(0)+' to '+xs.at(-1).toFixed(0)+'. This noiseless overview is not part of the selected-potential CSV; export the map separately.</p><button type="button" id="c-map-export">Export spectral map CSV</button>';
 }else if(id==="xps-spectrum")h='<h3>Model components</h3>'+plot(0,2,3,["Binding energy (eV)","Intensity (a.u.)"])+'<p class="model-scope">Solid substrate, dashed overlayer; equal-sensitivity toy components.</p>';
 else if(id==="xas-edge")h='<h3>Reference spectra used for mixing</h3>'+plot(0,1,2,exp.axes);
 else if(id==="operando-sync"){
  h='<h3>Faradaic partial currents</h3>'+plot(0,3,4,["Time (s)","Current (mA)"])+'<p class="model-scope">Solid dissolution; dashed OER.</p><h3>EQCM · normalized frequency shift</h3>'+plot(0,8,null,["Time (s)","Δf/n (Hz)"])+'<h3>ICP-MS · recovered metal flux</h3>'+plot(0,9,null,["Time (s)","Detected metal (ng/s)"])+'<h3>DEMS · recovered O₂ flux</h3>'+plot(0,10,null,["Time (s)","Detected O₂ (nmol/s)"])+'<h3>Downstream optical absorbance proxy</h3>'+plot(0,15,null,["Time (s)","Absorbance"])+'<h3>Integrated charge and detector inventory</h3>'+plot(0,5,null,["Time (s)","Anodic charge (C)"])+'<p class="model-scope">Remaining detector inventory is exported, not silently counted as recovered product. The ideal channels share the same simulated clock; real synchronized instrumentation needs independently calibrated time response.</p>';
 }
 return h;
}
function cSpectralMapExport(id,p){
 const keys=Object.keys(p),rows=wsLin(-.2,.2,21).flatMap(E=>cOpticalX(id,p).map(x=>{const a=cOptical(id,p,x,E);return [E,x,Array.isArray(a)?a[0]-a[1]:a];}));
 return wsCSV(["E_relative_V",id==="uvvis-nir"?"wavelength_nm":"wavenumber_cm_1","ideal_signal",...keys.map(k=>"parameter_"+k)],rows.map(r=>[...r,...keys.map(k=>p[k])]));
}
const cCases=[
 {id:"corrosion",title:"Open circuit is not zero corrosion",changes:{passive:3},question:"At the mixed potential, does zero net current establish zero metal dissolution?",choices:["Yes, because net current is zero.","No, anodic and cathodic partial currents can cancel."],answer:1,explain:"Mixed potential balances opposing partial currents; the dissolution rate is conditional on the anodic metal-oxidation fraction."},
 {id:"seccm",title:"Separate wetting from activity",changes:{activity:0,wetting:40},question:"Can a nonuniform current map establish heterogeneous intrinsic activity?",choices:["Yes, every high-current pixel is more active.","No, variable wetted area alone produces contrast."],answer:1,explain:"Compare calibrated footprint and current density with morphology; the model here has uniform intrinsic activity."},
 {id:"atr-seiras",title:"Orientation versus surface population",changes:{tiltDeg:75},question:"Does a smaller band necessarily imply lower coverage?",choices:["No, orientation and optical response also change intensity.","Yes, all IR intensities directly report coverage."],answer:0,explain:"Normal dipole weighting changes the signal without changing occupancy. Independent optical and surface controls are required."},
 {id:"xps-spectrum",title:"Charging versus chemical shift",changes:{chargeShift:1.5},question:"Do common shifts in both peaks prove chemical transformation?",choices:["Yes, any peak shift proves a new chemical state.","No, common referencing or charging can shift both."],answer:1,explain:"Check energy reference and charging controls before assigning chemical states."},
 {id:"operando-sync",title:"Detector recovery and Faradaic closure",changes:{detectorTau:12,detectorRecovery:65},question:"Does incomplete recovered O₂ necessarily mean poor OER selectivity?",choices:["No, delay and incomplete recovery reduce collected signal.","Yes, measured gas always equals generated gas."],answer:0,explain:"Compare charge, formed product, recovered inventory and remaining detector inventory; calibration and blanks are required."}
];
function cCaseMarkup(){return '<details class="c-training"><summary>Guided virtual experiments</summary><p>Load a synthetic scenario, inspect the curves and choose an interpretation. Export or transfer the same trace to the research workspace.</p><label>Scenario<select id="c-case">'+cCases.map((v,i)=>'<option value="'+i+'">'+esc(v.title)+'</option>').join("")+'</select></label><button type="button" id="c-case-load">Load scenario</button><div id="c-case-question" aria-live="polite"></div></details>';}

function wsDefaults(exp){return Object.fromEntries(exp.fields.map(k=>[k,wsFields[k][1]]));}
function wsValidate(exp,p){for(const k of exp.fields){const [, ,lo,hi,step]=wsFields[k];if(!Number.isFinite(p[k])||p[k]<lo||p[k]>hi||(step===1&&!Number.isInteger(p[k])))throw Error("Check "+wsFields[k][0]+": allowed "+lo+" to "+hi);}}
function wsLin(a,b,n=201){return Array.from({length:n},(_,i)=>a+(b-a)*i/(n-1));}
function wsNoise(i,channel=0){return .67*Math.sin(i*12.9898+channel*31.7)+.33*Math.sin(i*2.176+channel*9.1);}
function wsSim(id,p){
 const exp=wsExperiments.find(x=>x.id===id);if(!exp)throw Error("Unknown experiment");wsValidate(exp,p);
 if(wsIsKineticCV(id))return wsKineticCV(id,p,exp);
 if(cIsExperiment(id))return cSim(id,p,exp);
 let rows,points,comparison,summary,transfer,mode,columns=exp.columns;
 if(id==="cv"){
  const raw=reversibleSweep(p.scan,p.area,p.conc,p.diff,p.n,298.15,250);
  const span=Math.max(...raw.map(r=>Math.abs(r[2]))),q=p.cap*p.area*p.scan/1000;
  rows=raw.map(([t,e,i],k)=>{const dir=k<=250?-1:1,meas=i+dir*q+span*p.noise/100*wsNoise(k);return[t,e,e+meas*p.ru/1000,i,meas];});
  points=rows.map(r=>[r[2],r[4]]);comparison=rows.map(r=>[r[1],r[3]]);
  summary="Ideal peak-current magnitude (Randles–Ševčík): "+peak(p.scan,p.area,p.conc,p.diff,p.n,298.15).toPrecision(4)+" mA. The forward scan is cathodic.";
  transfer=rows.map(r=>[r[0],r[2],r[4]]);mode="cv";
 }else if(id==="rde"){
  const jl=levich(p.rpm,p.n,p.diff,.01,p.conc),scale=jl*p.area;
  rows=wsLin(.0,-.65).map((eta,k)=>{const jk=p.j0*Math.exp(-.5*F*eta/(R*298.15)),ideal=-p.area/(1/jk+1/jl),meas=ideal+scale*p.noise/100*wsNoise(k);return[eta,eta+meas*p.ru/1000,ideal,meas];});
  points=rows.map(r=>[r[1],r[3]]);comparison=rows.map(r=>[r[0],r[2]]);
  summary="Levich limiting current magnitude: "+scale.toPrecision(4)+" mA at "+p.rpm+" rpm. Compare the reconstructed reported and ideal interfacial curves.";
  // The trace is mixed kinetic/transport response, not automatically a valid Tafel region.
  transfer=rows.map(r=>[r[1],r[3]]);mode="tafel";
 }else if(id==="rrde"){
  const oxygen=levich(p.rpm,1,p.diff,.01,p.conc)*p.area,frac=p.frac/100,sec=p.secondary/100,loss=p.loss/100;
  const n=4*(1-frac)+2*frac+2*frac*sec,escaped=frac*(1-sec)*(1-loss);
  rows=wsLin(1.05,.15).map((E,k)=>{const rate=1/(1+Math.exp((E-.77)/.055)),disk=-oxygen*rate*n,ring=oxygen*rate*2*escaped*p.collection;
   return[E,disk+oxygen*4*p.noise/100*wsNoise(k),ring*p.recovery/100+p.ringblank/1000+oxygen*4*p.collection*p.noise/100*wsNoise(k,1),disk,ring];});
  points=rows.map(r=>[r[0],r[1]]);comparison=rows.map(r=>[r[0],r[2]]);
  summary="Primary 2e branch "+p.frac+"%; escaped peroxide per consumed O₂ "+(100*escaped).toFixed(2)+"%. Disk electron demand "+n.toFixed(3)+" per consumed O₂; ring recovery "+p.recovery+"%. Chemical loss breaks the simple two-product balance.";
  transfer=rows.map(r=>r.slice(0,3));mode="rrde";
 }else if(id==="eis"){
  rows=wsLin(5,-2,81).map((log,k)=>{const f=10**log,[re,im]=impedance(f,p.rs,p.rct,p.cdl,"Rs + (R ∥ C)"),noise=p.rct*p.noise/100;return[f,re+noise*wsNoise(k),im+noise*wsNoise(k,1),re,im];});
  points=rows.map(r=>[r[1],-r[2]]);comparison=rows.map(r=>[r[3],-r[4]]);
  summary="Ideal characteristic frequency: "+(1/(2*Math.PI*p.rct*p.cdl*1e-6)).toPrecision(4)+" Hz.";
  transfer=rows.map(r=>r.slice(0,3));mode="eis";
 }else if(id==="chrono"){
  if(p.cap>0&&p.ru===0)throw Error("Use positive Ru for a finite RC transient, or set capacitance to zero.");
  const tau=p.ru*p.cap*p.area*1e-6,ts=wsLin(Math.log10(.001),Math.log10(p.time),201).map(x=>10**x);
  const span=cottrell(ts[0],p.area,p.conc,p.diff,p.n)+(tau?p.step/p.ru*1000:0);
  rows=ts.map((t,k)=>{let far=-cottrell(t,p.area,p.conc,p.diff,p.n),charge=tau?-p.step/p.ru*1000*Math.exp(-t/tau):0;return[t,far,charge,far+charge+span*p.noise/100*wsNoise(k)];});
  points=rows.map(r=>[r[0],r[3]]);comparison=rows.map(r=>[r[0],r[1]]);
  summary="RC time constant: "+tau.toPrecision(4)+" s. The ideal t⁻½ term is a reference, not a fit to the combined trace.";
  transfer=rows.map(r=>[r[0],r[3]]);mode="chrono";
 }else{
  const gauss=(x,c)=>Math.exp(-4*Math.LN2*((x-c)/p.width)**2);
  const coverage=1/(1+Math.exp(-F*p.potential/(R*298.15)));
  rows=wsLin(p.center-180,p.center+180,361).map((x,k)=>{const ref=.5*p.amplitude*gauss(x,p.center),sample=coverage*p.amplitude*gauss(x,p.center+p.shift*p.potential)+p.baseline*(x-p.center)/100+p.amplitude*p.noise/100*wsNoise(k);return[x,ref,sample,sample-ref];});
  points=rows.map(r=>[r[0],r[2]]);comparison=rows.map(r=>[r[0],r[1]]);
  summary="Model occupancy: "+coverage.toFixed(3)+". Band-center shift: "+(p.shift*p.potential).toFixed(2)+" cm⁻¹.";
  transfer=rows.map(r=>r.slice(0,3));mode="spectra";
 }
 if(rows.some(r=>r.some(x=>!Number.isFinite(x))))throw Error("Nonfinite prediction; check parameters.");
 return {rows,points,comparison,summary,transfer,mode,columns,axes:exp.axes};
}
function wsCSV(headers,rows){return headers.join(",")+"\n"+rows.map(r=>r.map((x,i)=>headers.at(-1)==="valid_1"&&r.at(-1)===0&&(i===5||i===6)?"":Object.is(x,-0)?"-0":String(x)).join(",")).join("\n");}
function wsDownload(name,body,type="text/csv"){const a=document.createElement("a"),u=URL.createObjectURL(new Blob([body],{type}));a.href=u;a.download=name;a.hidden=true;document.body.appendChild(a);try{a.click();}finally{a.remove();setTimeout(()=>URL.revokeObjectURL(u),60000);}}
function wsTable(headers,rows,limit=8){return '<div class="tablewrap"><table><thead><tr>'+headers.map(x=>'<th>'+esc(x)+'</th>').join("")+'</tr></thead><tbody>'+rows.slice(0,limit).map(r=>'<tr>'+r.map(x=>'<td>'+esc(Number(x).toPrecision(5))+'</td>').join("")+'</tr>').join("")+'</tbody></table></div>';}
function wsPlot(points,axes,comparison=null,domains={}){
 // Conventional two-product RRDE estimates have meaningful fixed physical scales.
 const yDomain=domains.yDomain??(axes[1]==="Apparent n"?[2,4]:axes[1]==="Apparent peroxide (%)"?[0,100]:null);
 return graph({points:wsSample(points),axes,yDomain,xDomain:domains.xDomain??null,scatter:domains.scatter??false},comparison?{points:wsSample(comparison)}:null);
}
function wsSample(p){const step=Math.max(1,Math.ceil(p.length/1500));return p.filter((_,i)=>i%step===0||i===p.length-1);}
// Original Atlas cell artwork, 2026. Reserved new schematic expression; see RIGHTS.md.
// Conceptual cross-sections, not assembly diagrams or instrument-specific optical layouts.
function cSyncFigure(){
 const text=(x,y,t)=>'<text x="'+x+'" y="'+y+'" font-size="12" text-anchor="middle" fill="#20362b">'+esc(t)+'</text>';
 const rect=(x,y,w,h,t)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="8" fill="#e1ece7" stroke="#79948a"/>'+text(x+w/2,y+h/2+4,t);
 return '<svg class="ws-cell" viewBox="0 0 480 380" role="img" aria-label="Conceptual synchronized current, EQCM, liquid and gas detector channels"><title>Synchronized synthetic channels</title><rect width="480" height="380" rx="8" fill="#f7faf8"/><g font-family="system-ui,sans-serif">'+rect(125,20,230,50,"Potentiostat / common clock")+rect(132,112,216,68,"Electrochemical cell / EQCM")+rect(20,236,132,48,"Liquid detector")+rect(174,236,132,48,"Optical proxy")+rect(328,236,132,48,"Gas detector")+'<g stroke="#39775e" stroke-width="2.5" fill="none"><path d="M240 70V112M180 180V207H86V236M240 180V236M300 180V207H394V236M86 284V316H240M240 284V316M394 284V316H240"/></g>'+rect(125,316,230,42,"Aligned synthetic dataset")+text(240,198,"separate ideal response channels")+'</g></svg>';
}
function wsCell(id,p){
 const newer=cExperiments.find(e=>e.id===id);if(id==="operando-sync")return cSyncFigure();if(newer&&newer.method){const methods=typeof libMethods!=="undefined"?libMethods:[];const m=methods.find(v=>v[0]===newer.method);if(m)return libMethodFigure(m[3],m[0]);}
 const rotating=["rde","rrde"].includes(id),ring=id==="rrde",optic=id==="ir";
 const label=ring?"Rotating ring–disk electrochemical cell":rotating?"Rotating disk electrochemical cell":optic?"Electrochemical cell with conceptual optical interrogation":"Three-electrode electrochemical cell";
 const we="#287b62",re="#a65c18",ce="#506a8c",rc="#8c4e86",ink="#233e37";
 const wire=(d,color)=>'<path d="'+d+'" stroke="'+color+'" stroke-width="2.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>';
 const txt=(x,y,t,size=14,color=ink,weight=500,anchor="middle")=>'<text x="'+x+'" y="'+y+'" text-anchor="'+anchor+'" font-size="'+size+'" fill="'+color+'" font-weight="'+weight+'">'+esc(t)+'</text>';
 let s='<svg class="ws-cell" viewBox="0 0 480 380" role="img" aria-label="'+esc(label)+'"><title>'+esc(label)+'</title><desc>Conceptual cross-section with separately wired working, reference and counter electrodes. '+(ring?'Disk and ring are electrically separate working-electrode channels; electrolyte approaches the rotating face and moves radially outward.':rotating?'Electrolyte approaches the rotating face and moves radially outward.':optic?'Illustrative reflection probe, not a specific ATR or SEIRAS optical arrangement.':'Reference measures potential; current flows between working and counter electrodes.')+'</desc><g font-family="system-ui,sans-serif"><rect x="1" y="1" width="478" height="378" rx="10" fill="#f7faf8"/>';
 // Instrument with actual channel identity, not a common wire.
 s+='<rect x="74" y="14" width="332" height="66" rx="10" fill="#263f39" stroke="#1b332c" stroke-width="1.5"/>'+txt(240,36,ring?"BIPOTENTIOSTAT":"POTENTIOSTAT",16,"#fff",700);
 const terminals=ring?[[110,"WE D",we],[176,"WE R",rc],[256,"RE",re],[370,"CE",ce]]:[[125,"WE",we],[240,"RE",re],[355,"CE",ce]];
 for(const [x,k,color] of terminals)s+=txt(x,59,k,13,"#fff",700)+'<circle cx="'+x+'" cy="76" r="5" fill="'+color+'" stroke="#fff" stroke-width="1.5"/>';
 // Glass vessel, translucent liquid, meniscus; all active interfaces below liquid.
 s+='<path d="M37 145V307Q37 325 55 325H425Q443 325 443 307V145" fill="#eaf1f2" stroke="#79949a" stroke-width="3"/><path d="M44 190Q240 184 436 190V305Q436 317 424 317H56Q44 317 44 305Z" fill="#d2e8ef"/><path d="M44 190Q240 184 436 190" fill="none" stroke="#78acbd" stroke-width="2"/><path d="M48 204V304Q48 313 59 313" fill="none" stroke="#fff" opacity=".8" stroke-width="4"/>';
 // Reference: internal element, electrolyte chamber and porous junction.
 const rx=ring?256:240,cx=ring?370:355;
 s+=wire("M"+rx+" 80V145",re)+'<path d="M'+(rx-10)+' 145H'+(rx+10)+'V258L'+(rx+3)+' 275H'+(rx-3)+'L'+(rx-10)+' 258Z" fill="#f7fbfc" stroke="'+re+'" stroke-width="2"/><path d="M'+rx+' 145V220" stroke="'+re+'" stroke-width="3"/><rect x="'+(rx-7)+'" y="228" width="14" height="28" fill="#f3d9a8"/><rect x="'+(rx-3)+'" y="271" width="6" height="5" rx="1" fill="'+re+'"/>';
 // Counter: immersed mesh electrode, distinct from reference.
 s+=wire("M"+cx+" 80V226",ce)+'<rect x="'+(cx-18)+'" y="224" width="36" height="65" rx="4" fill="#c6d3e2" stroke="'+ce+'" stroke-width="2"/>';
 for(let k=1;k<5;k++)s+='<path d="M'+(cx-18)+' '+(224+k*13)+'H'+(cx+18)+'" stroke="'+ce+'" stroke-width="1.1"/>';
 for(let k=-1;k<=1;k++)s+='<path d="M'+(cx+k*9)+' 224V289" stroke="'+ce+'" stroke-width="1.1"/>';
 if(rotating){
  s+=wire("M"+(ring?110:125)+" 80V103H116V141",we);
  if(ring)s+=wire("M176 80V113H151V141",rc);
  s+='<rect x="89" y="125" width="90" height="43" rx="8" fill="#d6e0e0" stroke="#6b8281" stroke-width="2"/><rect x="100" y="134" width="68" height="15" rx="4" fill="#8ca29f"/>'+txt(134,159,p.rpm+" rpm",12,ink,700)+'<rect x="118" y="168" width="32" height="91" rx="3" fill="#f9faf9" stroke="#718984" stroke-width="2"/>';
  // Disk conductor and (RRDE only) independently wired ring conductor; insulated shaft.
  s+='<path d="M128 168V254" stroke="'+we+'" stroke-width="4"/>';
  if(ring)s+='<path d="M143 168V248L158 259" stroke="'+rc+'" stroke-width="3"/>';
  s+='<ellipse cx="134" cy="260" rx="35" ry="10" fill="'+(ring?rc:"#e1e9e7")+'" stroke="#657e78" stroke-width="1.5"/>';
  if(ring)s+='<ellipse cx="134" cy="260" rx="25" ry="7.5" fill="#f7faf8" stroke="#657e78" stroke-width=".8"/>';
  s+='<ellipse cx="134" cy="260" rx="'+(ring?19:28)+'" ry="'+(ring?5.8:8)+'" fill="'+we+'"/>';
  s+=wire("M99 181Q134 201 169 181m-10 -1 10 1-3 9","#536e68");
  s+=wire("M134 303V276m-5 8 5-8 5 8M118 281H77m8-5-8 5 8 5M150 281H191m-8-5 8 5-8 5","#227c9a");
  s+=txt(134,315,"Convection",12,"#226c83",600);
 }else{
  s+=wire("M125 80V233",we)+'<rect x="111" y="150" width="28" height="86" rx="4" fill="#e8eeed" stroke="#688780" stroke-width="2"/><path d="M125 150V229" stroke="'+we+'" stroke-width="4"/><rect x="105" y="230" width="40" height="54" rx="4" fill="'+we+'" stroke="#235a49" stroke-width="2"/><path d="M111 237V276" stroke="#8cc3aa" stroke-width="3"/>';
  if(optic){
   s+='<rect x="10" y="214" width="30" height="42" rx="4" fill="#e9b86c" stroke="#a65c18"/>';
   s+=wire("M40 232L104 252L40 274","#b76b23")+wire("M45 269L40 274L48 275","#b76b23");
   s+=txt(66,213,"Optical",11,"#875019",600)+txt(66,225,"probe",11,"#875019",600);
  }
  if(id==="cv-surface-kinetic")for(let y=237;y<=277;y+=10)s+='<circle cx="145" cy="'+y+'" r="3" fill="#e6aa49" stroke="#805819" stroke-width=".7"/>';
 }
 s+=txt(ring?134:rotating?134:125,112,ring?"Disk + ring":"Working",14,we,700)+txt(rx,112,"Reference",14,re,700)+txt(cx,112,"Counter",14,ce,700);
 s+=txt(240,345,"Electrolyte • conceptual cell cross-section",14,ink,600);
 if(ring)s+=txt(240,364,"Green disk · purple ring · insulating gap",12,ink,500);
 else if(optic)s+=txt(240,364,"Generic reflection probe; not an ATR geometry",12,ink,500);
 else if(id==="cv-surface-kinetic")s+=txt(240,364,"Gold dots: immobilized redox sites",12,ink,500);
 else s+=txt(240,364,"WE: reaction · RE: potential · CE: current path",12,ink,500);
 return s+'</g></svg>';
}
const wsExperimentGroups=[
 ["Voltammetry & mass transport","cv cv-kinetic cv-surface-kinetic chrono rde rrde"],
 ["Impedance, corrosion & local probes","eis corrosion seccm"],
 ["Optical spectroelectrochemistry","ir atr-seiras pm-irras raman-sec uvvis-nir"],
 ["X-ray characterization","xps-spectrum xrd-pattern xas-edge exafs-shell"],
 ["Synchronized measurements","operando-sync"]
];
function wsExperimentOptions(){
 const groups=wsExperimentGroups.map(([label,ids])=>[label,ids.split(" ").map(id=>wsExperiments.find(e=>e.id===id)).filter(Boolean)]);
 const rest=wsExperiments.filter(e=>!groups.some(([,list])=>list.includes(e)));
 if(rest.length)groups.push(["Other experiments",rest]);
 return groups.map(([label,list])=>'<optgroup label="'+esc(label)+'">'+list.map(e=>'<option value="'+e.id+'">'+esc(e.title)+'</option>').join("")+'</optgroup>').join("");
}
function wsLabMarkup(url){return '<section class="panel" id="virtual-workspace"><p class="notice">Synthetic experiments, not material-specific predictions or laboratory operating instructions. Every model has an explicit physical domain.</p><label>Experiment<select id="ws-experiment">'+wsExperimentOptions()+'</select></label>'+cCaseMarkup()+'<div class="ws-layout"><div><div id="ws-cell"></div><p class="model-scope">Conceptual cell geometry, not to scale or an instrument setup guide.</p><div id="ws-lab-fields" class="data-fields"></div><div class="ws-buttons"><button id="ws-reset">Reset parameters</button><button id="ws-run">Run experiment</button></div><p id="ws-scope" class="model-scope"></p></div><div class="ws-results" aria-live="polite"><div id="ws-lab-output"></div><div class="ws-buttons"><button id="ws-lab-export" disabled>Export full synthetic CSV</button><button id="ws-send" disabled>Analyze this trace</button></div><p id="ws-links"></p></div></div></section><h2>Reading and validation</h2><p>Start from the linked article and its assumptions, compare ideal and perturbed traces, export the parameters with the synthetic dataset, then select an appropriate analysis interval.</p>'+wsReferenceMarkup();}
// Advanced analysis supports fixed numeric columns and original acquisition order.
// A malformed or out-of-domain row is never silently coerced to zero.
const wsModes={
 rrde:{title:"RRDE electron number and peroxide yield",headers:["E_V","disk_mA","ring_mA"],sample:"E_V,disk_mA,ring_mA\n0.7,-1,0.0625\n0.6,-2,0.125\n0.5,-3,0.1875",fields:[["N","Calibrated collection fraction N",.25],["diskblank","Disk blank (mA)",0],["ringblank","Ring blank (mA)",0],["floor","Minimum disk magnitude (mA)",.01]],desc:"Use signed currents in mA on both electrodes, not independently normalized current densities. Ring oxidation must be selective and calibrated. Rows below the threshold or outside the two-product balance are flagged, not clipped."},
 tafel:{title:"Tafel regression",headers:["eta_V","signed_j_mA_cm2"],sample:"eta_V,signed_j_mA_cm2\n0.06,1\n0.12,10\n0.18,100\n0.24,1000",fields:[["lo","Minimum overpotential (V)",-.65],["hi","Maximum overpotential (V)",.65]],desc:"Use corrected kinetic current density and a single anodic or cathodic branch. Fits signed η versus log₁₀|j| in the selected η interval; report signed slope and standard error. Mixed control, changing coverage and resistance invalidate a mechanistic slope."},
 kl:{title:"Koutecký–Levich regression",headers:["rpm","abs_j_mA_cm2"],sample:"rpm,abs_j_mA_cm2\n400.0000000,1.815631147\n900.0000000,2.304952387\n1600.000000,2.663922252\n2500.000000,2.938505328",fields:[["D","Diffusivity (cm²/s)",1.9e-5],["nu","Kinematic viscosity (cm²/s)",.01],["C","Bulk concentration (mM)",1.2]],desc:"Use positive current-density magnitudes at a common corrected potential. Fits 1/|j| versus ω⁻¹/²; inferred n assumes a uniform planar disk, fixed stoichiometry and simple first-order transport. A negative intercept or slope is flagged."},
 cv:{title:"CV peak and signed-charge analysis",headers:["time_s","E_V","I_mA"],sample:"time_s,E_V,I_mA\n0,0.4,0\n1,0.2,-1\n2,0,-2\n3,-0.2,-1\n4,0,0.5\n5,0.2,2\n6,0.4,0",fields:[["lo","Minimum included potential (V)",-1],["hi","Maximum included potential (V)",1],["blank","Constant current blank (mA)",0],["qref","Surface-charge density (µC/cm²; 0 disables ECSA)",0]],desc:"Use one complete cycle with monotonically increasing time and one reversal. Detect sampled cathodic/anodic extrema; integrate included consecutive intervals in time. ECSA uses cathodic charge magnitude only and is meaningful only for a separately justified surface probe, not arbitrary solution CV."},
 chrono:{title:"Cottrell regression",headers:["time_s","I_mA"],sample:"time_s,I_mA\n0.25,-2\n1,-1\n4,-0.5\n9,-0.333333333333",fields:[["lo","Minimum fit time (s)",.1],["hi","Maximum fit time (s)",10],["area","Electrode area (cm²)",.196],["C","Concentration (mM)",1],["n","Electron count",1]],desc:"Fit signed current versus t⁻¹/² over a physically justified time interval. Infer D from the slope magnitude using stated area, concentration and electron count. A nonzero intercept, charging, convection or finite diffusion may invalidate the interpretation."},
 eis:{title:"Complex impedance fitting",headers:["frequency_Hz","real_ohm","imag_ohm"],sample:"frequency_Hz,real_ohm,imag_ohm\n10000.00000,10.00025330,-0.1591545399\n1000.000000,10.02532388,-1.591146389\n100.0000000,12.47045230,-15.52230961\n10.00000000,81.69568003,-45.04772434\n1.000000000,109.6067682,-6.258477827\n0.1000000000,109.9960523,-0.6282937267",fields:[],desc:"Fit Rs + (Rct ∥ Cdl) to both real and imaginary components with equal absolute weighting, positive parameters and a bounded deterministic search. Input Im Z, not −Im Z. Report residuals and numerical convergence; no automatic circuit selection or uncertainty/covariance claim."},
 spectra:{title:"Difference spectra and band area",headers:["wavenumber_cm-1","reference","sample"],sample:"wavenumber_cm-1,reference,sample\n1900,0,0\n1950,0.01,0.02\n2000,0.02,0.05\n2050,0.01,0.02\n2100,0,0",fields:[["lo","Minimum wavenumber (cm⁻¹)",1900],["hi","Maximum wavenumber (cm⁻¹)",2100],["baseline","Subtract constant difference offset",0]],desc:"Inputs share a strictly monotonic wavenumber grid. Difference = sample − reference − offset. Signed trapezoidal area over selected consecutive samples; no automatic assignment or baseline fitting."},
 overlay:{title:"Two-trace comparison",headers:["x","trace_A","trace_B"],sample:"x,trace_A,trace_B\n0,0,0\n1,1,1.2\n2,2,2.4\n3,1,1.2",fields:[["scale","Multiplier for trace B",1],["offset","Additive offset for trace B",0]],desc:"Compare two traces already aligned on the same x grid and compatible units. Applies B′ = multiplier × B + offset and retains both raw traces. No hidden interpolation or smoothing."}
};
function wsParse(raw,n,header=true){
 if(typeof raw!=="string"||raw.length>1000000)throw Error("Use at most 1 MB of numeric CSV.");
 const lines=raw.replace(/^\uFEFF/,"").trim().split(/\r?\n/).filter(x=>x.trim());if(header)lines.shift();
 if(lines.length<3||lines.length>10000)throw Error("Provide 3–10,000 numeric rows.");
 return lines.map((row,i)=>{const vals=row.split(",").map(x=>x.trim());if(vals.length!==n||vals.some(x=>!/^[-+]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][-+]?\d+)?$/.test(x)||!Number.isFinite(Number(x))||Math.abs(Number(x))>1e12))throw Error("Invalid numeric row "+(i+1)+"; expected "+n+" numeric columns.");return vals.map(Number);});
}
function wsFit(a){const out=fitTrace(a,-Infinity,Infinity),n=out.rows.length,se=Math.sqrt(out.sse/(n-2))/Math.sqrt(out.sxx),rmse=Math.sqrt(out.sse/n);if(!Number.isFinite(se)||!Number.isFinite(rmse))throw Error("Regression uncertainty outside numerical range; rescale input units.");return {...out,se,rmse};}
function wsEisFit(rows){
 if(rows.length<6||rows.length>3000)throw Error("Use 6–3000 impedance rows.");
 if(rows.some(r=>r[0]<=0))throw Error("Frequencies must be positive.");
 const data=rows.slice().sort((a,b)=>a[0]-b[0]);if(new Set(data.map(r=>r[0])).size<6)throw Error("Use at least six distinct frequencies.");
 const minf=data[0][0],maxf=data.at(-1)[0];if(maxf/minf<10)throw Error("Frequency range too narrow for this three-parameter demonstration.");
 const abs=Math.max(1e-9,...data.map(r=>Math.hypot(r[1],r[2]))),reMin=Math.min(...data.map(r=>r[1])),reMax=Math.max(...data.map(r=>r[1])),peak=data.reduce((a,b)=>-b[2]>-a[2]?b:a);
 if(reMax<=0||peak[2]>=0)throw Error("Data have no positive-resistance capacitive arc for this circuit.");
 // Work in natural-log coordinates; bounds scale with observed impedance/frequency.
 const rlo=abs*1e-9,rhi=abs*1e4,clo=1/(2*Math.PI*maxf*rhi)*1e6*1e-3,chi=1/(2*Math.PI*minf*rlo)*1e6*1e3;
 const lower=[rlo,rlo,clo].map(Math.log),upper=[rhi,rhi,chi].map(Math.log),clamp=(v,i)=>Math.min(upper[i],Math.max(lower[i],v));
 const unpack=x=>x.map(Math.exp);
 const obj=x=>{const [rs,r,c]=unpack(x);let e=0;for(const [f,re,im] of data){const z=impedance(f,rs,r,c,"Rs + (R ∥ C)");e+=((z[0]-re)/abs)**2+((z[1]-im)/abs)**2;}return e/(2*data.length);};
 const r0=Math.max(abs*.01,reMax-reMin),rs0=Math.max(abs*1e-6,reMin),c0=1e6/(2*Math.PI*peak[0]*r0);
 let best=null;
 for(const factor of [.1,1,10]){
  let x=[rs0,r0,c0*factor].map((v,i)=>clamp(Math.log(v),i)),value=obj(x),step=1,iter=0;
  // Pattern search includes correlated directions so Rs/Rct can move together.
  const directions=[[1,0,0],[0,1,0],[0,0,1],[1,-1,0],[0,1,-1],[1,-1,1]];
  while(step>1e-5&&iter++<400){
   let candidate=x,score=value;
   for(const dir of directions)for(const sign of [-1,1]){const trial=x.map((v,i)=>clamp(v+sign*step*dir[i],i)),v=obj(trial);if(v<score){candidate=trial;score=v;}}
   if(score<value){x=candidate;value=score;}else step*=.5;
  }
  if(!best||value<best.value)best={x,value,converged:step<=1e-5};
 }
 const [rs,r,c]=unpack(best.x),out=rows.map(([f,re,im])=>{const z=impedance(f,rs,r,c,"Rs + (R ∥ C)");return[f,re,im,z[0],z[1],re-z[0],im-z[1]];});
 return {rs,r,c,rmse:abs*Math.sqrt(best.value),converged:best.converged,boundary:best.x.some((x,i)=>Math.min(x-lower[i],upper[i]-x)<.001),rows:out};
}
function wsAnalyze(mode,rows,p){
 const spec=wsModes[mode];if(!spec)throw Error("Unknown analysis.");
 if(spec.fields.some(([k])=>!Number.isFinite(p[k])))throw Error("Enter finite analysis settings.");
 if("lo" in p&&p.lo>p.hi)throw Error("Fit or analysis interval is reversed.");
 let out,headers,points,comparison=null,axes,summary,warnings=[];
 const fitSummary=f=>"Slope "+f.slope.toPrecision(5)+"; slope standard error "+f.se.toPrecision(4)+"; R² "+(f.r2===null?"undefined":f.r2.toFixed(5))+"; n = "+f.rows.length+".";
 if(mode==="rrde"){
  if(!(p.N>0&&p.N<=1&&p.floor>0))throw Error("Require 0 < N ≤ 1 and positive current threshold.");
  out=rows.map(([e,d,r])=>{let dc=d-p.diskblank,rc=r-p.ringblank;if(-dc<p.floor||rc<0||rc/p.N> -dc||-dc+rc/p.N<=RRDE_NUMERICAL_FLOOR_MA)return[e,d,r,dc,rc,0,0,0];let v=rrde(dc,rc,p.N);return[e,d,r,dc,rc,v.n,v.yield,1];});
  const valid=out.filter(r=>r[7]===1);if(!valid.length)throw Error("No rows satisfy the signed-current threshold, numerical denominator guard and 2e/4e two-product balance.");
  // Flag rejected samples; analysis plots retained samples as scatter.
  points=valid.map(r=>[r[0],r[6]]);axes=["Potential (V)","Apparent peroxide (%)"];
  headers=["E_V","raw_disk_mA","raw_ring_mA","corrected_disk_mA","corrected_ring_mA","n_if_valid","peroxide_pct_if_valid","valid_1"];
  summary=valid.length+"/"+out.length+" valid rows; apparent n range "+Math.min(...valid.map(r=>r[5])).toFixed(3)+"–"+Math.max(...valid.map(r=>r[5])).toFixed(3)+".";
  if(valid.length!==out.length)warnings.push("Rejected rows (including denominators ≤ 10⁻¹² mA) use valid_1=0, with empty estimates in CSV and explicit placeholders in the numerical preview/report. Only valid samples are plotted as individual points; no line crosses rejected data.");
 }else if(mode==="tafel"){
  const a=rows.filter(r=>r[0]>=p.lo&&r[0]<=p.hi);
  if(a.length<3||a.some(r=>r[1]===0)||new Set(a.map(r=>Math.sign(r[1]))).size!==1)throw Error("Choose at least three nonzero same-sign points.");
  const fit=wsFit(a.map(([eta,j])=>[Math.log10(Math.abs(j)),eta]));
  out=fit.rows;headers=["log10_abs_j","eta_V","fitted_eta_V","residual_V"];points=out.map(r=>r.slice(0,2));comparison=out.map(r=>[r[0],r[2]]);axes=["log₁₀ |j / (mA/cm²)|","Overpotential (V)"];
  summary=fitSummary(fit)+" Signed Tafel slope "+(fit.slope*1000).toPrecision(5)+" mV/dec; SE "+(fit.se*1000).toPrecision(4)+" mV/dec.";
  if(Math.sign(fit.slope)!==Math.sign(a[0][1]))warnings.push("Slope sign disagrees with the current branch; inspect conventions.");
 }else if(mode==="kl"){
  positive(p.D,"Diffusivity");positive(p.nu,"Viscosity");positive(p.C,"Concentration");
  if(rows.some(([rpm,j])=>rpm<=0||j<=0))throw Error("Use positive rotation and current magnitudes.");
  const fit=wsFit(rows.map(([rpm,j])=>[1/Math.sqrt(2*Math.PI*rpm/60),1/j]));
  out=fit.rows;headers=["omega_inv_sqrt","inv_j","fit_inv_j","residual"];points=out.map(r=>r.slice(0,2));comparison=out.map(r=>[r[0],r[2]]);axes=["ω⁻¹/² (s¹/²)","1/|j| (cm²/mA)"];
  const coeff=.62*F*p.D**(2/3)*p.nu**(-1/6)*p.C*1e-3;
  summary=fitSummary(fit)+(fit.slope>0&&fit.intercept>0?" Apparent n "+(1/(fit.slope*coeff)).toPrecision(4)+"; |jk| "+(1/fit.intercept).toPrecision(4)+" mA/cm².":" Nonpositive slope/intercept: physical inference withheld.");
 }else if(mode==="cv"){
  if(rows.some((r,i)=>i&&r[0]<=rows[i-1][0]))throw Error("Time must increase strictly.");
  const changes=rows.slice(1).map((r,i)=>Math.sign(r[1]-rows[i][1])).filter(Boolean);
  if(changes.filter((x,i)=>i&&x!==changes[i-1]).length!==1)throw Error("Select one CV cycle with exactly one potential reversal.");
  let qc=0,qa=0;
  out=rows.map(([t,e,i],k)=>{let j=i-p.blank,keep=e>=p.lo&&e<=p.hi;if(k&&keep&&rows[k-1][1]>=p.lo&&rows[k-1][1]<=p.hi){const prev=rows[k-1][2]-p.blank,dt=t-rows[k-1][0],a=prev,b=j;if(a*b<0){const split=dt*Math.abs(a)/(Math.abs(a)+Math.abs(b)),q1=a*split/2/1000,q2=b*(dt-split)/2/1000;qc+=Math.min(0,q1)+Math.min(0,q2);qa+=Math.max(0,q1)+Math.max(0,q2);}else{let q=dt*(a+b)/2000;qc+=Math.min(0,q);qa+=Math.max(0,q);}}return[t,e,i,j,qc,qa,keep?1:0];});
  const selected=out.filter(r=>r[6]);if(selected.length<3)throw Error("Select at least three samples.");
  const cath=selected.reduce((a,b)=>b[3]<a[3]?b:a),an=selected.reduce((a,b)=>b[3]>a[3]?b:a);
  headers=["time_s","E_V","raw_I_mA","corrected_I_mA","cumulative_cathodic_C","cumulative_anodic_C","included_1"];
  points=out.map(r=>[r[1],r[3]]);axes=["Potential (V)","Blank-corrected current (mA)"];
  summary="Cathodic charge "+qc.toPrecision(5)+" C; anodic charge "+qa.toPrecision(5)+" C.";
  if(cath[3]<0&&an[3]>0)summary+=" Sampled cathodic peak "+cath[3].toPrecision(4)+" mA at "+cath[1].toPrecision(4)+" V; anodic peak "+an[3].toPrecision(4)+" mA at "+an[1].toPrecision(4)+" V; separation "+Math.abs(an[1]-cath[1]).toPrecision(4)+" V.";
  else warnings.push("Both signed peak extrema not observed in the selected interval.");
  if(p.qref<0)throw Error("Surface-charge density cannot be negative.");
  if(p.qref>0)summary+=" Conditional cathodic ECSA "+(-qc*1e6/p.qref).toPrecision(5)+" cm².";
  warnings.push("Integration includes only intervals with both endpoints inside the window; no interpolated boundary crossings. Peaks are sampled extrema, not fitted peaks.");
 }else if(mode==="chrono"){
  positive(p.area,"Area");positive(p.C,"Concentration");electrons(p.n);
  if(rows.some(r=>r[0]<=0))throw Error("Time must be positive.");
  const selected=rows.filter(r=>r[0]>=p.lo&&r[0]<=p.hi);if(selected.length<3||selected.some(r=>r[1]===0)||new Set(selected.map(r=>Math.sign(r[1]))).size!==1)throw Error("Select three or more same-sign transient samples.");
  const fit=wsFit(selected.map(([t,i])=>[1/Math.sqrt(t),i]));
  out=fit.rows;headers=["inv_sqrt_time","I_mA","fit_I_mA","residual_mA"];points=out.map(r=>r.slice(0,2));comparison=out.map(r=>[r[0],r[2]]);axes=["t⁻¹/² (s⁻¹/²)","Current (mA)"];
  const D=Math.PI*(fit.slope*1e-3/(p.n*F*p.area*p.C*1e-6))**2;
  const consistent=fit.slope!==0&&Math.sign(fit.slope)===Math.sign(selected[0][1])&&Number.isFinite(D)&&D>0;
  summary=fitSummary(fit)+(consistent?" Conditional D "+D.toExponential(4)+" cm²/s.":" Diffusivity inference withheld.")+" Intercept "+fit.intercept.toPrecision(5)+" mA.";
  if(!consistent)warnings.push("Inconsistent signed Cottrell slope; no diffusivity inferred.");
 }else if(mode==="eis"){
  const fit=wsEisFit(rows);out=fit.rows;headers=["frequency_Hz","raw_real_ohm","raw_imag_ohm","fit_real_ohm","fit_imag_ohm","residual_real_ohm","residual_imag_ohm"];
  points=out.map(r=>[r[1],-r[2]]);comparison=out.map(r=>[r[3],-r[4]]);axes=["Re Z (Ω)","−Im Z (Ω)"];
  summary="Rs "+fit.rs.toPrecision(5)+" Ω; Rct "+fit.r.toPrecision(5)+" Ω; Cdl "+fit.c.toPrecision(5)+" µF; component RMSE "+fit.rmse.toPrecision(4)+" Ω. "+(fit.converged?"Search step tolerance reached.":"Iteration limit reached; fit not converged.");
  if(fit.boundary)warnings.push("A parameter reached a search bound; inspect identifiability.");
  warnings.push("Equal absolute component weighting; no covariance or model-selection inference. Inspect residuals and validate stationarity independently.");
 }else if(mode==="spectra"){
  const dx=rows.slice(1).map((r,i)=>Math.sign(r[0]-rows[i][0]));if(dx.some(x=>x!==dx[0])||dx[0]===0)throw Error("Wavenumber must be strictly monotonic.");
  let area=0;out=rows.map(([x,a,b],i)=>{const diff=b-a-p.baseline;if(i&&x>=p.lo&&x<=p.hi&&rows[i-1][0]>=p.lo&&rows[i-1][0]<=p.hi)area+=Math.abs(x-rows[i-1][0])*(diff+rows[i-1][2]-rows[i-1][1]-p.baseline)/2;return[x,a,b,diff,area];});
  if(out.filter(r=>r[0]>=p.lo&&r[0]<=p.hi).length<2)throw Error("Select at least two wavenumbers.");
  headers=["wavenumber_cm-1","reference","sample","difference","cumulative_signed_area"];points=out.map(r=>[r[0],r[3]]);axes=["Wavenumber (cm⁻¹)","Difference signal"];
  summary="Signed difference-band area "+area.toPrecision(5)+" signal·cm⁻¹ (selected whole intervals).";
 }else{
  out=rows.map(([x,a,b])=>[x,a,b,p.scale*b+p.offset,a-(p.scale*b+p.offset)]);headers=["x","raw_A","raw_B","transformed_B","A_minus_transformed_B"];points=out.map(r=>[r[0],r[1]]);comparison=out.map(r=>[r[0],r[3]]);axes=["x (input unit)","Signal (input unit)"];summary="Overlay of "+out.length+" aligned samples; raw traces retained.";
 }
 if(out.some(r=>r.some(x=>!Number.isFinite(x))))throw Error("Numerical overflow; check data.");
 return {out,headers,points,comparison,axes,summary,warnings};
}
function wsReferenceMarkup(){return '<ul class="ws-references"><li><a href="https://doi.org/10.1021/acs.jchemed.7b00361">Elgrishi et al., A Practical Beginner’s Guide to Cyclic Voltammetry (2018)</a></li><li><a href="https://doi.org/10.1021/ac60230a016">Nicholson (1965) — CV electrode-reaction kinetics</a></li><li><a href="https://doi.org/10.1016/S0022-0728(79)80075-3">Laviron (1979) — diffusionless potential-sweep voltammetry</a></li><li><a href="https://goldbook.iupac.org/terms/view/09140">IUPAC Gold Book — Levich equation</a></li><li><a href="https://doi.org/10.1021/acsmeasuresciau.2c00070">Lazanas and Prodromidis, Electrochemical Impedance Spectroscopy—A Tutorial (2023)</a></li></ul>';}
function wsAnalysisMarkup(){return '<section class="panel" id="advanced-analysis"><p class="notice">Local numeric analysis; original input is retained. Synthetic examples are clearly labeled. Choose a physically justified analysis interval and inspect residuals. Not a replacement for validated research software.</p><label>Analysis module<select id="ws-mode">'+Object.entries(wsModes).map(([k,v])=>'<option value="'+k+'">'+esc(v.title)+'</option>').join("")+'</select></label><p id="ws-analysis-guide"></p><div class="data-fields" id="ws-analysis-fields"></div><div class="ws-buttons"><button id="ws-example">Load synthetic example</button><button id="ws-clear">Clear data</button></div><label><input id="ws-header" type="checkbox" checked> First row is a header</label><label>Local CSV file<input id="ws-file" type="file" accept=".csv,text/csv,text/plain"></label><label>Original numeric CSV<textarea id="ws-raw" rows="8" spellcheck="false"></textarea></label><p id="ws-origin" role="status"></p><div class="ws-buttons"><button id="ws-analyze">Analyze data</button><button id="ws-export" disabled>Export results CSV</button><button id="ws-report" disabled>Export settings and results</button><button id="ws-svg" disabled>Export SVG plot</button><button id="ws-png" disabled>Export PNG plot</button></div><div id="ws-analysis-output" aria-live="polite"></div></section>'+wsReferenceMarkup();}
let wsTransfer=null,wsResearchTransfer=null; // One-time synthetic-only transfer; no experimental storage.
function wsMountLab(url,query=null){
 const el=id=>document.getElementById("ws-"+id),select=el("experiment");if(!select)return;let last=null,params=null,exp;
 const requested=query?.get("experiment");if(wsExperiments.some(e=>e.id===requested))select.value=requested;
 function invalidate(){last=null;el("lab-export").disabled=el("send").disabled=true;el("lab-output").textContent="Parameters changed. Run experiment to update results.";}
 function run(){
  try{params=Object.fromEntries(exp.fields.map(k=>{const v=el("lab-fields").querySelector('[name="'+k+'"]').value;return[k,v.trim()===""?NaN:Number(v)];}));
   last=wsSim(exp.id,params);el("cell").innerHTML=wsCell(exp.id,params);
   el("lab-output").innerHTML='<h2>Synthetic response</h2><p><strong>'+esc(last.summary)+'</strong></p><p class="model-scope">Solid green: '+(exp.id==="rrde"?"disk current; dashed orange: ring current (same mA scale).":wsIsKineticCV(exp.id)?"finite-rate synthetic measured current; dashed orange: reversible Faradaic reference, without charging/noise.":"perturbed response; dashed orange: ideal/reference response.")+'</p>'+wsPlot(last.points,last.axes,last.comparison)+wsLabDiagnostics(exp,params,last);
   el("lab-export").disabled=false;el("send").disabled=false;
   const map=document.getElementById("c-map-export");if(map)map.onclick=()=>wsDownload("atlas-synthetic-"+exp.id+"-spectral-map.csv",cSpectralMapExport(exp.id,params));
  }catch(e){invalidate();el("lab-output").textContent=e.message;}
 }
 function setup(){exp=wsExperiments.find(e=>e.id===select.value);el("lab-fields").innerHTML=exp.fields.map(k=>{const [label,v,lo,hi,step]=wsFields[k];return '<label>'+esc(label)+'<input type="number" name="'+k+'" min="'+lo+'" max="'+hi+'" step="'+(step||"any")+'" value="'+v+'"></label>';}).join("");
  el("scope").textContent=exp.scope;el("links").innerHTML='<a href="'+url("learn/"+exp.lesson)+'">Related lesson</a>'+(exp.model?' · <a href="'+url("explore/"+exp.model)+'">'+(cIsExperiment(exp.id)?"Related quantitative model":"Underlying model")+'</a>':"")+(exp.method?' · <a href="'+url("characterization/"+exp.method)+'">Method overview</a>':"")+(exp.refs?'<p>'+exp.refs.map(([label,href])=>'<a href="'+href+'">'+esc(label)+'</a>').join(' · ')+'</p>':'');
  el("lab-fields").querySelectorAll("input").forEach(i=>i.oninput=invalidate);run();}
 select.onchange=()=>{setup();const q=document.getElementById("c-case-question");if(q)q.textContent="";};el("reset").onclick=setup;el("run").onclick=run;setup();
 const cases=document.getElementById("c-case"),question=document.getElementById("c-case-question");
 document.getElementById("c-case-load").onclick=()=>{const v=cCases[Number(cases.value)];select.value=v.id;setup();for(const [k,value] of Object.entries(v.changes))el("lab-fields").querySelector('[name="'+k+'"]').value=value;run();question.innerHTML='<p><strong>'+esc(v.question)+'</strong></p>'+v.choices.map((choice,i)=>'<button type="button" data-choice="'+i+'">'+esc(choice)+'</button>').join("")+'<p class="model-scope" id="c-case-feedback"></p>';question.querySelectorAll("[data-choice]").forEach(b=>b.onclick=()=>{document.getElementById("c-case-feedback").textContent=(Number(b.dataset.choice)===v.answer?"Correct. ":"Not quite. ")+v.explain;});};
 el("lab-export").onclick=()=>{if(!last)return;const keys=Object.keys(params);wsDownload("atlas-synthetic-"+exp.id+".csv",wsCSV([...last.columns,...keys.map(k=>"parameter_"+k)],last.rows.map(r=>[...r,...keys.map(k=>params[k])])));};
 el("send").onclick=()=>{if(!last)return;
  // Navigate directly for the offline edition; hosted pages use session storage for
  // a one-time synthetic-only session transfer. Imported data are never placed in a URL.
  let mode=last.mode,rows=last.transfer;
  if(exp.id==="rde")rows=rows.map(r=>[r[0],r[1]/params.area]);
  const settings=mode==="rrde"?{N:params.collection}:mode==="chrono"?{area:params.area,C:params.conc,n:params.n,lo:Math.min(.1,params.time/2),hi:params.time}:mode==="tafel"?{lo:-.15,hi:-.06}:mode==="spectra"?{lo:params.center-180,hi:params.center+180}:{};
  const payload={mode,settings,rows,experiment:exp.id,full:{columns:last.columns,rows:last.rows,parameters:params,lesson:exp.lesson,scope:exp.scope,source:"virtual-lab",parameterDefinitions:exp.fields.map(key=>({key,label:wsFields[key][0]})),release:ATLAS_VERSION}};
  if(document.documentElement.hasAttribute("data-single")){wsTransfer=payload;location.href=url("research");}
  else {try{sessionStorage.setItem("atlas-synthetic-transfer",JSON.stringify(payload));location.href=url("research");}catch{el("lab-output").insertAdjacentHTML("beforeend",'<p>Browser session transfer unavailable. Export CSV or open the research workspace manually.</p>');}}
 };
}
function wsMountAnalysis(query=null){
 const el=id=>document.getElementById("ws-"+id),select=el("mode");if(!select)return;let result=null,settings=null,rawUsed="",origin="Empty",headerUsed=true;
 const requested=query?.get("analysis");if(requested&&Object.hasOwn(wsModes,requested))select.value=requested;
 function invalidate(){result=null;for(const k of ["export","report","svg","png"])el(k).disabled=true;el("analysis-output").textContent="Input or settings changed. Analyze again.";}
 function setup(sample=true){const spec=wsModes[select.value];el("analysis-guide").textContent=spec.desc+" Required columns: "+spec.headers.join(", ")+".";
  el("analysis-fields").innerHTML=spec.fields.map(([k,label,v])=>'<label>'+esc(label)+'<input type="number" name="'+k+'" step="any" value="'+v+'"></label>').join("");
  el("analysis-fields").querySelectorAll("input").forEach(i=>i.oninput=invalidate);if(sample){el("raw").value=spec.sample;el("header").checked=true;origin="Synthetic teaching example";el("origin").textContent=origin;}invalidate();}
 select.onchange=()=>{setup(false);el("origin").textContent="Current input retained. Verify its columns for the selected mode.";};
 el("example").onclick=()=>setup(true);el("clear").onclick=()=>{el("raw").value="";origin="Empty";el("origin").textContent=origin;invalidate();};
 el("raw").oninput=()=>{origin="User-supplied or edited input";el("origin").textContent=origin;invalidate();};el("header").onchange=invalidate;
 el("file").onchange=async()=>{try{const file=el("file").files[0];if(!file)return;if(file.size>1000000)throw Error("CSV exceeds 1 MB.");el("raw").value=await file.text();origin="User-supplied file";el("origin").textContent=origin;invalidate();}catch(e){invalidate();el("analysis-output").textContent=e.message;}};
 setup();
 let payload=wsTransfer;wsTransfer=null;
 try{if(!payload){payload=JSON.parse(sessionStorage.getItem("atlas-synthetic-transfer")||"null");sessionStorage.removeItem("atlas-synthetic-transfer");}}catch{}
 wsResearchTransfer=payload&&payload.full?payload:null;
 if(payload&&wsModes[payload.mode]&&Array.isArray(payload.rows)){select.value=payload.mode;setup(false);el("raw").value=wsCSV(wsModes[payload.mode].headers,payload.rows);el("header").checked=true;origin="Synthetic trace transferred from virtual laboratory";el("origin").textContent=origin;for(const [k,v] of Object.entries(payload.settings||{})){const x=el("analysis-fields").querySelector('[name="'+k+'"]');if(x)x.value=v;}}
 el("analyze").onclick=()=>{try{
  const spec=wsModes[select.value];rawUsed=el("raw").value;headerUsed=el("header").checked;settings=Object.fromEntries(spec.fields.map(([k])=>{const v=el("analysis-fields").querySelector('[name="'+k+'"]').value;return[k,v.trim()===""?NaN:Number(v)];}));
  result=wsAnalyze(select.value,wsParse(rawUsed,spec.headers.length,headerUsed),settings);
  const extra=select.value==="eis"?'<h3>Bode magnitude</h3>'+wsPlot(result.out.map(r=>[Math.log10(r[0]),Math.hypot(r[1],r[2])]),["log₁₀(f/Hz)","|Z| (Ω)"],result.out.map(r=>[Math.log10(r[0]),Math.hypot(r[3],r[4])]))+'<h3>Bode phase</h3>'+wsPlot(result.out.map(r=>[Math.log10(r[0]),Math.atan2(r[2],r[1])*180/Math.PI]),["log₁₀(f/Hz)","Phase (°)"],result.out.map(r=>[Math.log10(r[0]),Math.atan2(r[4],r[3])*180/Math.PI]))+'<h3>Real and imaginary residuals</h3>'+wsPlot(result.out.map(r=>[Math.log10(r[0]),r[5]]),["log₁₀(f/Hz)","Residual (Ω)"],result.out.map(r=>[Math.log10(r[0]),r[6]])):'';
  const reg=["tafel","kl","chrono"].includes(select.value)?'<h3>Fit residuals</h3>'+wsPlot(result.out.map(r=>[r[0],r[3]]),[result.axes[0],"Residual (dependent unit)"]):"";
  el("analysis-output").innerHTML='<h2>Results</h2><p><strong>'+esc(result.summary)+'</strong></p>'+result.warnings.map(x=>'<p class="notice">'+esc(x)+'</p>').join("")+'<p class="model-scope">'+(result.comparison?"Solid green: measured/primary; dashed orange: fitted/comparison.":"Calculated from retained input rows.")+'</p>'+wsPlot(result.points,result.axes,result.comparison,{scatter:select.value==="rrde"})+extra+reg+'<h3>Processed rows (preview)</h3>'+wsTable(result.headers,result.out);
  for(const k of ["export","report","svg","png"])el(k).disabled=false;
 }catch(e){invalidate();el("analysis-output").textContent=e.message;}};
 el("export").onclick=()=>{if(result)wsDownload("atlas-"+select.value+"-results.csv",wsCSV(result.headers,result.out));};
 el("report").onclick=()=>{if(result)wsDownload("atlas-"+select.value+"-report.json",JSON.stringify({version:ATLAS_VERSION,mode:select.value,origin,settings,header:headerUsed,rawCSV:rawUsed,summary:result.summary,warnings:result.warnings,columns:result.headers,rows:result.out},null,2),"application/json");};
 const exportSVG=()=>plotExportSVG(el("analysis-output").querySelector("svg"));
 el("svg").onclick=()=>{if(result)wsDownload("atlas-"+select.value+"-plot.svg",exportSVG(),"image/svg+xml");};
 el("png").onclick=()=>{if(!result)return;const filename="atlas-"+select.value+"-plot.png",u=URL.createObjectURL(new Blob([exportSVG()],{type:"image/svg+xml"})),img=new Image();img.onload=()=>{try{const canvas=document.createElement("canvas");canvas.width=1800;canvas.height=780;const ctx=canvas.getContext("2d");ctx.drawImage(img,0,0,1800,780);canvas.toBlob(blob=>{if(blob)wsDownload(filename,blob,"image/png");},"image/png");}finally{URL.revokeObjectURL(u);}};img.onerror=()=>{URL.revokeObjectURL(u);el("analysis-output").insertAdjacentHTML("beforeend","<p>PNG export unavailable; use SVG instead.</p>");};img.src=u;};
}


// B3: explicit species composition and schematic molecular geometry.
// Surface species use formal neutral-adsorbate bookkeeping, not actual partial charges.
const mpSpecies={
 "*":[0,0,0,1,[],[]],"e⁻":[0,0,-1,0,[],[]],
 "H⁺":[1,0,1,0,[["H",0,0]],[]],"H₂":[2,0,0,0,[["H",-11,0],["H",11,0]],[[0,1]]],
 "O₂":[0,2,0,0,[["O",-12,0],["O",12,0]],[[0,1]]],
 "H₂O":[2,1,0,0,[["O",0,-6],["H",-14,9],["H",14,9]],[[0,1],[0,2]]],
 "OH⁻":[1,1,-1,0,[["O",-8,0],["H",12,0]],[[0,1]]],
 "H₂O₂":[2,2,0,0,[["O",-12,0],["O",12,0],["H",-23,-15],["H",23,15]],[[0,1],[0,2],[1,3]]],
 "HO₂⁻":[1,2,-1,0,[["O",-12,0],["O",12,0],["H",-23,-15]],[[0,1],[0,2]]],
 "O₂*":[0,2,0,1,[["O",0,0],["O",16,-20]],[[0,1]]],
 "OOH*":[1,2,0,1,[["O",0,0],["O",16,-20],["H",32,-12]],[[0,1],[1,2]]],
 "O*":[0,1,0,1,[["O",0,0]],[]],"OH*":[1,1,0,1,[["O",0,0],["H",14,-16]],[[0,1]]],"H*":[1,0,0,1,[["H",0,0]],[]]
}; // [H,O,charge,sites,atoms,bonds]
const mpPath=(id,label,sites,steps,overall=[0,1])=>({id,label,sites,steps,overall});
const wsMechanisms={
 "orr-chemistry":{title:"ORR",paths:[mpPath("associative","Associative 4e⁻",1,[0,1,2,3,4]),mpPath("peroxide","Competing 2e⁻ peroxide release",1,[0,1,5],[2,3]),mpPath("dissociative","Dissociative 4e⁻ (two sites)",2,["diss",3,4,3,4]),mpPath("sequential","Sequential 2+2e⁻",1,[0,1,5,"peroxide"])],note:"Peroxide escape is not total peroxide formation. Further reduction, chemical loss and O₂ recycling can occur. Dissociation assumes two available sites; sequential HPRR is shown as a net reaction, not an asserted elementary step.",sources:[["Selective oxygen reduction reaction: mechanism understanding, catalyst design and practical application","https://doi.org/10.1039/D4SC02853H"],["Electrocatalysis: From Planar Surfaces to Nanostructured Interfaces","https://doi.org/10.1021/acs.chemrev.4c00133"],["Twenty years after: scaling relations in oxygen electrocatalysis and beyond","https://doi.org/10.1039/D5CS00597C"]],links:[["learn/hpor","Peroxide chemistry"],["explore/rrde","RRDE"],["explore/che","Associative CHE energetics"],["characterization/dems","DEMS"]]},
 oer:{title:"OER",paths:[mpPath("aem","Adsorbate evolution (AEM)",1,[0,1,2,3])],note:"Illustrative single-site AEM. Lattice oxygen participation, adjacent-site coupling and reconstruction are possible on specific materials. Isotope exchange controls, oxygen inventory and operando spectroscopy constrain alternatives; no universal lattice oxygen cycle is assumed.",sources:[["Activating lattice oxygen redox reactions in metal oxides to catalyse oxygen evolution","https://doi.org/10.1038/nchem.2695"],["Twenty years after: scaling relations in oxygen electrocatalysis and beyond","https://doi.org/10.1039/D5CS00597C"]],links:[["explore/oer-che","AEM CHE energetics"],["explore/faradaic-efficiency","Product balance"],["characterization/xas","XAS"]]},
 her:{title:"HER",paths:[mpPath("volmer-heyrovsky","Volmer–Heyrovsky",1,[0,1]),mpPath("volmer-tafel","Volmer–Tafel",2,[0,0,2])],note:"H* is surface hydrogen, not bulk absorption or hydride. Water is the formal proton donor in alkaline media. A Tafel slope or hydrogen adsorption energy alone does not identify a kinetic pathway.",sources:[["The hydrogen evolution reaction: from material to interfacial descriptors","https://doi.org/10.1039/C9SC03831K"],["New insights into the electrochemical hydrogen oxidation and evolution reaction mechanism","https://doi.org/10.1039/C4EE00440J"]],links:[["explore/her-che","Hydrogen adsorption energetics"],["explore/tafel","Tafel analysis"],["materials/pd","Surface versus bulk hydrogen"]]},
 hor:{title:"HOR",paths:[mpPath("tafel-volmer","Tafel–Volmer",2,[0,1,1]),mpPath("heyrovsky-volmer","Heyrovsky–Volmer",1,[2,1])],note:"Formal reverse sequences do not establish which path dominates at a given potential, pH or surface state. Hydrogen transport and poisoning can obscure kinetics.",sources:[["New insights into the electrochemical hydrogen oxidation and evolution reaction mechanism","https://doi.org/10.1039/C4EE00440J"]],links:[["explore/kinetics","Electrode kinetics"],["explore/levich","Mass transport"],["learn/her","Hydrogen evolution"]]}
};
// B3 expansion: [H,O,charge,sites,geometry,bonds,C,N]. Existing species omit C/N (zero).
Object.assign(mpSpecies,{
 "CO₂":[0,2,0,0,[["C",0,0],["O",-23,0],["O",23,0]],[[0,1],[0,2]],1,0],
 "CO":[0,1,0,0,[["C",-10,0],["O",10,0]],[[0,1]],1,0],
 "CO*":[0,1,0,1,[["C",0,0],["O",0,-22]],[[0,1]],1,0],
 "COOH*":[1,2,0,1,[["C",0,0],["O",-15,-19],["O",15,-19],["H",27,-28]],[[0,1],[0,2],[2,3]],1,0],
 "OCHO*":[1,2,0,1,[["O",0,0],["C",10,-20],["O",30,-21],["H",6,-36]],[[0,1],[1,2],[1,3]],1,0],
 "HCOOH":[2,2,0,0,[["C",0,0],["O",-18,-9],["O",17,-7],["H",-29,5],["H",0,16]],[[0,1],[0,2],[1,3],[0,4]],1,0],
 "CH₃OH":[4,1,0,0,[["C",-9,0],["O",12,0],["H",-22,-12],["H",-24,10],["H",-4,15],["H",24,-11]],[[0,1],[0,2],[0,3],[0,4],[1,5]],1,0],
 "NO₃⁻":[0,3,-1,0,[["N",0,0],["O",-19,-8],["O",19,-8],["O",0,18]],[[0,1],[0,2],[0,3]],0,1],
 "NO₂⁻":[0,2,-1,0,[["N",0,-8],["O",-15,9],["O",15,9]],[[0,1],[0,2]],0,1],
 "N₂":[0,0,0,0,[["N",-11,0],["N",11,0]],[[0,1]],0,2],
 "NH₄⁺":[4,0,1,0,[["N",0,0],["H",-15,-12],["H",15,-12],["H",-15,12],["H",15,12]],[[0,1],[0,2],[0,3],[0,4]],0,1]
});
const mpFormal=(id,name,acid,alkaline=null)=>({id,name,equations:[acid,alkaline]});
const mpOverall=(id,index,name)=>({id:"net-"+id+"-"+index,name,overall:[id,index]});
const mpCOads=mpFormal("co-ads","CO adsorption","CO + * ⇌ CO*","CO + * ⇌ CO*");
const mpOH=mpFormal("water-activation","Formal OH* formation","* + H₂O → OH* + H⁺ + e⁻","* + OH⁻ → OH* + e⁻");
const mpCOoxid=mpFormal("co-oh-oxidation","CO* + OH* oxidation (lumped)","CO* + OH* → CO₂ + H⁺ + e⁻ + 2*","CO* + OH* + OH⁻ → CO₂ + H₂O + e⁻ + 2*");
const mpOHred=mpFormal("oh-reduction","OH* reduction","OH* + H⁺ + e⁻ → H₂O + *","OH* + e⁻ → OH⁻ + *");
Object.assign(wsMechanisms,{
 hpor:{title:"HPOR / HPRR",paths:[
  mpPath("hprr-cleavage","HPRR · dissociative reduction",2,[mpFormal("peroxide-cleavage","Illustrative O–O cleavage on two sites","H₂O₂ + 2* → 2OH*","HO₂⁻ + H₂O + 2* → 2OH* + OH⁻"),mpOHred,mpOHred],[0,2]),
  mpPath("hpor-oxygenated","HPOR · oxygenated-site cycle",1,[mpFormal("site-oxidation","Formal oxygenated-site formation (lumped)","* + H₂O → O* + 2H⁺ + 2e⁻","* + 2OH⁻ → O* + H₂O + 2e⁻"),mpFormal("peroxide-oxidation","Peroxide oxidation with site regeneration (formal)","H₂O₂ + O* → O₂ + H₂O + *","HO₂⁻ + O* → O₂ + OH⁻ + *")],[1,3])],
  note:"These are illustrative limiting cycles motivated by Pt studies, not a universal microscopic mechanism. The O* state is a bookkeeping representative of an oxygenated site; alkaline equations are formal water/hydroxide balances, not evidence that the acid kinetics transfer. Chemical disproportionation, potential-dependent Pt oxidation and detector recovery must be checked separately.",
  sources:[["Hydrogen peroxide electrochemistry on platinum: towards understanding the oxygen reduction reaction mechanism","https://doi.org/10.1039/C2CP40616K"],["Electroreduction Activity of Hydrogen Peroxide on Pt and Au Electrodes","https://doi.org/10.1021/la0508745"]],links:[["learn/orr-chemistry","ORR pathways"],["explore/rrde","RRDE"],["explore/peroxide-flux","Peroxide escape"]]},
 co2rr:{title:"CO₂RR",paths:[
  mpPath("co","CO · carboxyl-like branch",1,[mpFormal("cooh","Formal carboxyl formation","CO₂ + H⁺ + e⁻ + * → COOH*"),mpFormal("co-form","Formal CO* formation","COOH* + H⁺ + e⁻ → CO* + H₂O"),mpFormal("co-release","CO desorption","CO* → CO + *")],[0,null]),
  mpPath("formic-acid","Formic acid · O-bound branch",1,[mpFormal("ocho","Formal O-bound formate-like state","CO₂ + H⁺ + e⁻ + * → OCHO*"),mpFormal("hcooh-release","Formal protonation and release","OCHO* + H⁺ + e⁻ → HCOOH + *")],[1,null])],
  note:"Formal acid-reference C₁ sequences. Actual formate selectivity can involve hydride-like or other pathways; HCOOH/HCOO⁻ speciation depends on pH. COOH* and OCHO* drawings are schematic C- and O-bound states, not measured structures. No alkaline carbonate balance, C–C coupling or universal rate law is asserted.",
  sources:[["Advances and challenges in the electrochemical reduction of carbon dioxide","https://doi.org/10.1039/D4SC01931H"],["Ampere-level electroreduction of CO₂ and CO","https://doi.org/10.1039/D4CS00863D"]],links:[["characterization/atr-seiras","ATR-SEIRAS"],["explore/faradaic-efficiency","Product accounting"],["learn/co-oxidation","CO oxidation"]]},
 "co-oxidation":{title:"CO oxidation",paths:[mpPath("co-oh","CO* + OH* · two-site illustration",2,[mpCOads,mpOH,mpCOoxid])],
  note:"A formal Langmuir–Hinshelwood-like sequence motivated by Pt studies; CO oxidation is lumped into one charge-balanced step, not a single elementary barrier. CO₂ is the formal product; in alkaline electrolyte carbonate speciation and carbon recovery require separate accounting. A lost CO band or stripping charge alone does not identify a pathway.",
  sources:[["Pt single crystal surfaces in electrochemistry and electrocatalysis","https://doi.org/10.1039/D3EY00260H"],["Mechanism of CO Oxidation on Pt(111) in Alkaline Media","https://doi.org/10.1021/jp060100c"]],links:[["characterization/atr-seiras","ATR-SEIRAS"],["explore/competitive-adsorption","Competitive adsorption"]]},
 "alcohol-oxidation":{title:"Alcohol oxidation",paths:[
  mpPath("methanol-co","Methanol · indirect CO* route (lumped)",2,[mpFormal("methanol-to-co","Net dehydrogenation to CO* (multiple steps)","CH₃OH + * → CO* + 4H⁺ + 4e⁻"),mpOH,mpCOoxid],[0,null])],
  note:"A formal acid-reference indirect methanol route via CO*, motivated by Pt studies. Multiple dehydrogenation and oxidation events are lumped; soluble intermediates and direct routes may coexist. No universal mechanism, elementary rate constant or ethanol C–C cleavage sequence is asserted. Product and carbon balances are essential.",
  sources:[["Mechanisms of Carbon Monoxide and Methanol Oxidation at Single-crystal Electrodes","https://doi.org/10.1007/s11244-007-9010-y"],["Pt single crystal surfaces in electrochemistry and electrocatalysis","https://doi.org/10.1039/D3EY00260H"]],links:[["learn/co-oxidation","CO oxidation"],["characterization/atr-seiras","ATR-SEIRAS"],["explore/faradaic-efficiency","Product accounting"]]},
 no3rr:{title:"Nitrate / nitrite reduction",paths:[
  mpPath("nitrite","Nitrate → nitrite (net product branch)",0,[mpOverall("no3rr",0,"Net nitrate-to-nitrite conversion (not elementary)")],[0,null]),
  mpPath("ammonium","Nitrate → nitrite → ammonium (net sequence)",0,[mpOverall("no3rr",0,"Net nitrate-to-nitrite conversion"),mpOverall("no3rr",2,"Net nitrite-to-ammonium conversion")],[1,null]),
  mpPath("nitrogen","Nitrate → N₂ (net product branch)",0,[mpOverall("no3rr",3,"Net nitrate-to-nitrogen conversion (not elementary)")],[3,null])],
  note:"Acid-reference product bookkeeping only: no surface occupancy, N–N coupling geometry or elementary intermediate is inferred. Nitrite is one possible branch point, not obligatory on every catalyst. NH₄⁺/NH₃ speciation, competing HER and nitrogen inventory must be independently measured.",
  sources:[["Electrochemical Selective Nitrate Reduction: Pathways to Nitrogen and Ammonia Production","https://doi.org/10.1002/tcr.202400206"]],links:[["learn/nrr","Nitrogen reduction controls"],["explore/faradaic-efficiency","Product balance"]]},
 nrr:{title:"Nitrogen reduction",paths:[mpPath("ammonium","N₂ → ammonium (net acid balance)",0,[mpOverall("nrr",1,"Net N₂-to-ammonium conversion (not elementary)")],[1,null])],
  note:"Net acid-reference balance only; not evidence of electrochemical N₂ activation or a microscopic pathway. Quantitative isotope accounting, gas purification, electrolyte/cell/catalyst blanks and contamination controls are essential before attributing ammonia to N₂ reduction.",
  sources:[["A rigorous electrochemical ammonia synthesis protocol with quantitative isotope measurements","https://doi.org/10.1038/s41586-019-1260-x"]],links:[["learn/no3rr","Nitrate/nitrite reduction"],["explore/faradaic-efficiency","Product balance"]]}
});
// B3 catalog completion: explicit composition, formal product networks and schematic bonds.
// Metadata: H,O,charge,sites,geometry,bonds,C,N,Cl,S,Li,Cu,I.
const mpExtra=(q,g,b,sites=0)=>[...["H","O"].map(a=>g.filter(x=>x[0]===a).length),q,sites,g,b,...["C","N","Cl","S","Li","Cu","I"].map(a=>g.filter(x=>x[0]===a).length)];
const mpSingle=(a,q)=>mpExtra(q,[[a,0,0]],[]);
const mpPair=(a,b,q)=>mpExtra(q,[[a,-13,0],[b,13,0]],[[0,1]]);
const mpRing=(q,hydro=false)=>{
 const g=Array.from({length:6},(_,i)=>["C",20*Math.cos(i*Math.PI/3),20*Math.sin(i*Math.PI/3)]),b=Array.from({length:6},(_,i)=>[i,(i+1)%6]);
 for(const i of [0,3]){const x=g[i][1],y=g[i][2];b.push([i,g.length]);g.push(["O",x*1.9,y*1.9]);if(hydro){b.push([g.length-1,g.length]);g.push(["H",x*2.35,y*2.35]);}}
 for(const i of [1,2,4,5]){b.push([i,g.length]);g.push(["H",g[i][1]*1.65,g[i][2]*1.65]);}
 return mpExtra(q,g,b);
};
const mpEthanol=mpExtra(0,[["C",-15,0],["C",10,0],["O",34,0],["H",-29,-13],["H",-29,13],["H",-15,-19],["H",10,-19],["H",10,19],["H",46,-12]],[[0,1],[1,2],[0,3],[0,4],[0,5],[1,6],[1,7],[2,8]]);
Object.assign(mpSpecies,{
 "Cl⁻":mpSingle("Cl",-1),"Cl₂":mpPair("Cl","Cl",0),
 "HClO":mpExtra(0,[["O",0,0],["Cl",23,0],["H",-16,0]],[[0,1],[0,2]]),
 "HCOO⁻":mpExtra(-1,[["C",0,0],["O",-18,-12],["O",18,-12],["H",0,17]],[[0,1],[0,2],[0,3]]),
 "CH₄":mpExtra(0,[["C",0,0],["H",-15,-15],["H",15,-15],["H",-15,15],["H",15,15]],[[0,1],[0,2],[0,3],[0,4]]),
 "C₂H₄":mpExtra(0,[["C",-13,0],["C",13,0],["H",-28,-14],["H",-28,14],["H",28,-14],["H",28,14]],[[0,1],[0,2],[0,3],[1,4],[1,5]]),
 "C₂H₆O":mpEthanol,"C₂H₅OH":mpEthanol,
 "CH₃COOH":mpExtra(0,[["C",-17,0],["C",8,0],["O",20,-19],["O",29,11],["H",-30,-14],["H",-30,14],["H",-17,-20],["H",44,3]],[[0,1],[1,2],[1,3],[0,4],[0,5],[0,6],[3,7]]),
 "NH₃":mpExtra(0,[["N",0,-3],["H",-17,13],["H",0,-23],["H",17,13]],[[0,1],[0,2],[0,3]]),
 "CH₄N₂O":mpExtra(0,[["C",0,0],["O",0,-23],["N",-22,13],["N",22,13],["H",-36,4],["H",-23,31],["H",36,4],["H",23,31]],[[0,1],[0,2],[0,3],[2,4],[2,5],[3,6],[3,7]]),
 "CO₃²⁻":mpExtra(-2,[["C",0,0],["O",0,-22],["O",-19,12],["O",19,12]],[[0,1],[0,2],[0,3]]),
 "SO₃²⁻":mpExtra(-2,[["S",0,0],["O",0,-23],["O",-19,12],["O",19,12]],[[0,1],[0,2],[0,3]]),
 "HSO₃⁻":mpExtra(-1,[["S",0,0],["O",0,-23],["O",-19,12],["O",19,12],["H",32,3]],[[0,1],[0,2],[0,3],[3,4]]),
 "SO₄²⁻":mpExtra(-2,[["S",0,0],["O",0,-23],["O",-22,0],["O",22,0],["O",0,23]],[[0,1],[0,2],[0,3],[0,4]]),
 "C₆H₄O₂":mpRing(0),"C₆H₄O₂⁻":mpRing(-1),"C₆H₄O₂²⁻":mpRing(-2),"C₆H₆O₂":mpRing(0,true),
 "O₂⁻":mpPair("O","O",-1),"Li⁺":mpSingle("Li",1),
 "LiO₂":mpExtra(0,[["O",-11,0],["O",11,0],["Li",0,-23]],[[0,1]]),
 "Li₂O₂":mpExtra(0,[["O",-11,0],["O",11,0],["Li",-11,-23],["Li",11,23]],[[0,1]]),
 "Cu²⁺":mpSingle("Cu",2),"Cu⁺":mpSingle("Cu",1),"Cu":mpSingle("Cu",0),
 "I⁻":mpSingle("I",-1),"I₂":mpPair("I","I",0),"I₃⁻":mpExtra(-1,[["I",-24,0],["I",0,0],["I",24,0]],[[0,1],[1,2]])
});
const mpMediaKeys=["acid","alkaline","aprotic","aqueous"];
const mpRefPath=(id,key,label,medium,index,steps=null,sites=0)=>{
 const overall=[null,null,null,null];overall[mpMediaKeys.indexOf(medium)]=index;
 return mpPath(key,label,sites,steps||[mpOverall(id,index,"Net conversion or equilibrium (not elementary)")],overall);
};
const mpExtraStep=(id,name,medium,eq)=>({id,name,equations:mpMediaKeys.map(m=>m===medium?eq:null)});
const mpProduct=(id,key,label,medium,index)=>mpRefPath(id,key,label,medium,index);
const mpFamily=(id,paths,note)=>{const mod=reactionModulesV03.find(m=>m.id===id);if(!mod)throw Error("Missing reaction catalog source "+id);const source=sources[v03ReferenceOffset+mod.ref];return {title:mod.name,paths,note,sources:[[source[0],source[1]]],links:mod.tools.map(tool=>["explore/"+tool,tool.replaceAll("-"," ")])};};
wsMechanisms.oer.paths.push(mpPath("adjacent-oxygen","Adjacent O* coupling (two sites)",2,[0,1,0,1,mpFormal("oxygen-coupling","Formal adjacent O* coupling and release","2O* → O₂ + 2*","2O* → O₂ + 2*")]));
wsMechanisms.oer.note+=" The two-site coupling branch assumes neighboring adsorbates and does not consume lattice oxygen; a lattice oxygen vacancy cycle is not claimed.";
wsMechanisms.oer.sources.push(["Water electrolysis: from textbook knowledge to latest scientific strategies","https://doi.org/10.1039/D0CS01079K"]);
wsMechanisms.hpor.paths.push(mpProduct("hpor","chemical-loss","Chemical peroxide disproportionation (no net current)","aqueous",4));
wsMechanisms.hpor.note+=" The chemical branch uses molecular H₂O₂; pH-dependent speciation and rates are not modeled.";
wsMechanisms.co2rr.paths.push(mpProduct("co2rr","methane","Methane (net carbon-product branch)","acid",2),mpProduct("co2rr","ethylene","Ethylene (net C–C product branch)","acid",3));
wsMechanisms.co2rr.note+=" Methane and ethylene branches are overall product balances, not resolved C–C coupling mechanisms.";
wsMechanisms["alcohol-oxidation"].paths.push(mpProduct("alcohol-oxidation","ethanol-acetate","Ethanol to acetic acid (net)","acid",1),mpProduct("alcohol-oxidation","ethanol-complete","Complete ethanol oxidation (net)","acid",2));
wsMechanisms.no3rr.paths.push(mpProduct("no3rr","nitrite-ammonium","Nitrite to ammonium (net)","acid",2));
wsMechanisms.nrr.paths.push(mpProduct("nrr","ammonia","N₂ to NH₃ (formal acid reference)","acid",0));
Object.assign(wsMechanisms,{
 "chloride-oxidation":mpFamily("chloride-oxidation",[
  mpProduct("chloride-oxidation","chlorine","Chloride oxidation (net)","acid",0),
  mpProduct("chloride-oxidation","hydrolysis","Aqueous chlorine hydrolysis (chemical equilibrium)","acid",1),
  mpProduct("chloride-oxidation","oxygen","Competing oxygen evolution (net)","acid",2)
 ],"Acid-reference bookkeeping for competing anodic products and chemical speciation, not an operating procedure or catalyst-specific chloride mechanism. Chlorine hydrolysis and pH-dependent hypochlorite formation are distinct from charge transfer. Product collection and speciation are required."),
 "formic-oxidation":mpFamily("formic-oxidation",[
  mpProduct("formic-oxidation","direct","Direct formic acid oxidation (net)","acid",0),
  mpRefPath("formic-oxidation","indirect-co","Indirect CO* route (two sites)", "acid",0,[mpOverall("formic-oxidation",2,"Formal dehydration to CO*"),mpOH,mpCOoxid],2),
  mpProduct("formic-oxidation","formate","Formate oxidation (formal alkaline balance)","alkaline",1)
 ],"CO* may poison surfaces or be oxidized; the direct branch deliberately leaves its active intermediate unspecified. Formate binding, spectator effects and CO poisoning are catalyst-dependent. The indirect path uses formal lumped oxidation, not a single elementary barrier."),
 "co-reduction":mpFamily("co-reduction",[
  mpProduct("co-reduction","methane","CO to methane (net)","acid",0),
  mpProduct("co-reduction","ethylene","CO to ethylene (net)","acid",1),
  mpProduct("co-reduction","ethanol","CO to ethanol (net)","acid",2)
 ],"Formal acid-reference carbon balances; they do not establish the reaction medium, CO dimerization pathway or rate law. Actual copper surfaces, local pH and carbon inventory influence selectivity."),
 "ammonia-oxidation":mpFamily("ammonia-oxidation",[
  mpProduct("ammonia-oxidation","nitrogen","Ammonia to N₂ (net)","alkaline",0),
  mpProduct("ammonia-oxidation","nitrite","Ammonia to nitrite (net)","alkaline",1),
  mpProduct("ammonia-oxidation","nitrate","Ammonia to nitrate (net)","alkaline",2)
 ],"Competing alkaline product balances only; NHx intermediates, N–N coupling, surface poisoning and product attribution require material-specific evidence."),
 "urea-oxidation":mpFamily("urea-oxidation",[
  mpProduct("urea-oxidation","complete","Complete formal urea oxidation","alkaline",0),
  mpProduct("urea-oxidation","carbonate","Subsequent carbonate formation (chemical)","alkaline",1)
 ],"Separate Faradaic urea conversion from chemical CO₂ capture. Nitrogen and carbon recovery are necessary; the overall reaction is not an elementary mechanism."),
 "sulfite-oxidation":mpFamily("sulfite-oxidation",[
  mpProduct("sulfite-oxidation","sulfite","Sulfite oxidation","alkaline",0),
  mpProduct("sulfite-oxidation","bisulfite","Bisulfite oxidation","acid",1),
  mpProduct("sulfite-oxidation","oxygen","Chemical oxidation by O₂ (no net current)","aqueous",2)
 ],"Acid/base speciation and oxygen-driven chemical loss alter sulfur balances. Net equations do not identify surface intermediates or rates."),
 "quinone-redox":mpFamily("quinone-redox",[
  mpProduct("quinone-redox","hydroquinone","Quinone to hydroquinone (formal 2e⁻/2H⁺)","acid",0),
  mpProduct("quinone-redox","semiquinone","First electron to semiquinone (radical anion)","aprotic",1),
  mpRefPath("quinone-redox","two-electron","Sequential aprotic 1e⁻ + 1e⁻","aprotic","C₆H₄O₂ + 2e⁻ → C₆H₄O₂²⁻",[mpOverall("quinone-redox",1,"First reduction (formal semiquinone radical anion)"),mpOverall("quinone-redox",2,"Second reduction (formal dianion)")])
 ],"Ring drawings show connectivity, not alternating bond orders, spin density or delocalization. In aprotic media, formal sequential electron transfers differ from aqueous proton-coupled redox. Proton donors, ion pairing and side reactions can change observed behavior."),
 "aprotic-oxygen":mpFamily("aprotic-oxygen",[
  mpProduct("aprotic-oxygen","superoxide","One-electron oxygen reduction","aprotic",0),
  mpProduct("aprotic-oxygen","association","Li⁺ association (formal ion pair)","aprotic",1),
  mpRefPath("aprotic-oxygen","electroformation","Sequential formal Li₂O₂ formation","aprotic","O₂ + 2Li⁺ + 2e⁻ → Li₂O₂",[mpOverall("aprotic-oxygen",0,"Superoxide formation"),mpOverall("aprotic-oxygen",1,"Li⁺ association"),mpOverall("aprotic-oxygen",2,"Further electrochemical reduction")]),
  mpRefPath("aprotic-oxygen","disproportionation","Chemical disproportionation route (net 2e⁻)","aprotic","O₂ + 2Li⁺ + 2e⁻ → Li₂O₂",[mpOverall("aprotic-oxygen",0,"First superoxide formation"),mpOverall("aprotic-oxygen",1,"First Li⁺ association"),mpOverall("aprotic-oxygen",0,"Second superoxide formation"),mpOverall("aprotic-oxygen",1,"Second Li⁺ association"),mpOverall("aprotic-oxygen",3,"Chemical disproportionation")]),
  mpProduct("aprotic-oxygen","charging","Formal Li₂O₂ oxidation","aprotic",4)
 ],"LiO₂ association and Li₂O₂ formula-unit icons do not represent crystal structures, solvation or spin. These aprotic net sequences do not establish an actual battery charging mechanism, phase formation or reversible efficiency."),
 "copper-deposition":mpFamily("copper-deposition",[
  mpProduct("copper-deposition","cu2","Net Cu²⁺ deposition","aqueous",0),
  mpRefPath("copper-deposition","cu1-sequence","Cu²⁺ via formal Cu(I) intermediate","aqueous",0,[mpExtraStep("cu-i","Formal Cu²⁺ reduction to Cu(I)","aqueous","Cu²⁺ + e⁻ → Cu⁺"),mpOverall("copper-deposition",1,"Cu(I) reduction to metal")]),
  mpProduct("copper-deposition","cu1","Cu(I) reduction","aqueous",1),
  mpProduct("copper-deposition","disproportionation","Cu(I) disproportionation (chemical)","aqueous",2)
 ],"Cu denotes deposited metal, not a free solution atom. No nucleation rate, deposit morphology, surface regeneration or Cu(I) stability is inferred; complexation changes the accessible pathways."),
 "iodide-redox":mpFamily("iodide-redox",[
  mpProduct("iodide-redox","triiodide","Net triiodide reduction","aqueous",0),
  mpRefPath("iodide-redox","association-sequence","Triiodide via formal iodine release","aqueous",0,[mpExtraStep("dissociate","Reverse iodine association","aqueous","I₃⁻ ⇌ I₂ + I⁻"),mpOverall("iodide-redox",1,"Iodine reduction")]),
  mpProduct("iodide-redox","iodine","Iodine reduction","aqueous",1),
  mpProduct("iodide-redox","association","Iodine association (chemical equilibrium)","aqueous",2)
 ],"Aqueous/speciation reference, not a universal solvent model. Iodine association and electron transfer can be coupled; activity and solvent effects are not predicted. No transient radicals are assigned.")
});

function mpMedia(p){return mpMediaKeys.filter((_,i)=>Number.isInteger(p.overall[i])||typeof p.overall[i]==="string");}
function mpOptionMedia(p){return mpMedia(p).map(m=>'<option value="'+m+'">'+({acid:"Acid / acid reference",alkaline:"Alkaline",aprotic:"Aprotic reference",aqueous:"Aqueous / unspecified pH"}[m])+'</option>').join("");}

// Exact canonical species labels mapped to explicit composition; no formula parser.
function mpParse(eq){
 const sides=eq.split(/ → | ⇌ /);if(sides.length!==2)throw Error("Invalid equation: "+eq);
 return sides.map(side=>{const d={};for(const token of side.split(" + ")){const [,n,k]=token.match(/^(\d+)?(.+)$/)||[];if(!Object.hasOwn(mpSpecies,k)||!Number.isSafeInteger(Number(n||1))||Number(n||1)<=0)throw Error("Unknown or invalid species: "+token);d[k]=(d[k]||0)+Number(n||1);}return d;});
}
function mpSum(side){const sum=[0,0,0,0,0,0,0,0,0,0,0];for(const [k,n] of Object.entries(side)){if(!Object.hasOwn(mpSpecies,k)||!Number.isSafeInteger(n)||n<=0)throw Error("Invalid inventory: "+k);for(const [i,j] of [0,1,2,3,6,7,8,9,10,11,12].entries())sum[i]+=n*(mpSpecies[k][j]||0);}return sum;}
function mpDelta(a,b){const d={};for(const k of new Set([...Object.keys(a),...Object.keys(b)])){const n=(b[k]||0)-(a[k]||0);if(n)d[k]=n;}return d;}
function mpAdd(a,b){const d={...a};for(const [k,n] of Object.entries(b)){d[k]=(d[k]||0)+n;if(!d[k])delete d[k];}return d;}
function mpSame(a,b){return Object.keys(mpDelta(a,b)).length===0;}
function mpEquation(d){const side=s=>Object.entries(d).filter(([,n])=>n*s>0).map(([k,n])=>(Math.abs(n)===1?"":Math.abs(n))+k).join(" + ")||"—";return side(-1)+" → "+side(1);}
function mpTrace(id,path,medium){
 if(!Object.hasOwn(wsMechanisms,id)||!mpMediaKeys.includes(medium))throw Error("Unsupported reaction or medium");
 const p=wsMechanisms[id].paths.find(x=>x.id===path);if(!p)throw Error("Unsupported pathway");return mpValidatePath(id,p,medium);
}
function mpValidatePath(id,p,medium){
 if(!mpMedia(p).includes(medium)||![0,1,2].includes(p.sites)||!p.steps.length)throw Error("Unsupported medium or invalid pathway domain");
 const m=mpMediaKeys.indexOf(medium);let state=p.sites?{"*":p.sites}:{},net={},rows=[];
 for(const n of p.steps){
  let name,eq;
  if(n==="diss"){name="Dissociative adsorption";eq="O₂ + 2* → 2O*";}
  else if(n==="peroxide"){name="Further peroxide reduction (net reaction, not an elementary step)";eq=reactionDetails.hpor.equations[m?2:0][1];}
  else if(typeof n==="object"){name=n.name;eq=n.overall?reactionDetails[n.overall[0]].equations[n.overall[1]][1]:n.equations[m];}
  else{const [label,acid,alk]=reactionDetails[id].steps[n];name=label;eq=m?alk:acid;}
  const [left,right]=mpParse(eq),a=mpSum(left),b=mpSum(right);
  if(a.some((v,i)=>v!==b[i]))throw Error("Unbalanced step: "+eq);
  const before={...state};
  for(const [k,v] of Object.entries(left))if(mpSpecies[k][3]){if((state[k]||0)<v)throw Error("Unavailable surface state: "+eq);state[k]-=v;if(!state[k])delete state[k];}
  for(const [k,v] of Object.entries(right))if(mpSpecies[k][3])state[k]=(state[k]||0)+v;
  if(mpSum(state)[3]!==p.sites)throw Error("Site inventory changed");
  net=mpAdd(net,mpDelta(left,right));rows.push({id:id+"-"+(typeof n==="object"?n.id:n),name,eq,left,right,before,after:{...state},net:{...net}});
 }
 const overall=typeof p.overall[m]==="string"?p.overall[m]:reactionDetails[id].equations[p.overall[m]][1],expected=mpDelta(...mpParse(overall));
 if(!mpSame(net,expected)||!mpSame(state,p.sites?{"*":p.sites}:{}))throw Error("Path must regenerate sites and match net equation");
 return {rows,overall,net,sites:p.sites};
}
for(const [id,d] of Object.entries(wsMechanisms))for(const p of d.paths)for(const m of mpMedia(p))mpTrace(id,p.id,m);
function mpMolecule(k,x,y,ads=false){
 const g=mpSpecies[k][4],b=mpSpecies[k][5];
 const extent=axis=>Math.max(1,...g.map(a=>Math.abs(a[axis])+(a[0]==="H"?7:10)+1));
 const scale=ads?1:Math.min(1,24/extent(1),17/extent(2));
 if(k==="e⁻")return '<text x="'+x+'" y="'+(y+5)+'" text-anchor="middle" fill="#263e6c" font-weight="bold">e⁻</text>';
 let svg=ads&&g.length?'<path d="M'+x+' '+(y+26)+'L'+x+' '+y+'" stroke="#456273" stroke-width="2.5"/>':"";
 for(const [i,j] of b)svg+='<path d="M'+(x+g[i][1])+' '+(y+g[i][2])+'L'+(x+g[j][1])+' '+(y+g[j][2])+'" stroke="#456273" stroke-width="3"/>';
 for(const [a,dx,dy] of g){const X=x+dx,Y=y+dy,r=a==="H"?7:10;svg+='<circle cx="'+X+'" cy="'+Y+'" r="'+r+'" fill="'+({O:"#b63434",H:"#afc9ec",C:"#45545d",N:"#2d59a5",Cl:"#397b39",S:"#9a650f",Li:"#8655a4",Cu:"#a55932",I:"#6c4989"}[a])+'" stroke="#456273" stroke-width=".8"/><text x="'+X+'" y="'+(Y+3)+'" text-anchor="middle" fill="'+(a==="H"?"#182c46":"#fff")+'" font-size="9" font-weight="bold">'+a+'</text>';}
 return scale===1?svg:'<g transform="translate('+x+' '+y+') scale('+scale+') translate('+(-x)+' '+(-y)+')">'+svg+'</g>';
}
function mpSVG(row,medium,stacked=false){
 const bulkEntries=inventory=>Object.entries(inventory).filter(([k])=>!mpSpecies[k][3]);
 const rows=inventory=>Math.max(1,Math.ceil(bulkEntries(inventory).length/3));
 const panelHeight=207+64*(Math.max(rows(row.left),rows(row.right))-1);
 const side=(state,inventory,x,y,heading)=>{
  let s='<g transform="translate('+x+' '+y+')"><rect x="2" y="3" width="216" height="'+panelHeight+'" rx="8" fill="#f8faf8" stroke="#9caaa3"/><text x="110" y="21" font-size="13" font-weight="bold" text-anchor="middle">'+heading+'</text>';
  const list=Object.entries(state).flatMap(([k,n])=>Array(n).fill(k));if(!list.length)s+='<text x="110" y="76" font-size="12" text-anchor="middle">No surface state assumed</text>';
  list.forEach((k,i)=>{const X=list.length===1?110:65+90*i;s+='<rect x="'+(X-22)+'" y="94" width="44" height="25" rx="5" fill="#a0adbf" stroke="#456273"/><text x="'+X+'" y="111" text-anchor="middle" font-size="11">'+(k==="*"?"free *":"site")+'</text>'+mpMolecule(k,X,68,true);});
  s+='<path d="M17 130H203" stroke="#9caaa3"/><text class="mp-bulk-heading" x="110" y="143" text-anchor="middle" font-size="10">Electrolyte / gas / electrons</text>';
  const bulk=bulkEntries(inventory);bulk.forEach(([k,n],i)=>{const r=Math.floor(i/3),count=Math.min(3,bulk.length-3*r),X=110+(i%3-(count-1)/2)*65,Y=170+64*r;s+='<g class="mp-bulk-species"><g class="mp-bulk-molecule">'+mpMolecule(k,X,Y)+'</g><text class="mp-bulk-label" x="'+X+'" y="'+(Y+30)+'" text-anchor="middle" font-size="11">'+(n===1?"":n+" × ")+esc(k)+'</text></g>';});return s+'</g>';
 };
 return '<svg xmlns="http://www.w3.org/2000/svg" class="'+(stacked?"mp-diagram mp-diagram-stacked":"mp-diagram")+'" viewBox="'+(stacked?"0 0 220 "+(2*panelHeight+36):"0 0 464 "+(panelHeight+8))+'" role="img" aria-label="'+esc(row.eq)+'; schematic before and after states, '+esc(medium)+'"><title>'+esc(row.eq)+'</title><g font-family="system-ui,sans-serif" fill="#20362b">'+side(row.before,row.left,0,0,"Before")+side(row.after,row.right,stacked?0:244,stacked?panelHeight+31:0,"After")+(stacked?'<text x="110" y="'+(panelHeight+24)+'" font-size="23" text-anchor="middle" fill="#456273">↓</text>':'<text x="232" y="'+(panelHeight/2+6)+'" font-size="23" text-anchor="middle" fill="#456273">→</text>')+'</g></svg>';
}
function mpInventory(s){return Object.entries(s).map(([k,n])=>(n===1?"":n+" × ")+k).join(", ")||"not specified";}
function mpRender(id,path,m,i){
 const t=mpTrace(id,path,m),r=t.rows[i];if(!r)throw Error("Unsupported step");
 const signed=(n,k)=>Math.abs(n)+" "+k+" "+(n<0?"consumed":n>0?"produced":"net");
 return '<p class="meta">Step '+(i+1)+' of '+t.rows.length+' · '+esc(wsMechanisms[id].paths.find(p=>p.id===path).label)+'</p><h3>'+esc(r.name)+'</h3>'+mpSVG(r,m)+mpSVG(r,m,true)+chemEq(r.eq)+'<p class="model-scope">Surface before: '+esc(mpInventory(r.before))+'; after: '+esc(mpInventory(r.after))+'. Icons are schematic species, not coordinates or trajectories. Bonds are not calculated bond orders.</p><p><strong>Cumulative net bookkeeping:</strong> '+esc(["e⁻","H⁺","OH⁻"].map(k=>signed(r.net[k]||0,k)).join("; "))+'</p>'+chemEq(mpEquation(r.net))+'<p><strong>Complete pathway:</strong></p>'+chemEq(t.overall)+'<p class="model-scope">'+(t.sites?(i===t.rows.length-1?"Cycle complete: all "+t.sites+" site(s) regenerated.":"Surface inventory: "+t.sites+" conserved site(s)."):(i===t.rows.length-1?"Net product sequence complete; no surface states inferred.":"Net product bookkeeping only."))+'</p>';
}
function mpContext(id,url){
 const d=wsMechanisms[id];return '<p class="model-scope">'+esc(d.note)+'</p><p>Related: '+d.links.map(([r,l])=>'<a href="'+url(r)+'">'+esc(l)+'</a>').join(' · ')+'</p><details><summary>Scientific basis and limitations</summary><p>Formal stoichiometric teaching paths; no kinetics, activation barriers, probabilities, surface charge distribution or material-specific predictions. Independent scientific review pending.</p><ul>'+d.sources.map(([label,href])=>'<li><a href="'+href+'">'+esc(label)+'</a></li>').join("")+'</ul></details>';
}
// Compare complete stoichiometric paths in the same medium; never compare rates or energies implicitly.
function mpCompare(id,a,b,m){
 const A=mpTrace(id,a,m),B=mpTrace(id,b,m);
 return {a:A,b:B,sameNet:mpSame(A.net,B.net)};
}
function mpCompareOptions(id,path,m){
 return wsMechanisms[id].paths.filter(p=>p.id!==path&&mpMedia(p).includes(m));
}
function mpCompareMarkup(id,a,b,m){
 const d=mpCompare(id,a,b,m),label=p=>wsMechanisms[id].paths.find(x=>x.id===p).label;
 const card=(p,t)=>'<article class="mp-compare-card"><h4>'+esc(label(p))+'</h4>'+chemEq(t.overall)+'<p class="model-scope">'+t.rows.length+' formal events · '+(t.sites?t.sites+' modeled sites':'no surface states assumed')+'</p><ol>'+t.rows.map(r=>'<li><strong>'+esc(r.name)+'</strong>'+chemEq(r.eq)+'<p class="model-scope">'+esc(mpInventory(r.before))+' → '+esc(mpInventory(r.after))+'</p></li>').join("")+'</ol></article>';
 return '<p class="notice">'+(d.sameNet?"Same net species balance; this does not establish a common microscopic mechanism.":"Different net species balances; do not compare rates or free-energy profiles without a common reference.")+'</p><div class="mp-compare-grid">'+card(a,d.a)+card(b,d.b)+'</div>';
}
// Only the original CHE models with matching canonical stoichiometry are embedded.
// G values in eV per written reaction event, relative to the starting state.
// Adsorption of molecular O2 is not a separate CHE state.
const mpEnergySpec={
 "orr-chemistry/associative":{labels:["O₂ + *","OOH*","O*","OH*","2H₂O + *"],fields:[["oh","ΔG(OH*) (eV)",1,-2,4],["o","ΔG(O*) (eV)",2.6,-2,6],["ooh","ΔG(OOH*) (eV)",4.2,0,7]],U:0.9,model:"che",ref:"https://doi.org/10.1021/jp047349j",note:"CHE reference H₂/H₂O and O₂; implicit water/proton bookkeeping. Separate molecular O₂ adsorption is not resolved. One electron consumed per CHE step."},
 "oer/aem":{labels:["*","OH*","O*","OOH*","O₂ + *"],fields:[["oh","ΔG(OH*) (eV)",1,-2,4],["o","ΔG(O*) (eV)",2.6,-2,6],["ooh","ΔG(OOH*) (eV)",4.2,0,7]],U:1.5,model:"oer-che",ref:"https://doi.org/10.1021/jp047349j",note:"Conventional AEM CHE: H₂/H₂O reference; four one-electron oxidation steps. No lattice oxygen free energies are supplied."},
 "her/volmer-heyrovsky":{labels:["*","H*","H₂ + *"],fields:[["h","ΔG(H*) (eV)",0.1,-2,2]],U:-0.1,model:"her-che",ref:"https://doi.org/10.1021/jp047349j",note:"H* referenced to ½H₂. Acid-reference Volmer–Heyrovsky sequence, one electron consumed per step; no Tafel pair or water-dissociation energy is assumed."}
};
function mpEnergy(id,path,m,p){
 const s=mpEnergySpec[id+"/"+path];if(!s||m!=="acid")throw Error("No matching CHE profile for this pathway and medium");
 if(!Number.isFinite(p.U)||p.U< -1||p.U>3)throw Error("Potential must be finite and between −1 and 3 V vs RHE");
 for(const [k,l,,lo,hi] of s.fields)if(!Number.isFinite(p[k])||p[k]<lo||p[k]>hi)throw Error(l+" outside teaching input domain");
 const g=s.model==="che"?che(p.oh,p.o,p.ooh,p.U):s.model==="oer-che"?oerCHE(p.oh,p.o,p.ooh,p.U):herCHE(p.h,p.U);
 const delta=g.slice(1).map((x,i)=>x-g[i]);return {g,delta,labels:s.labels};
}
function mpEnergySVG(r){
 const min=Math.min(...r.g),max=Math.max(...r.g),pad=Math.max(.15,(max-min)*.1),lo=min-pad,hi=max+pad;
 const y=v=>172-(v-lo)/(hi-lo)*134,x=i=>54+i*284/(r.g.length-1);
 return '<svg class="mp-energy-svg" viewBox="0 0 392 212" role="img" aria-label="Relative state free energies in eV; no activation barriers"><title>Relative free energy, eV per written reaction</title><rect width="392" height="212" fill="#f8faf8" rx="8"/><g fill="#20362b" font-size="10" font-family="system-ui,sans-serif"><text x="12" y="16">G (eV)</text><path d="M38 27V180H365" fill="none" stroke="#667b70"/>'+[lo,(lo+hi)/2,hi].map(v=>'<text x="35" y="'+(y(v)+3)+'" text-anchor="end">'+v.toFixed(2)+'</text>').join("")+r.g.slice(1).map((v,i)=>'<path d="M'+(x(i)+15)+' '+y(r.g[i])+'L'+(x(i+1)-15)+' '+y(v)+'" stroke="#7b9188" stroke-dasharray="3 4" fill="none"/>').join("")+r.g.map((v,i)=>'<path d="M'+(x(i)-15)+' '+y(v)+'H'+(x(i)+15)+'" stroke="#225d45" stroke-width="3"/><text x="'+x(i)+'" y="'+(y(v)-6)+'" text-anchor="middle">'+v.toFixed(2)+'</text><text x="'+x(i)+'" y="197" text-anchor="middle">'+(i+1)+'</text>').join("")+'</g></svg>';
}
// Optional thermodynamic bookkeeping for user-provided step energies, not inferred DFT data.
function mpUserEnergy(id,path,m,p){
 const t=mpTrace(id,path,m),g=[0],delta=[],labels=["Start"];
 if(!Number.isFinite(p.dU)||Math.abs(p.dU)>3)throw Error("Potential offset must be finite and within ±3 V");
 for(const [i,r] of t.rows.entries()){
  const value=p["step"+i];if(!Number.isFinite(value)||Math.abs(value)>50)throw Error("Supply every step energy at the same reference potential (±50 eV).");
  const e=(r.right["e⁻"]||0)-(r.left["e⁻"]||0),v=value-e*p.dU;
  delta.push(v);g.push(g.at(-1)+v);labels.push("Step "+(i+1));
 }
 return {g,delta,labels,user:true};
}
function mpUserEnergyFields(id,path,m){
 const t=mpTrace(id,path,m);
 return '<p class="model-scope">No matched free-energy profile for this pathway and representation. An automatically calculated energy diagram is deliberately withheld. You may instead supply independently justified step reaction free energies at one common reference potential, composition and temperature. For potential offset ΔU, ΔG(ΔU)=ΔG(0)−νe ΔU in eV per written event, with νe positive for electrons released. This assumes fixed other chemical potentials and no explicit field, coverage or double-layer response. It is not a DFT or kinetic model.</p><div class="mp-energy-fields"><label>Potential offset ΔU (V)<input type="number" step="0.05" min="-3" max="3" value="0" data-mp-energy="dU"></label>'+t.rows.map((r,i)=>'<label>Step '+(i+1)+' · '+esc(r.name)+' (eV)<input type="number" step="0.01" min="-50" max="50" placeholder="Enter source value" data-mp-energy="step'+i+'"></label>').join("")+'</div><div id="mp-energy-result" aria-live="polite"></div><p class="model-scope">No default energies or common equilibrium potential are assumed. For a purely chemical step νe=0. Do not mix energies referenced to different reaction inventories, pH or potential scales.</p>';
}
const mpIconSpecies={"no3rr":"NO₃⁻","nrr":"N₂","alcohol-oxidation":"C₂H₅OH","chloride-oxidation":"Cl₂","co-oxidation":"CO","formic-oxidation":"HCOOH","co-reduction":"CO","ammonia-oxidation":"NH₃","urea-oxidation":"CH₄N₂O","sulfite-oxidation":"SO₃²⁻","quinone-redox":"C₆H₄O₂","aprotic-oxygen":"Li₂O₂","copper-deposition":"Cu","iodide-redox":"I₃⁻"};
function mpCardIcon(id){
 const k=mpIconSpecies[id];if(!k)return atlasIcon("Reactions");
 return '<svg class="mp-card-icon" viewBox="0 0 80 46" role="img" aria-label="'+esc(k)+'"><title>'+esc(k)+'</title>'+mpMolecule(k,40,23)+'</svg>';
}

function mpEnergyFields(id,path,m,url){
 const s=mpEnergySpec[id+"/"+path];
 if(!s||m!=="acid")return mpUserEnergyFields(id,path,m);
 const input=(k,l,v,lo,hi)=>'<label>'+esc(l)+'<input type="number" step="0.05" min="'+lo+'" max="'+hi+'" value="'+v+'" data-mp-energy="'+k+'"></label>';
 return '<p>Illustrative user-adjustable energies, 298.15 K, unit standard activities and H₂ fugacity, potential vs RHE. Free energies are relative to the start in eV per written reaction event. '+esc(s.note)+' No activation barriers, kinetics, measured onset or material-specific prediction.</p><div class="mp-energy-fields">'+input("U","Potential U (V vs RHE)",s.U,-1,3)+s.fields.map(f=>input(...f)).join("")+'</div><div id="mp-energy-result" aria-live="polite"></div><p><a href="'+url("explore/"+s.model)+'">Open original CHE model</a> · <a href="'+s.ref+'">CHE scientific basis</a></p>';
}
function mpEnergyOutput(r){
 return mpEnergySVG(r)+'<table class="mp-energy-table"><thead><tr><th>State</th><th>G (eV)</th><th>ΔG from previous (eV)</th></tr></thead><tbody>'+r.g.map((v,i)=>'<tr><td>'+esc(r.labels[i])+'</td><td>'+v.toFixed(3)+'</td><td>'+(i?r.delta[i-1].toFixed(3):"—")+'</td></tr>').join("")+'</tbody></table><p class="model-scope">Dashed connections are visual guides between thermodynamic states, not transition-state profiles.</p>';
}

function wsMechanismMarkup(id,url,library=false){
 if(!Object.hasOwn(wsMechanisms,id))return "";
 const d=wsMechanisms[id],opts=d.paths.map(p=>'<option value="'+p.id+'">'+esc(p.label)+'</option>').join("");
 return '<section class="science-figure mechanism-player" data-reaction="'+id+'"><div class="fig-title">Formal illustrative molecular pathways</div><p>Select one balanced illustrative pathway; a net reaction does not establish a sequence. A proposed elementary mechanism requires material-specific evidence. Thermodynamic energy profiles below describe state free energies, not activation barriers or rates.</p><p><a id="mp-share" href="'+url("mechanism-library")+'">Link to selected family, branch, medium and step</a></p><p id="mp-medium-context" class="model-scope"></p><div class="ws-buttons">'+(library?'<label>Reaction<select id="mp-reaction">'+Object.entries(wsMechanisms).map(([k,v])=>'<option value="'+k+'">'+v.title+'</option>').join("")+'</select></label>':"")+'<label>Pathway<select id="mp-path">'+opts+'</select></label><label>Representation<select id="mp-medium">'+mpOptionMedia(d.paths[0])+'</select></label><button type="button" id="mp-prev">Previous</button><button type="button" id="mp-next">Next</button><button type="button" id="mp-play">Play steps</button><button type="button" id="mp-reset">Reset</button><button type="button" id="mp-export">Export SVG</button></div><div id="mp-output" aria-live="polite">'+mpRender(id,d.paths[0].id,mpMedia(d.paths[0])[0],0)+'</div><div class="atom-legend"><span><i style="background:#b63434"></i> Oxygen</span><span><i style="background:#afc9ec"></i> Hydrogen</span><span><i style="background:#45545d"></i> Carbon</span><span><i style="background:#2d59a5"></i> Nitrogen</span><span><i style="background:#397b39"></i> Cl</span><span><i style="background:#9a650f"></i> S</span><span><i style="background:#8655a4"></i> Li</span><span><i style="background:#a55932"></i> Cu</span><span><i style="background:#6c4989"></i> I</span><span><i style="background:#a0adbf"></i> Catalyst site</span></div><div id="mp-context">'+mpContext(id,url)+'</div><details id="mp-comparison"><summary>Compare reaction pathways</summary><div id="mp-compare-controls"></div><div id="mp-compare-output" aria-live="polite"></div></details><details id="mp-energetics"><summary>Thermodynamic free-energy exploration</summary><div id="mp-energy-controls"></div></details></section>';
}
let wsMechanismTimer=null;
function wsMountMechanism(url,query=null){
 if(wsMechanismTimer!==null){clearInterval(wsMechanismTimer);wsMechanismTimer=null;}
 const root=document.querySelector(".mechanism-player");if(!root)return;
 let id=Object.keys(wsMechanisms).find(k=>k===root.dataset.reaction),i=0;if(!id)return;
 const el=k=>document.getElementById("mp-"+k),path=()=>wsMechanisms[id].paths.find(p=>p.id===el("path").value)?.id||wsMechanisms[id].paths[0].id,medium=()=>{const allowed=mpMedia(wsMechanisms[id].paths.find(p=>p.id===path()));return allowed.find(m=>m===el("medium").value)||allowed[0];},reduce=matchMedia("(prefers-reduced-motion: reduce)");
 const stop=()=>{if(wsMechanismTimer!==null)clearInterval(wsMechanismTimer);wsMechanismTimer=null;el("play").textContent="Play steps";};
 const draw=()=>{const t=mpTrace(id,path(),medium());el("output").innerHTML=mpRender(id,path(),medium(),i);el("prev").disabled=i===0;el("next").disabled=i===t.rows.length-1;el("play").disabled=reduce.matches;el("medium-context").textContent="Selected convention: "+el("medium").selectedOptions[0].textContent+" · Formal illustrative pathway; see assigned scientific basis below.";el("share").href=kgURL({route:el("reaction")?"mechanism-library":"learn/"+id,anchor:el("reaction")?"":"mechanism",params:{reaction:id,path:path(),medium:medium(),step:i+1}},url);};
 el("prev").onclick=()=>{stop();i=Math.max(0,i-1);draw();};
 el("next").onclick=()=>{stop();i=Math.min(mpTrace(id,path(),medium()).rows.length-1,i+1);draw();};
 const aux=()=>{
  const choices=mpCompareOptions(id,path(),medium()),box=el("compare-controls"),out=el("compare-output");
  box.innerHTML=choices.length?'<label>Compare with<select id="mp-compare-path">'+choices.map(p=>'<option value="'+p.id+'">'+esc(p.label)+'</option>').join("")+'</select></label>':'<p class="model-scope">No second path is available in this medium for this reaction family.</p>';
  const compare=()=>{out.innerHTML=choices.length?mpCompareMarkup(id,path(),el("compare-path").value,medium()):"";};
  if(choices.length)el("compare-path").onchange=compare;compare();
  const ec=el("energy-controls");ec.innerHTML=mpEnergyFields(id,path(),medium(),url);
  const fields=[...ec.querySelectorAll("[data-mp-energy]")],res=el("energy-result");
  if(res){const update=()=>{try{const input=Object.fromEntries(fields.map(e=>[e.dataset.mpEnergy,e.value.trim()===""?NaN:Number(e.value)]));res.innerHTML=mpEnergyOutput(Object.hasOwn(input,"dU")?mpUserEnergy(id,path(),medium(),input):mpEnergy(id,path(),medium(),input));}catch(e){res.textContent=e.message;}};for(const e of fields)e.oninput=update;update();}
 };
 const reset=()=>{stop();i=0;draw();aux();};const setMedia=()=>{const old=medium(),p=wsMechanisms[id].paths.find(x=>x.id===path());el("medium").innerHTML=mpOptionMedia(p);if(mpMedia(p).includes(old))el("medium").value=old;};el("path").onchange=()=>{setMedia();reset();};el("medium").onchange=reset;el("reset").onclick=reset;
 if(el("reaction"))el("reaction").onchange=()=>{const selected=Object.keys(wsMechanisms).find(k=>k===el("reaction").value);if(!selected)return;id=selected;root.dataset.reaction=id;el("path").innerHTML=wsMechanisms[id].paths.map(p=>'<option value="'+p.id+'">'+esc(p.label)+'</option>').join("");el("context").innerHTML=mpContext(id,url);setMedia();reset();};
 el("play").onclick=()=>{if(reduce.matches)return;if(wsMechanismTimer!==null){stop();return;}i=0;draw();el("play").textContent="Pause";wsMechanismTimer=setInterval(()=>{if(!root.isConnected){clearInterval(wsMechanismTimer);wsMechanismTimer=null;return;}if(reduce.matches||i===mpTrace(id,path(),medium()).rows.length-1){stop();draw();return;}i++;draw();},2200);};
 el("export").onclick=()=>{const row=mpTrace(id,path(),medium()).rows[i];wsDownload("atlas-"+id+"-"+path()+"-"+medium()+"-"+(i+1)+".svg",mpSVG(row,medium()),"image/svg+xml");};if(el("reaction")&&Object.hasOwn(wsMechanisms,query?.get("reaction"))){el("reaction").value=query.get("reaction");el("reaction").onchange();}const requestedPath=query?.get("path");if(wsMechanisms[id].paths.some(p=>p.id===requestedPath)){el("path").value=requestedPath;setMedia();}const requestedMedium=query?.get("medium");if(mpMedia(wsMechanisms[id].paths.find(p=>p.id===path())).includes(requestedMedium))el("medium").value=requestedMedium;const requestedStep=Number(query?.get("step"));if(Number.isInteger(requestedStep)&&requestedStep>=1&&requestedStep<=mpTrace(id,path(),medium()).rows.length)i=requestedStep-1;draw();aux();
}
const legacyReactionSectionV05=reactionSection;
reactionSection=function(id,url){const html=legacyReactionSectionV05(id);return html.replace('<h2 id="mechanism">Reaction mechanism and pathways</h2>','<h2 id="mechanism">Reaction mechanism and pathways</h2>'+wsMechanismMarkup(id,url));};

function wsLabDiagnostics(exp,p,result){
 if(cIsExperiment(exp.id))return cDiagnostics(exp,p,result);
 let html="";
 if(wsIsKineticCV(exp.id)){
  const surface=exp.id==="cv-surface-kinetic",t=r=>surface?r[8]:r[0],frac=surface?"Immobilized Red fraction":"Surface Red concentration / total";
  html='<section class="kinetic-cv-diagnostics"><h3>'+frac+'</h3>'+wsPlot(result.rows.map(r=>[t(r),r[5]]),["Time (s)",frac],result.rows.map(r=>[t(r),r[6]]),{yDomain:[0,1]})+'<p class="model-scope">Solid: finite-rate boundary state; dashed: equilibrium reference. Ox fraction = 1 − Red fraction. '+(surface?"Coverage is normalized to fixed total Γ; bin-end time is used.":"Only the interfacial fraction is shown; the bulk composition is uniform initially and fixed at infinity.")+'</p><h3>Cumulative Faradaic charge (solver bookkeeping)</h3>'+wsPlot(result.rows.map(r=>[t(r),r[7]*1e6]),["Time (s)","Signed charge (µC)"])+'<p class="model-scope">Negative charge denotes reduction. '+(surface?"Q = −nFAΓ(θRed − θRed,0); bin-mean current integrates exactly to this charge.":"Charge integrates the piecewise-constant Faradaic flux over each numerical bin.")+' Transfer to the general CV analyzer uses sampled measured current; its trapezoid integration can differ from the solver-bin charge, particularly near reversal or with charging/noise. Not an ECSA measurement.</p></section>';
 }
 if(exp.id==="cv")html='<h3>Reconstructed reported potential waveform</h3>'+wsPlot(result.rows.map(r=>[r[0],r[2]]),["Time (s)","Reported E−E°′ (V)"],result.rows.map(r=>[r[0],r[1]]));
 if(exp.id==="rrde"){
  const valid=result.rows.filter(r=>-r[1]>=.01&&r[2]>=0&&r[2]/p.collection<=-r[1]);
  html='<h3>Ring channel</h3>'+wsPlot(result.rows.map(r=>[r[0],r[2]*1000]),["Potential vs RHE (V)","Ring current (µA)"],result.rows.map(r=>[r[0],r[4]*1000]));
  if(valid.length>1){
   const nPoints=valid.map(r=>[r[0],rrde(r[1],r[2],p.collection).n]);
   html+='<section id="rrde-apparent-n"><h3>Apparent electron-transfer number</h3><p class="model-scope">Physical display range: 2–4 electrons per O₂. Retained values: '+Math.min(...nPoints.map(r=>r[1])).toFixed(3)+'–'+Math.max(...nPoints.map(r=>r[1])).toFixed(3)+'.</p>'+wsPlot(nPoints,["Potential vs RHE (V)","Apparent n"],null,{xDomain:[.15,1.05],scatter:result.rows.slice(result.rows.indexOf(valid[0]),result.rows.indexOf(valid.at(-1))+1).some(r=>!valid.includes(r))})+'<p class="model-scope">Retained samples only; disk magnitude ≥ 0.01 mA and conventional 2e/4e two-product bounds. When rejected samples occur within the retained range, individual points are displayed without connecting across gaps. Missing samples are not assigned an electron number. Detector recovery, interfering current and chemical loss can bias this inference. No numerical smoothing is applied.</p></section>';
  }else html+='<p class="notice">Apparent electron-transfer number not plotted: fewer than two samples meet the disk-current and two-product validity criteria.</p>';
 }
 if(exp.id==="chrono"){
  const xmax=4*Math.sqrt(p.diff*p.time)*1e4;
  html='<h3>Ideal planar concentration profile</h3>'+wsPlot(wsLin(0,xmax).map(x=>[x,diffusionFraction(x,p.diff,p.time)]),["Distance (µm)","C/Cbulk"],wsLin(0,xmax).map(x=>[x,diffusionFraction(x,p.diff,p.time/4)]))+'<p class="model-scope">Solid: final time; dashed: one-quarter duration. This perfectly absorbing boundary model excludes the additive charging branch.</p>';
 }
 if(exp.id==="ir")html='<h3>Sample minus reference spectrum</h3>'+wsPlot(result.rows.map(r=>[r[0],r[3]]),["Wavenumber (cm⁻¹)","Difference absorbance"]);
 if(exp.id==="eis")html='<h3>Ideal circuit used in this experiment</h3>'+generalFigure("impedance");
 return html;
}
function wsAuditMarkup(url){
 const a=(r,t)=>'<a href="'+url(r)+'">'+esc(t)+'</a>';
 const head='<p class="notice">This register distinguishes software regression coverage, assigned literature and independent scientific review. An assigned reference is not evidence that every statement has been verified.</p>';
 const articles=topics.map(t=>{const assigned=assignedTopicRefs(t),explicit=Object.hasOwn(topicRefs,t.id);
  return '<details class="panel"><summary>'+esc(t.title)+'</summary><p>'+a("learn/"+t.id,"Open article")+' · Independent scientific review pending.</p><p>'+(!assigned.length?"Topic-specific verification pending.":explicit?"Assigned source records:":"General or fallback references (same as article):")+'</p>'+(assigned?.length?'<ul>'+assigned.map(i=>'<li><a href="'+esc(sources[i][1])+'">'+esc(sources[i][0])+'</a><br><span class="model-scope">'+esc(sources[i][2])+'</span></li>').join("")+'</ul>':"")+'</details>';}).join("");
 const tools=models.map(m=>'<details class="panel"><summary>'+esc(m.title)+'</summary><p>'+a("explore/"+m.id,"Open model")+' · Default-value and finite-output regression coverage.</p><p>'+esc(m.scope)+'</p><p>Independent scientific review pending; domain-specific testing is still required.</p>'+modelSourceMarkup(m)+'</details>').join("");
 return head+reviewStatusTable(url)+'<p><a href="https://github.com/ElectroChemAtlas/electrochematlas.github.io/blob/main/AUDIT.md">Audit methodology and source scope</a> · <a href="https://github.com/ElectroChemAtlas/electrochematlas.github.io/blob/main/SCIENTIFIC_REVIEW.md">Scientific review history</a></p><h2>'+topics.length+' article review records</h2>'+articles+'<h2>'+models.length+' model review records</h2>'+tools+'<h2>'+libMaterials.length+' material review records</h2>'+libMaterials.map(m=>'<details class="panel"><summary>'+esc(m[2])+'</summary><p>'+a("materials/"+m[0],"Open profile")+'</p>'+libSources(m[10])+'</details>').join("")+'<h2>'+libMethods.length+' characterization review records</h2>'+libMethods.map(m=>'<details class="panel"><summary>'+esc(m[1])+'</summary><p>'+a("characterization/"+m[0],"Open profile")+'</p>'+libSources(m[10])+'</details>').join("");
}

function reviewStatusTable(url){
 // Statuses are independent evidence dimensions, not a promotion ladder.
 // The existing review register documents source-identity checks and selected benchmarks.
 const reviewHistory="https://github.com/ElectroChemAtlas/electrochematlas.github.io/blob/main/SCIENTIFIC_REVIEW.md";
 const audit="https://github.com/ElectroChemAtlas/electrochematlas.github.io/blob/main/AUDIT.md";
 const targetedSources=new Set(["orr-chemistry","tafel-method","diffusion","interface"]);
 const benchmarks=new Set(["cv"]);
 const rows=[...topics.map(t=>({title:t.title,route:"learn/"+t.id,type:"Lesson",statuses:["draft",...(targetedSources.has(t.id)?["source checked"]:[])],note:targetedSources.has(t.id)?"Selected supporting source identities checked in audit history; not claim-by-claim verification.":"Independent claim-level review pending.",href:audit})),...models.map(m=>({title:m.title,route:"explore/"+m.id,type:"Model",statuses:["draft",...(benchmarks.has(m.id)?["numerically benchmarked"]:[])],note:benchmarks.has(m.id)?"CV peak, scaling and convergence benchmarks described in scientific review history.":"Default/finite-output regression coverage; not a physical benchmark.",href:reviewHistory})),...libMaterials.map(m=>({title:m[2],route:"materials/"+m[0],type:"Material",statuses:["draft"],note:"Assigned references; independent review pending.",href:reviewHistory})),...libMethods.map(m=>({title:m[1],route:"characterization/"+m[0],type:"Technique",statuses:["draft"],note:"Assigned references; independent review pending.",href:reviewHistory}))];
 return '<section class="panel"><h2>Filterable scientific evidence register</h2><p>Draft means independent review is outstanding. Source checked refers only to the specifically documented source identity or reference check, not full-text or claim validation. Numerically benchmarked denotes a documented comparison, not scientific certification. No independent reviewer is recorded here.</p><p><a href="https://github.com/ElectroChemAtlas/electrochematlas.github.io/blob/main/SCIENTIFIC_BENCHMARKS.md">Targeted scientific benchmark protocol and source identities</a> — analytical fixtures and experimental verification gaps; independent human sign-off remains outstanding.</p><div class="data-fields"><label>Evidence status<select id="review-filter"><option value="all">All records</option><option>draft</option><option>source checked</option><option>numerically benchmarked</option><option>independently reviewed</option></select></label><label>Find a resource<input type="search" id="review-query"></label></div><p id="review-count" role="status">'+rows.length+' records</p><div class="tablewrap"><table><caption>Evidence register · current catalog version '+ATLAS_VERSION+'; exact historical review date/build/reviewer not recorded for these entries</caption><thead><tr><th>Resource</th><th>Status</th><th>Evidence and scope</th><th>Reviewer / date / build</th></tr></thead><tbody id="review-rows">'+rows.map(e=>'<tr data-status="'+esc(e.statuses.join("|"))+'"><td><a href="'+url(e.route)+'">'+esc(e.title)+'</a><br><small>'+esc(e.type)+'</small></td><td>'+esc(e.statuses.join(" · "))+'</td><td>'+esc(e.note)+' <a href="'+e.href+'">Evidence record</a></td><td>Not recorded</td></tr>').join("")+'</tbody></table></div></section>';
}
