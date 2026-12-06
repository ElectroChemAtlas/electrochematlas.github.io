const protocols = [
  [
    "Three-electrode CV",
    "cv-method",
    "Identify a reversible solution response.",
    "Use a clean planar WE, a stable RE and a sufficiently large CE. Record geometric area and electrolyte composition.",
    "Run the electrolyte blank in the selected window, then a reversible probe at several scan rates. Retain forward and reverse scans.",
    "Compare ΔEₚ, peak ratios and iₚ/√v. Repeat after returning to the first scan rate to expose drift.",
  ],
  [
    "Reference and iR calibration",
    "ohmic",
    "Place potentials on a reproducible scale.",
    "Record reference filling solution, temperature, junction and tip placement. Preserve uncorrected potential and current.",
    "Compare RE against a calibrated standard in the intended medium. Determine Ru by a suitable high-frequency intercept or current interrupt. Record prior compensation.",
    "Repeat calibration at the end. A common shift of peaks suggests a reference change; a shift proportional to signed current suggests iR.",
  ],
  [
    "Oxygen RDE polarization",
    "rotation",
    "Identify regions of transport and mixed control.",
    "Use a smooth flush disk with characterized film loading. Record gas composition, pressure, saturation and temperature.",
    "Collect matched inert-gas scans, then oxygenated polarization at a series such as 400, 900 and 1600 rpm after equilibration. Use material-appropriate potential limits.",
    "Inspect plateau magnitude versus √ω and remeasure the first speed. Hysteresis with elapsed time suggests state changes or film loss.",
  ],
  [
    "Ring–disk collection",
    "collection",
    "Measure peroxide leaving an oxygen-reducing disk.",
    "Use a bipotentiostat with independently controlled disk and Pt ring, common reference and counter. Document ring and disk areas.",
    "Measure N with a reversible probe. In the actual electrolyte map a peroxide oxidation plateau and blank. In acid, 1.2 V vs RHE is a trial ring potential; confirm quantitative recovery for the actual Pt surface.",
    "Compare ring background, known-peroxide response and independent assay. Pt oxide or adsorbed chloride may suppress response. Hydrogen oxidation can inflate the signal. Slow sweeps or steps reduce transit mismatch.",
  ],
  [
    "Peroxide reactivity and loss",
    "peroxide",
    "Distinguish secondary electroreduction from chemical consumption.",
    "Prepare matched electrolyte-only, bare support and catalyst conditions. Measure initial peroxide concentration independently.",
    "Compare initially deoxygenated scans with and without a known peroxide addition. Separately monitor concentration at open circuit over matched times.",
    "OCP loss establishes consumption, while current establishes an electrochemical response. Decomposition regenerates O₂ and can feed ORR. Check oxygen and include assay recovery controls.",
  ],
  [
    "Impedance quality checks",
    "impedance",
    "Test linearity and stationarity before assigning an arc.",
    "Record the DC bias, steady current, cell geometry and wiring. Select a small perturbation relative to the local response.",
    "Collect a frequency series after stabilization, repeat it and change amplitude. Compare a dummy circuit using the same leads.",
    "Inspect high-frequency lead response and low-frequency drift. Consider Kramers–Kronig consistency before model fitting. Multiple circuits may reproduce one spectrum.",
  ],
  [
    "Surface-charge integration",
    "area",
    "Estimate probe-accessible surface area from charge.",
    "Select a justified surface reaction and document the material, electrolyte, scan limits and scan rate.",
    "Integrate one branch after a documented background subtraction. Repeat the baseline selection and compare independently prepared electrodes.",
    "Report charge, conversion density and sensitivity to limits. For Pd, absorbed hydrogen may contribute charge outside a pure adsorption model.",
  ],
];
const paths = [
  [
    "First principles",
    "Follow charge from a balanced half-reaction to a measured current.",
    "electron-balance cell potential interface exchange diffusion cv-method validation",
  ],
  [
    "Experimental electrochemistry",
    "Set up the cell, test the instrument and interpret the controls.",
    "cell reference-scale ohmic cv-method diffusion rotation collection impedance validation",
  ],
  [
    "Electrocatalysis researcher",
    "Connect surface kinetics, transport and product selectivity.",
    "exchange tafel-method rotation collection area orr-chemistry orr-balance peroxide pd-case spectroscopy validation",
  ],
];
const trouble = [
  [
    "Peroxide yield above 100%",
    "orr-balance",
    "Excess R, underestimated D or an underestimated N lowers apparent n. Reconstruct currents with the original areas and verify both baselines before changing a catalyst hypothesis.",
  ],
  [
    "Pd appears to give two electrons",
    "pd-case",
    "Repeat with bare GC, matched loading and an independent peroxide assay. Compare an inert-gas run near H evolution. A ring signal alone does not identify its source.",
  ],
  [
    "ECSA changes between cycles",
    "area",
    "Compare baseline limits and scan history, then probe dissolution, agglomeration and accessibility independently. A smaller charge may also reflect changed adsorption stoichiometry.",
  ],
  [
    "CV peaks move apart",
    "cv-method",
    "Check signed iR loss as current increases, compare slower scans and a reference probe. Kinetic limitations can also widen peak separation.",
  ],
  [
    "Tafel slope steepens",
    "tafel-method",
    "Vary rotation and check area-specific ohmic loss. Refit a steady window away from onset and the limiting plateau.",
  ],
  [
    "Reference potential drifts",
    "reference-scale",
    "Compare against a second reference before and after the run. A common shift across multiple probes supports a reference contribution.",
  ],
  [
    "Potential shifts with current",
    "ohmic",
    "Measure Ru and verify whether the instrument already corrected the exported channel. Residual ohmic loss changes sign when the current changes sign.",
  ],
  [
    "Ring spikes trail the disk",
    "collection",
    "Step the disk and measure ring delay at multiple rotations. Compare with electrical pickup under a dummy load. Oxygen chemistry can also change the transient.",
  ],
  [
    "An inductive loop appears",
    "impedance",
    "Repeat with a dummy circuit, shorter leads and a stabilized bias. Persistence only in the working cell supports a cell-dependent process but does not identify an intermediate.",
  ],
  [
    "Noisy current near onset",
    "validation",
    "Measure blank variance and compare current range, shielding and grounding under identical bandwidth. Near the noise floor, current ratios can swing even at constant selectivity.",
  ],
  [
    "Catalyst activity declines",
    "area",
    "Track reference stability, transport plateau, mass loss and surface charge separately. A falling geometric current can reflect either fewer accessible sites or lower specific activity.",
  ],
  [
    "Counter-electrode contamination",
    "cell",
    "Compare a divided counter compartment and analyze the working surface for transferred species. Control for the resistance change caused by the separator.",
  ],
  [
    "Normalized datasets disagree",
    "orr-balance",
    "Recover amperes from each trace, document mass, geometric or ECSA denominator, and recompute on one stated basis. Independent ring and disk areas generally do not cancel.",
  ],
];
const glossary = {
  OCP: "Open-circuit potential at zero external current.",
  WE: "Working electrode, where the reaction under study occurs.",
  RE: "Reference electrode defining the potential scale.",
  CE: "Counter electrode carrying the balancing cell current.",
  ECSA: "Electrochemically active surface area accessible to a specified probe.",
  RDE: "Rotating disk electrode for controlled hydrodynamic transport.",
  RRDE: "Rotating ring–disk electrode for generator–collector measurements.",
  ORR: "Oxygen reduction reaction.",
  HER: "Hydrogen evolution reaction.",
  HOR: "Hydrogen oxidation reaction.",
  OER: "Oxygen evolution reaction.",
  HPRR: "Hydrogen peroxide reduction reaction.",
  HPOR: "Hydrogen peroxide oxidation reaction.",
  EIS: "Electrochemical impedance spectroscopy.",
  Overpotential:
    "Interfacial potential minus the equilibrium potential for a specified reaction.",
  Activity: "Dimensionless thermodynamic measure relative to a standard state.",
  "Current density":
    "Current divided by the explicitly stated normalization area.",
  "Faradaic efficiency":
    "Charge attributable to a specified product divided by total passed charge.",
};
const sources = [
  [
    "IUPAC Gold Book · Thickness of electrical double layer",
    "https://goldbook.iupac.org/terms/view/T06343",
    "Diffuse-layer screening and ionic concentration convention.",
  ],
  [
    "Pine Research · MSR evo Electrode Rotator User Guide",
    "https://pineresearch.com/wp-content/uploads/2025/07/DRU10267.pdf",
    "Hydrodynamic experiments and empirical collection efficiency.",
  ],
  [
    "Pine Research · Rotating disk electrode theory",
    "https://pineresearch.com/wp-content/uploads/2017/01/LMRDE4.pdf",
    "Levich coefficient and laminar-flow assumptions.",
  ],
  [
    "Mixed Diffusion-Kinetic Control of H₂O₂ Oxidation at an Oxide-Covered Platinum Electrode in Alkaline Electrolyte",
    "https://doi.org/10.1002/celc.202001507",
    "Evidence for a detector limitation in alkaline electrolyte. Transfer to acid requires calibration.",
  ],
  [
    "UNIDO · Hydrogen Peroxide Production, Information Package",
    "https://downloads.unido.org/ot/48/40/4840470/15001-20000_18062.pdf",
    "Standard acid peroxide and water couples.",
  ],
  [
    "Standard reduction potentials for oxygen and peroxide · Table 2",
    "https://files.core.ac.uk/download/144150953.pdf#page=21",
    "Acidic and alkaline standard-state conventions.",
  ],
];
sources.push(
  [
    "Bard, Faulkner & White · Electrochemical Methods, 3rd ed. (2022)",
    "https://www.wiley.com/en-us/electrochemical-methods-fundamentals-and-applications-3rd-edition-p-9781119334064",
    "General reference for electrode kinetics, transport and instrumental methods.",
  ],
  [
    "Nørskov et al. · Origin of the Overpotential for Oxygen Reduction at a Fuel-Cell Cathode (2004)",
    "https://doi.org/10.1021/jp047349j",
    "Computational hydrogen electrode treatment of associative ORR.",
  ],
  [
    "NIST · Fundamental Physical Constants",
    "https://physics.nist.gov/cuu/Constants/",
    "CODATA recommended physical constants.",
  ],
);
const orrSequence = [
  "orr-chemistry",
  "rotation",
  "collection",
  "orr-balance",
  "peroxide",
  "pd-case",
];
const orrControls = [
  [
    "1 · Ar background CV",
    "Match conditioning and sweep history; locate charging, oxide and hydrogen features.",
    "Oxygen can alter coverage. Subtracting Ar current assumes additivity.",
  ],
  [
    "2 · O₂ RDE",
    "Check plateau and rotation trends, film stability and transport scale.",
    "A plateau alone cannot identify the product or distinguish 4e from 2+2e.",
  ],
  [
    "3 · Calibrated RRDE",
    "Check empirical N and peroxide ring recovery independently. Measure escaped peroxide.",
    "A ring also responds to other oxidizable species; a geometry calibration cannot establish specificity.",
  ],
  [
    "4 · HPRR",
    "Add known peroxide in initially deoxygenated electrolyte to test the film’s ability to reduce it.",
    "Decomposition regenerates O₂; current can contain secondary ORR.",
  ],
  [
    "5 · Open-circuit consumption",
    "Use an independent calibrated peroxide assay with electrolyte and support blanks.",
    "Peroxide loss alone cannot distinguish disproportionation, adsorption and other reactions.",
  ],
  [
    "6 · Loading series",
    "Quantify footprint, film morphology and electrochemical accessibility. Test whether product escape changes.",
    "Increasing loading changes support exposure, residence time and contact together.",
  ],
  [
    "7 · Rotation series",
    "Vary transit and transport times; repeat the first speed to detect drift.",
    "A rotation trend can reflect disk supply, film transport or ring response.",
  ],
];
const orrChecks = {
  "orr-chemistry": [
    "How can the peroxide-to-water potential exceed the O₂-to-water potential?",
    "The overall free energy adds both two-electron steps. The four-electron potential is their electron-weighted mean.",
  ],
  rotation: [
    "What is the effect of using rpm directly under the square root?",
    "It multiplies the prediction by √(60/2π), approximately 3.09, if the coefficient assumes rad/s.",
  ],
  collection: [
    "Does N = 0.25 mean the other 75% of peroxide reacted inside the catalyst layer?",
    "No. Even a stable product can pass outside the ring collection streamlines.",
  ],
  "orr-balance": [
    "Can two currents normalized to exactly the same disk area be used in the ratio?",
    "Yes. The same factor cancels. Document the shared area and confirm unit consistency.",
  ],
  peroxide: [
    "How would faster removal of peroxide affect secondary reduction?",
    "At fixed primary branching, less residence time can reduce secondary conversion and increase escaped peroxide. Rotation also changes oxygen supply.",
  ],
  "pd-case": [
    "If only a thick Pd film gives n near four, does this prove that the primary pathway changed?",
    "No. Increased recapture of peroxide can reproduce the trend. Compare HPRR, loading, morphology and independently measured peroxide.",
  ],
};
sources.push([
  "CEOCOR · Reference Electrodes for Monitoring of Cathodic Protection, Table 1",
  "https://ceocor.lu/wp-content/uploads/2018/11/Reference-Electrodes-for-Monitoring-of-Cathodic-Protection-on-Buried-Pipelines-R11-Approved-November-2018.pdf#page=12",
  "Nominal Ag/AgCl offsets at 25 °C, resolved by filling solution.",
]);
const prerequisites = {
  cell: ["electron-balance"],
  potential: ["electron-balance"],
  "reference-scale": ["potential"],
  interface: ["cell"],
  exchange: ["potential"],
  "tafel-method": ["exchange"],
  diffusion: ["electron-balance"],
  rotation: ["diffusion"],
  collection: ["rotation", "cell"],
  "cv-method": ["potential", "diffusion"],
  impedance: ["interface"],
  ohmic: ["cell"],
  area: ["electron-balance"],
  "orr-chemistry": ["potential"],
  "orr-balance": ["collection", "orr-chemistry"],
  peroxide: ["orr-chemistry"],
  "pd-case": ["orr-balance", "peroxide"],
  spectroscopy: ["cell"],
  "mixed-potential": ["exchange"],
  deposition: ["electron-balance"],
  capacity: ["electron-balance"],
  calibration: ["cell"],
  validation: ["orr-balance"],
};
const ringDiagram =
  '<figure class="technical"><svg viewBox="0 0 540 192" role="img" aria-label="Generator collector schematic. Oxygen is reduced at the central disk. Some peroxide travels radially outward to the surrounding ring where oxidation gives anodic current. Both channels share one reference and counter."><g stroke="#3e6858" stroke-width="2"><circle cx="97" cy="93" r="72" fill="#e1eadc"/><circle cx="97" cy="93" r="54" fill="none" stroke="#ac6a35" stroke-width="15"/><circle cx="97" cy="93" r="34" fill="#41765e"/><path d="M94 76h48m-6-4 6 4-6 4" stroke="white" fill="none"/><path d="M126 104l64 22h28m-66-61 37-21h29" fill="none"/></g><g fill="#203c30" font-family="system-ui,sans-serif"><text x="231" y="46" font-size="18">Ring · anodic detector</text><text x="231" y="69" font-size="15">H₂O₂ → O₂ + 2H⁺ + 2e⁻</text><text x="231" y="130" font-size="18">Disk · cathodic generator</text><text x="231" y="153" font-size="15">O₂ + 2H⁺ + 2e⁻ → H₂O₂</text></g></svg><figcaption>Acidic peroxide branch · electrode face viewed from the solution. A bipotentiostat biases disk and ring independently against a shared reference.</figcaption></figure>';
