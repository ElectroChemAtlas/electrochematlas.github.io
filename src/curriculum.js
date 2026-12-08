// Expanded original teaching catalog; all articles require independent review.
const extraTopics = [
  [
    "electrolytes",
    1,
    "Electrolytes, activity and conductivity",
    "Distinguish ionic transport from chemical availability.",
    "Ions carry current in solution; electrons travel in external conductors. Conductivity depends on ion concentration and mobility, whereas activity measures chemical potential. Supporting electrolyte reduces migration of dilute reactants but may change adsorption and activity.",
    "A 100 µS/cm solution has conductivity 0.01 S/m; a 1 cm path of 1 cm² cross-section gives 10 kΩ in a uniform slab.",
    "Measure conductivity and temperature, record electrolyte preparation, use appropriate purity and compare a supporting-electrolyte blank.",
    "Conductivity is not the same as ionic strength. Concentrated electrolytes are nonideal; junction potentials and specific adsorption may matter.",
    "Does a tenfold concentration increase necessarily give tenfold conductivity?",
    "No; mobility, association and composition can change.",
    "ir",
    "cell potential interface"
  ],
  [
    "faradaic",
    1,
    "Faradaic and non-Faradaic current",
    "Connect charge to products and interfacial charging.",
    "Faradaic current transfers charge through an oxidation or reduction reaction. Non-Faradaic current changes interfacial charge without net reaction stoichiometry. A measured transient may contain both; charge integrated over a selected interval is not automatically product charge.",
    "For 10 C and 2 electrons per molecule, 100% efficiency gives 51.82 µmol product. At 80% efficiency it is 41.46 µmol.",
    "Measure products, integrate current on the same interval, use blanks and evaluate capacitive contributions and crossover.",
    "Apparent efficiencies above 100% should be investigated, not clipped. Chemical production, contamination, timing and calibration can cause imbalance.",
    "Does a larger current necessarily mean faster target-product formation?",
    "No; partial current depends on selectivity.",
    "faradaic-efficiency",
    "electron-balance area validation"
  ],
  [
    "water-stability",
    2,
    "Water stability and Pourbaix diagrams",
    "Separate thermodynamic boundaries from observed stability.",
    "A Pourbaix diagram plots thermodynamically favored species versus potential and pH at stated activities. Hydrogen and oxygen lines bound ideal water equilibrium; kinetics, passive films and metastability determine observed behavior.",
    "At pH 7 and 298.15 K, unit gas fugacity and ideal water activity, hydrogen is −0.414 V and oxygen +0.815 V vs SHE.",
    "Calibrate pH and potential, specify dissolved species activities and identify phases independently by appropriate characterization.",
    "A water-only diagram is not a full material Pourbaix diagram. Complexation, nonideal activity and dissolved species can shift boundaries.",
    "Is a phase stable just because it falls inside a calculated domain?",
    "Thermodynamic preference does not establish kinetic persistence or actual surface composition.",
    "water-window",
    "potential reference-scale mixed-potential"
  ],
  [
    "electrochemical-potential",
    2,
    "Chemical potential and electrochemical potential",
    "Understand the energetic origin of electrode potential.",
    "Chemical potential changes with activity; electrochemical potential also includes electrical work zFφ for ions. Equilibrium requires the proper electrochemical potentials of transferable species to balance. Potential differences are measured with a defined reference.",
    "For a monovalent ion, a 0.100 V increase in electric potential adds 9.65 kJ/mol to its electrochemical potential at fixed activity.",
    "Compare equilibrium measurements at controlled activity, temperature and junction composition; report the potential reference.",
    "Individual interfacial Galvani potentials are not directly measured by an ordinary voltmeter. Reference conventions matter.",
    "Can a chemical concentration gradient drive ion motion without an electric field?",
    "Yes. A gradient of chemical potential is itself a driving force.",
    "nernst",
    "potential reference-scale electrolytes"
  ],
  [
    "adsorption",
    3,
    "Surface coverage and adsorption isotherms",
    "Connect binding affinity, available sites and occupancy.",
    "The Langmuir model assumes equivalent independent sites with single occupancy. At equilibrium adsorption and desorption balance, producing θ = Ka/(1+Ka). Electrochemical adsorption may depend on potential, electrosorption valency, coadsorbates and solvent orientation.",
    "For K=10 and a=0.1, Ka=1 and θ=0.5. Doubling a increases coverage to 2/3, not to one.",
    "Vary activity at fixed potential and surface history; use independent coverage-sensitive measurements and reversible equilibration.",
    "Lateral interactions, multiple sites and irreversible reconstruction invalidate simple Langmuir interpretation. Coverage is not the same as catalytic activity.",
    "Does high coverage prove a strongly bound catalytic intermediate?",
    "Only in a constrained equilibrium model; an observed species may be a spectator.",
    "langmuir",
    "interface area exchange"
  ],
  [
    "double-layer-charging",
    3,
    "Double-layer capacitance and potential of zero charge",
    "Understand interfacial charge storage and its limitations.",
    "A compact region and diffuse ionic atmosphere screen surface charge. Differential capacitance is dσ/dE; the potential of zero free charge is defined for a specified interface. Specific adsorption and surface redox may alter measured capacitance.",
    "If Cdl=30 µF/cm² and v=50 mV/s, ideal charging current magnitude is 1.5 µA/cm².",
    "Compare small-amplitude EIS and scan-rate-dependent blank CV in a nonreactive window; inspect hysteresis and frequency dispersion.",
    "A constant capacitance cannot describe all potentials. A universal specific capacitance is not a reliable ECSA conversion for mixed materials.",
    "Would capacitance necessarily be identical on two electrodes of equal area?",
    "No. Surface chemistry, electrolyte, roughness and potential change capacitance.",
    "capacitive-cv",
    "interface area impedance"
  ],
  [
    "pcet",
    4,
    "Proton-coupled electron transfer",
    "Separate concerted and sequential proton/electron transfer.",
    "A reaction may transfer a proton and an electron in one elementary event or in separate steps. Potential, proton donor activity, solvent reorganization and intermediate stability change energetics and kinetics. Formal PCET equations do not establish concerted microscopic transfer.",
    "For a one-proton/one-electron equilibrium at 298 K, the ideal shift vs SHE is −59.16 mV per pH unit; vs ideal RHE the shift cancels.",
    "Compare matched ionic strength and potential scales across pH; vary proton donor identity, isotope and temperature with controls.",
    "Isotope effects can reflect equilibrium, solvation or transport as well as a kinetic proton-transfer barrier.",
    "Does pH independence on RHE prove concerted PCET?",
    "No. Several sequences can give the same apparent dependence.",
    "kinetics",
    "exchange potential tafel-method"
  ],
  [
    "rate-control",
    4,
    "Multistep kinetics and rate control",
    "Why apparent Tafel slopes are not unique mechanistic fingerprints.",
    "In a multistep network, elementary rates depend on potential and coverages. Pre-equilibria and site conservation redistribute intermediates. Apparent reaction orders and transfer coefficients are emergent and may change with potential.",
    "A 60 mV/decade local slope means a factor of ten current change per 60 mV in that interval, not a unique rate-determining step.",
    "Use steady-state currents in a kinetic region, correct resistance, vary activity and temperature, and test competing rate expressions against independent observables.",
    "A global straight-line fit across changing coverage, gas transport or surface reconstruction is not a mechanistic measurement.",
    "Can two pathways yield the same slope?",
    "Yes. Coverage and pre-equilibria can make different networks observationally similar.",
    "tafel",
    "exchange tafel-method pcet"
  ],
  [
    "microelectrodes",
    5,
    "Microelectrodes and radial diffusion",
    "Distinguish planar transient transport from radial steady transport.",
    "At a disk whose radius is comparable to the diffusion length, edge transport contributes. An isolated inlaid microdisk approaches a steady diffusion current of 4nFDCa. A dense array can develop overlapping diffusion fields and no longer behave as independent disks.",
    "A 10 µm radius disk with n=1, C=1 mM and D=10⁻⁵ cm²/s gives approximately 3.86 nA at steady state.",
    "Measure geometry and insulation leakage, check limiting current versus radius and sweep rate, compare isolated and array electrodes.",
    "The ideal disk solution is not valid for recessed disks, overlapping fields or convection-dominated transport.",
    "Does halving radius quarter the microdisk steady current?",
    "No; under the ideal steady-state relation it halves.",
    "microdisk",
    "diffusion rotation area"
  ],
  [
    "migration",
    5,
    "Migration, diffusion and convection",
    "Understand the three contributions to electrolyte flux.",
    "For dilute ideal solutions the Nernst–Planck flux includes concentration-gradient diffusion, electric-field migration and fluid advection. A large supporting-electrolyte concentration often reduces the reactant migration contribution without removing electrolyte current.",
    "A neutral molecule has z=0, so its ideal migration term is zero even when charged electrolyte ions carry current.",
    "Change supporting electrolyte and flow while controlling activity, viscosity and surface chemistry. Use a transport model appropriate to geometry.",
    "Electroneutrality breaks down at the interfacial double layer; concentrated solutions require nonideal transport formulations.",
    "Does adding supporting electrolyte eliminate diffusion?",
    "No. Concentration gradients still drive diffusion.",
    "diffusion-profile",
    "diffusion electrolytes interface"
  ],
  [
    "chronoamperometry",
    6,
    "Chronoamperometry and potential steps",
    "Read charging and mass-transfer transients.",
    "A potential step changes surface boundary conditions. An ideal planar diffusion-limited Faradaic current falls as t⁻¹/²; a simple series RC charging transient decays exponentially. Adsorption, nucleation and convection introduce different contributions.",
    "At four times the time, the ideal Cottrell magnitude halves; an RC time constant of 10 ms gives I/I₀=e⁻¹ at 10 ms.",
    "Collect an electrolyte blank, record pre-step equilibrium, instrument response and sampling. Compare current versus t⁻¹/² after the charging transient.",
    "Early-time current may be bandwidth- or resistance-limited; late-time convection or finite diffusion may violate planar assumptions.",
    "Does a straight Cottrell plot prove a reversible elementary reaction?",
    "No; the limiting boundary condition can arise through several processes.",
    "cottrell",
    "diffusion double-layer-charging cv-method"
  ],
  [
    "coulometry",
    6,
    "Coulometry and chronopotentiometry",
    "Use controlled charge or current rather than a potential sweep.",
    "Coulometry integrates current to infer chemical amount when efficiency is known. Chronopotentiometry imposes current and records potential; reactant depletion may drive a transition to other reactions. Potential compliance and reference stability remain critical.",
    "At 2 mA for 300 s, Q=0.6 C; a two-electron product at unit efficiency is 3.11 µmol.",
    "Calibrate current and time, monitor potential and independent product amount, and perform blanks.",
    "A potential transition is not unique evidence of reactant depletion; films, bubbles and compliance can produce abrupt changes.",
    "If current is constant, is potential constant?",
    "No; surface state, transport and resistance can evolve.",
    "gas-yield",
    "electron-balance diffusion faradaic"
  ],
  [
    "potentiostat",
    7,
    "Potentiostat and bipotentiostat control",
    "Understand control loops, reference sensing and compliance.",
    "A potentiostat adjusts the counter electrode to maintain the requested working-reference potential; a current-measuring circuit records WE current. A bipotentiostat controls two working electrodes sharing reference and counter. Reference impedance, leads and amplifier bandwidth influence behavior.",
    "A 20 mA current through 50 Ω of uncompensated resistance produces 1.0 V of signed drop.",
    "Check wiring and reference continuity with a dummy cell, choose appropriate current range and inspect compliance/overload indicators before interpreting data.",
    "A feedback loop can oscillate, saturate or lose potential control; reported setpoint is not necessarily the actual interfacial potential.",
    "Should significant cell current flow through the reference lead?",
    "No. The reference sensing input should draw negligible current.",
    "ir",
    "cell ohmic collection"
  ],
  [
    "cell-geometry",
    7,
    "Electrochemical cell geometry and gas handling",
    "Select cell geometry for the scientific question.",
    "Static cells suit fundamental measurements; RDE adds well-defined convection; gas diffusion electrodes deliver reactant through a porous layer; flow cells control replenishment. Separators reduce crossover but add resistance and alter transport.",
    "Changing a reference-tip distance from 1 to 5 mm can alter solution resistance, but the actual geometry is not a uniform slab.",
    "Measure uncompensated resistance, test gas and counter-product crossover, document geometry and temperature. Follow approved gas, pressure and chemical safety procedures.",
    "High gas utilization or current can create local pH and concentration gradients; geometric current is not automatically intrinsic activity.",
    "Can identical catalyst powders in RDE and GDE be ranked directly by geometric current?",
    "No; gas supply, utilization and area definitions differ.",
    "ir",
    "cell rotation potentiostat"
  ],
  [
    "surface-state",
    8,
    "Surface oxides, hydrides and reconstruction",
    "Recognize the working surface as a dynamic material.",
    "Metals can adsorb H, O or OH, incorporate hydrogen below the surface, oxidize or dissolve. Surface hydrides and bulk hydride phases are distinct; oxide reduction may change roughness or coordination. The state depends on history, potential, electrolyte and size.",
    "If accessible charge rises by 20% while geometric current also rises by 20%, specific activity may be unchanged under a valid area proxy.",
    "Compare conditioned CV, structural and chemical evidence at controlled potential, dissolution analysis and independent area measurement.",
    "Ex situ XPS or microscopy after a potential excursion can represent a relaxed or air-exposed state, not the active interface.",
    "Does a higher oxide reduction charge automatically mean more sites?",
    "Only with a justified charge density and reaction identity; oxide stoichiometry may change.",
    "ecsa",
    "area adsorption spectroscopy"
  ],
  [
    "nanoparticles",
    8,
    "Nanoparticle size, morphology and accessible area",
    "Relate surface-to-volume ratio to electrochemical measurements.",
    "For nonporous spheres with fully accessible area, volume and surface area give d=6V/A. Real ensembles have distributions, incomplete contact, agglomeration and inaccessible surfaces. Facets, defects and size alter site chemistry.",
    "For identical spheres, doubling diameter halves surface area per mass at fixed density.",
    "Compare independent microscopy and loading with ECSA, inspect aggregation and electrical contact, report the normalization method.",
    "A surface-area-equivalent diameter is not a TEM number-average diameter; support and probe accessibility matter.",
    "Can equal mass loading imply equal active area?",
    "No; particle size, morphology and accessibility can differ.",
    "ecsa",
    "area surface-state"
  ],
  [
    "oer",
    9,
    "Oxygen evolution reaction (OER)",
    "Understand four-electron water oxidation, materials and mechanistic evidence.",
    "OER is anodic water oxidation. On a conventional adsorbate evolution pathway, surface OH*, O* and OOH* are formed before O₂ release. Some oxides exhibit lattice-oxygen participation or other pathways; the active phase can reconstruct. The equilibrium potential is 1.229 V vs ideal RHE at 298.15 K, unit water activity and standard O₂ fugacity.",
    "At 1.53 V vs RHE, the nominal anodic overpotential is 0.301 V before considering uncompensated resistance or different local conditions.",
    "Use calibrated reference, a stable separated counter, matched blank and conditioning, polarization at controlled transport and independent O₂ quantification. Report raw and corrected curves, loading and area, and assess dissolution.",
    "Oxide charging, carbon oxidation, chlorine evolution where chloride is present, and dissolution may contribute current. Lattice isotope exchange does not by itself prove sustained lattice-oxygen catalysis.",
    "Does a lower overpotential at a geometric current establish a better intrinsic catalyst?",
    "No; active area, film resistance, transport, product efficiency and surface state may differ.",
    "oer-che",
    "water-stability exchange surface-state faradaic"
  ],
  [
    "her",
    9,
    "Hydrogen evolution reaction (HER)",
    "Compare Volmer, Heyrovsky and Tafel pathways.",
    "HER converts solvated protons or water into H₂. Adsorbed hydrogen H* forms in the Volmer step, then H₂ forms by electrochemical Heyrovsky or chemical Tafel desorption. In alkaline media, water activation and hydroxide/water interactions matter.",
    "At 100 C and 100% efficiency, 518.2 µmol H₂ are produced. At 90% efficiency, 466.4 µmol are produced.",
    "Use calibrated reference, high purity electrolyte, H₂ assay, suitable counter separation and bubble management. Compare steady-state kinetics and electrochemical area where justified.",
    "Pt redeposition from a counter, bubbles, local pH, hydride uptake and resistance can change apparent kinetics. Tafel slopes alone do not identify a unique path.",
    "Is ΔGH* near zero sufficient to guarantee high HER activity?",
    "No; water activation, barriers, coverage, electrical contact and other factors can dominate.",
    "her-che",
    "exchange tafel-method faradaic surface-state"
  ],
  [
    "hor",
    9,
    "Hydrogen oxidation reaction (HOR)",
    "Connect H₂ activation, reverse reaction pathways and fuel-cell anodes.",
    "HOR is the reverse overall reaction of HER. H₂ can dissociate on suitable sites or undergo electrochemical activation, followed by oxidation of adsorbed H. Alkaline HOR involves water/OH interactions and often differs kinetically from acidic HOR.",
    "At 1 mA of purely HOR current for 100 s, consumption is 0.518 µmol H₂.",
    "Use H₂-saturated electrolyte, measured gas supply and an inert-gas blank. Determine transport limitations; compare hydrogen adsorption and poisoning controls.",
    "H₂ transport can mask fast intrinsic kinetics; trace impurities and CO block sites. Activity inferred from uncorrected limiting current is unreliable.",
    "Does a small limiting current imply a slow HOR catalyst?",
    "Not necessarily. Dissolved H₂ supply can set the limit.",
    "kinetics",
    "her rotation tafel-method"
  ],
  [
    "hpor",
    9,
    "Hydrogen peroxide oxidation and reduction",
    "Study both peroxide conversion directions and chemical loss.",
    "Peroxide may be oxidized to O₂ or reduced to water. H₂O₂ and HO₂⁻ speciation changes with pH; disproportionation can consume peroxide without charge and regenerate O₂. These processes can coexist at heterogeneous surfaces.",
    "Two electrons per H₂O₂ correspond to 19.30 C for 100 µmol quantitatively oxidized or reduced.",
    "Map both potential-dependent responses in known peroxide solutions; independently measure concentration and oxygen, and include electrolyte, support and open-circuit blanks.",
    "A peroxide-induced current is not automatically quantitative. Detector surface state, other oxidizable species and O₂ recycling affect interpretation.",
    "Can peroxide disappear with zero external current?",
    "Yes; chemical disproportionation or other chemical reactions may consume it.",
    "faradaic-efficiency",
    "peroxide collection orr-chemistry"
  ],
  [
    "co2rr",
    9,
    "Carbon dioxide electroreduction (CO₂RR)",
    "Understand carbon-product networks and competing hydrogen evolution.",
    "CO₂ can yield CO, formate, methane and multi-carbon products through distinct pathways. Surface *COOH, *OCHO and *CO are useful candidate intermediates. On selected Cu surfaces, C–C coupling can lead to C₂+ products. Gas–liquid transport and carbonate chemistry are central.",
    "CO production requires 2 e⁻ per molecule; ethylene requires 12 e⁻ per molecule from CO₂. Equal molar production does not mean equal partial currents.",
    "Use gas-tight flow or batch cell with calibrated gas and liquid product analysis, known flow and electrolyte volumes. Quantify carbon balance, carbonate losses, crossover, blanks and HER.",
    "A rise in total current may indicate HER rather than CO₂RR. Local pH, flooding, salt precipitation and carbon contamination alter apparent selectivity.",
    "Does high CO Faradaic efficiency prove high CO production rate?",
    "No. Multiply efficiency by total current and account for product stoichiometry.",
    "faradaic-efficiency",
    "faradaic cell-geometry migration"
  ],
  [
    "no3rr",
    9,
    "Nitrate and nitrite electroreduction",
    "Track nitrogen products and electron balances.",
    "Nitrate may reduce to nitrite, NO-related intermediates, hydroxylamine, N₂ or ammonia/ammonium. The pathway depends on catalyst, potential and pH; nitrite can escape or react further. HER is a competing cathodic process.",
    "Nitrate to NH₄⁺ in acid consumes 8 e⁻ per N; nitrate to nitrite consumes 2 e⁻. At 8F C/mol, quantitative ammonium formation yields one mole per mole nitrate converted.",
    "Measure inlet/outlet nitrate, nitrite, ammonia and other relevant N products, calibrate assays in the same matrix, include blanks and assess N recovery.",
    "Residual ammonia, colorimetric interferences, adsorption and volatile N products can create false selectivity. No universal surface sequence is assumed.",
    "Does complete nitrate disappearance imply quantitative ammonia synthesis?",
    "No; other products, adsorption and sampling loss may account for N.",
    "faradaic-efficiency",
    "faradaic calibration validation"
  ],
  [
    "nrr",
    9,
    "Nitrogen reduction and rigorous validation",
    "Distinguish nitrogen fixation claims from nitrogen-containing contamination.",
    "N₂ reduction to ammonia is a six-electron overall process per N₂. N₂ activation and competition from HER are challenging. Trace ammonia or reducible nitrogen compounds can overwhelm a small genuine signal.",
    "One micromole NH₃ corresponds to three micromoles electrons, or 0.2895 C at unit efficiency. Small product inventories demand strict blanks.",
    "Purify and characterize feed gas, assess all wetted materials, electrolyte and catalyst blanks, perform quantitative isotope experiments with calibrated assays and nitrogen balance.",
    "An isotope signal alone is insufficient if labeled gas contains labeled ammonia or NOx; gas purification and recovery must be demonstrated.",
    "Does an ammonia signal after electrolysis prove that N₂ was its source?",
    "No. A validated source-specific isotope and mass-balance protocol is necessary.",
    "faradaic-efficiency",
    "no3rr calibration validation"
  ],
  [
    "alcohol-oxidation",
    9,
    "Alcohol oxidation reactions (AOR)",
    "Understand partial oxidation, carbon balances and surface poisoning.",
    "Alcohol oxidation can form aldehydes, ketones, carboxylates or fully oxidized carbon products. Methanol complete oxidation to CO₂ consumes six electrons per molecule; ethanol has C–C cleavage and partial oxidation alternatives. Adsorbed CO can block sites on some materials.",
    "One mole ethanol oxidized to acetic acid transfers four electrons; complete oxidation to two CO₂ transfers twelve.",
    "Measure liquid and gas products with calibrated recovery, track electrolyte carbonate and control support oxidation. Compare potential-dependent infrared spectra with product flux.",
    "Current alone does not distinguish partial and complete oxidation; carbonate speciation and gas/liquid partitioning complicate balances.",
    "Does more current imply greater CO₂ yield?",
    "No; the distribution of oxidation products and side reactions matters.",
    "faradaic-efficiency",
    "faradaic spectroscopy surface-state"
  ],
  [
    "electrocatalyst-metrics",
    9,
    "Activity, selectivity and durability",
    "Report metrics without confusing intrinsic kinetics and device performance.",
    "Geometric, mass and specific activity normalize by different denominators. Partial current equals total current times product charge fraction under consistent conventions. TOF requires a defensible number of active sites; stability includes activity retention and material loss.",
    "For 20 mA and 75% target FE, partial current is 15 mA. At 0.2 mg catalyst loading this is 75 mA/mg.",
    "Report geometric area, mass loading, active area method, potential scale, resistance correction, gas/product rates and independent replicates. Include post-test mass/composition.",
    "A high mass activity can reflect dispersion; a high geometric current can reflect loading. Neither establishes intrinsic turnover.",
    "Can current retention establish zero degradation?",
    "No. Reconstruction or redistribution may sustain current despite dissolution.",
    "faradaic-efficiency",
    "area validation surface-state"
  ],
  [
    "xps",
    10,
    "X-ray photoelectron spectroscopy (XPS)",
    "Interpret photoelectron energies and chemical-state evidence.",
    "XPS measures photoelectron kinetic energy. Binding energies depend on photon energy, spectrometer work function and referencing. Surface sensitivity arises from finite electron attenuation lengths. Chemical shifts, multiplets, satellites and charging influence spectra.",
    "For calibrated analyzer work function 4.5 eV, photon energy 1486.6 eV and kinetic energy 1200 eV, binding energy is 282.1 eV in the stated convention.",
    "Document excitation, calibration, charge compensation, background, line shape and constraints; compare references and avoid assigning species from a single peak.",
    "Ex situ transfer can oxidize or dehydrate interfaces; peak fits may be nonunique. Atomic percentages depend on sensitivity factors and attenuation.",
    "Does a fitted component uniquely establish an oxidation state?",
    "No. Referencing, satellites, final-state effects and overlap must be considered.",
    "",
    "spectroscopy surface-state validation"
  ],
  [
    "xas",
    10,
    "X-ray absorption spectroscopy (XAS)",
    "Connect absorption edges to local coordination and electronic structure.",
    "XANES probes near-edge electronic and local structural changes; EXAFS oscillations encode scattering paths and local coordination. Bulk-averaged signals may obscure minority active sites.",
    "An edge shift coincident with potential cycling suggests a changing average state but requires calibration and references to assign chemistry.",
    "Collect reference spectra, energy calibrate, compare operando potential/current records and evaluate beam-induced changes. Test fit sensitivity to coordination and disorder.",
    "Edge position is not a universal oxidation-state ruler; coordination and covalency matter. EXAFS fits have correlated parameters.",
    "Can a bulk XAS spectrum exclude a minority active species?",
    "No; detectability depends on population and contrast.",
    "",
    "spectroscopy surface-state validation"
  ],
  [
    "infrared",
    10,
    "Infrared spectroelectrochemistry: ATR-SEIRAS and IRRAS",
    "Interpret surface-sensitive vibrational spectra and optical geometry.",
    "ATR uses an evanescent field beyond the internal reflection interface; metal nanostructures may enhance infrared absorption. IRRAS and PM-IRRAS depend on polarization and reflection geometry. Selection rules favor particular dynamic dipole orientations; difference spectra depend on the reference state.",
    "At λ=6 µm, n₁=2.4, n₂=1.33 and incidence 55°, the lossless field penetration depth is about 0.66 µm; SEIRAS near fields are not described by that simple depth.",
    "Record optical geometry, polarization, reference potential, time sequence, electrolyte backgrounds and isotope controls. Correlate bands with simultaneous current and product analysis.",
    "Band intensity is not automatically absolute coverage. Changes in orientation, enhancement, field, baseline and overlapping water bands can dominate.",
    "Does a growing band prove it is a reaction intermediate rather than a spectator?",
    "No; perturbation, isotope evidence, time response and reaction rate correlation are needed.",
    "atr-depth",
    "spectroscopy surface-state pcet"
  ],
  [
    "uvvis",
    10,
    "UV–Vis spectroelectrochemistry and optical calibration",
    "Link solution concentration and redox state to absorption.",
    "Beer–Lambert law relates absorbance to concentration, optical path and absorptivity under homogeneous linear conditions. Potential-dependent absorption can monitor soluble species, redox transitions or films.",
    "At ε=1000 L mol⁻¹ cm⁻¹, c=0.2 mM and l=1 cm, A=0.20.",
    "Use matrix-matched calibration, reference spectra, stable optical alignment and time-matched electrical data; verify path length and baseline.",
    "Scattering, bubbles, refractive-index changes and overlapping bands break simple concentration interpretation.",
    "Does an isosbestic point prove only two chemical species?",
    "Not uniquely. Several species or correlated spectra can share a crossing.",
    "beer-lambert",
    "spectroscopy calibration"
  ],
  [
    "microscopy",
    10,
    "AFM, electron microscopy and local electrochemistry",
    "Relate spatial morphology to activity without confusing imaging and chemistry.",
    "AFM measures topography or force-related contrast; electron microscopy resolves morphology and composition with suitable detectors; SECCM confines electrolyte contact to interrogate local response. Each probe samples a different physical observable and length scale.",
    "A nanoparticle ensemble with broad size distribution can have local current hotspots even when average current is uniform across a macroscopic electrode.",
    "Calibrate probe dimensions, account for tip convolution and wetting, collect representative regions and correlate images with independently measured current or chemistry.",
    "AFM height is not chemical identity. Local electrochemical footprint and mass transport may vary between pixels.",
    "Does a high-current region necessarily contain intrinsically faster sites?",
    "No. Contact area, local transport, electrical connectivity and geometry may differ.",
    "",
    "nanoparticles area validation"
  ],
  [
    "passivation",
    11,
    "Passivation, pitting and corrosion controls",
    "Interpret current changes in protective and localized corrosion.",
    "A passive film can reduce net dissolution despite ongoing reactions. Local breakdown may cause pitting; repassivation and hysteresis depend on history and environment. Mixed potential is the balance of partial currents.",
    "Zero net external current can coexist with equal anodic dissolution and cathodic reaction currents.",
    "Use reference calibration, repeated controlled polarization, solution analysis and post-test imaging. Follow appropriate corrosion testing standards for the material.",
    "A current plateau can be transport limitation or film control. A single potentiodynamic scan is not a corrosion-rate measurement for all environments.",
    "Does OCP equal zero corrosion rate?",
    "No; opposing partial currents may be nonzero.",
    "kinetics",
    "mixed-potential surface-state validation"
  ],
  [
    "nucleation",
    11,
    "Electrodeposition, nucleation and growth",
    "Distinguish deposition charge from morphology evolution.",
    "Deposition begins at favorable sites and grows with overlapping diffusion zones. Nucleation kinetics, transport, additives and competing HER determine particle number and morphology. Charge-based mass needs current efficiency.",
    "One coulomb deposits 0.329 mg Cu for Cu²⁺ + 2e⁻ at 100% efficiency; at 70% it deposits 0.230 mg.",
    "Compare current transients, deposited mass and images at different times; check initial surface, electrolyte composition and substrate reactions.",
    "A transient peak does not uniquely separate instantaneous and progressive nucleation outside model assumptions.",
    "Can identical deposition charge produce different morphologies?",
    "Yes; nucleation density, transport and efficiency can differ.",
    "faraday",
    "deposition nanoparticles diffusion"
  ],
  [
    "battery",
    12,
    "Battery charge, discharge and C-rate",
    "Distinguish stored charge, energy, voltage and rate capability.",
    "A battery stores energy through coupled electrode reactions; the terminal voltage includes equilibrium and polarization contributions. Capacity integrates current, energy integrates voltage times current, and cutoff conditions define usable values.",
    "A nominal 2 Ah cell discharged at 1 A is 0.5C and ideally lasts two hours. Actual capacity can decrease at high rate.",
    "Report voltage window, current profile, temperature, mass basis, cycle history and coulombic/energy efficiency.",
    "C-rate uses a stated capacity basis. Half-cell material capacity is not pack-level energy density.",
    "Does 100% coulombic efficiency guarantee 100% energy efficiency?",
    "No; voltage hysteresis and polarization reduce energy recovery.",
    "battery-rate",
    "capacity ohmic validation"
  ],
  [
    "devices",
    12,
    "Electrolyzers, fuel cells and membrane assemblies",
    "Connect half-cell results to device performance.",
    "A membrane electrode assembly couples two electrode reactions with ionic conduction through a membrane. Catalyst layers require ionic and electronic networks plus reactant access. Device polarization includes activation, ohmic and transport losses.",
    "At 2 A and cell voltage 1.8 V, electrical input is 3.6 W; at 100% H₂ FE the production rate is 10.36 µmol/s.",
    "Record gas flow, pressure, humidity, membrane state, active geometric area, cell temperature and product purity. Control crossover and use approved safety systems.",
    "A low half-cell overpotential does not establish device efficiency; membrane resistance, crossover and balance-of-plant losses contribute.",
    "Can a fuel-cell polarization curve identify the failing electrode without additional measurements?",
    "Not uniquely. Separate electrode potentials and diagnostics are needed.",
    "gas-yield",
    "oer her hor cell-geometry"
  ],
  [
    "supercapacitors",
    12,
    "Double-layer capacitors and pseudocapacitance",
    "Distinguish capacitive response from battery-like storage.",
    "Ideal EDLC stores charge at interfaces; pseudocapacitance involves rapid Faradaic reactions with a capacitive response. For a constant cell capacitance, stored energy is ½CV². Device mass and voltage window define practical metrics.",
    "A 10 F cell at 2 V stores 20 J under the constant capacitance approximation.",
    "Measure charge–discharge, rate dependence, leakage and impedance; report cell configuration and mass basis, distinguish voltage drop.",
    "A rectangular CV alone is not proof of purely electrostatic storage; faradaic and transport contributions may overlap.",
    "Can increasing maximum voltage indefinitely increase usable energy?",
    "No; electrolyte and electrode stability set limits.",
    "capacitive-cv",
    "double-layer-charging capacity impedance"
  ],
  [
    "sensors",
    13,
    "Electrochemical sensors and selectivity",
    "Connect signal transduction to analytical calibration.",
    "Amperometric sensors relate current to reaction rate; potentiometric sensors measure equilibrium or mixed potential at negligible current. Selectivity depends on recognition, transport, matrix and interferents. Calibration must match the sample conditions.",
    "For a calibrated sensitivity of 5 µA/mM, a 1 µA blank drift biases concentration by 0.2 mM.",
    "Use matrix blanks, independent standards, spike recovery, interference panel and independent sample validation.",
    "Detection limit is a statistical decision threshold under stated conditions, not a universal multiple of noise. Sensor response can drift with fouling.",
    "Does high sensitivity imply high selectivity?",
    "No; the sensor may be equally sensitive to interferents.",
    "beer-lambert",
    "calibration validation"
  ],
  [
    "uncertainty",
    14,
    "Propagation of measurement uncertainty",
    "Quantify what precision a derived electrochemical metric supports.",
    "A derived quantity depends on uncertainty and covariance of its inputs. For independent positive a,b with small relative errors, σ(a/b) ≈ |a/b|√[(σa/a)²+(σb/b)²]. Near-zero denominators require other treatment.",
    "a=1.00±0.02 and b=0.50±0.02 give a/b=2.00 with approximate standard uncertainty 0.089.",
    "Record calibration uncertainty, blank variability and independent replicates; separate shared systematic effects from independent errors.",
    "First-order propagation is unreliable for large relative error or near zero denominator. Correlation may change the result.",
    "Does repeating scans remove a reference-electrode calibration bias?",
    "No; systematic bias can persist across repeats.",
    "ratio-uncertainty",
    "validation calibration orr-balance"
  ],
  [
    "data-processing",
    14,
    "Transparent electrochemical data processing",
    "Maintain traceability from raw signals to reported quantities.",
    "Keep signed raw current, time, potential, reference calibration and electrode geometry. Record each transformation in order: background, units, resistance correction, normalization, integration and fit selection. Reversible processing helps diagnose errors.",
    "A −5 mA current at Ru=20 Ω has a −0.10 V signed drop. With no prior correction, Einterface=Ereported+0.10 V.",
    "Compare raw and processed curves, document fit window and residuals, preserve acquisition metadata and independent replicate IDs.",
    "Overcompensation, smoothing and subtracting incompatible backgrounds can create or remove features. Never choose processing to force a desired mechanism.",
    "Can smoothing recover information below instrument bandwidth?",
    "No; smoothing can suppress noise but cannot restore lost physical information.",
    "ir",
    "ohmic validation tafel-method"
  ]
];
for (const row of extraTopics) topics.push(topic(...row));

const extraSource = sources.length;
sources.push(
 ["McCrory et al. · Benchmarking heterogeneous electrocatalysts for the oxygen evolution reaction (2013)","https://doi.org/10.1021/ja407115p","Activity, stability and reporting of oxygen-evolution electrocatalysts."],
 ["Grimaud et al. · Activating lattice oxygen redox reactions in metal oxides to catalyse oxygen evolution (2017)","https://doi.org/10.1038/nchem.2695","Evidence for lattice-oxygen redox in selected perovskites, not universal OER mechanism."],
 ["Dubouis & Grimaud · The hydrogen evolution reaction: from material to interfacial descriptors (2019)","https://doi.org/10.1039/C9SC03831K","HER and interfacial chemistry; mechanistic descriptors."],
 ["Clark et al. · Standards and Protocols for Data Acquisition and Reporting for Studies of the Electrochemical Reduction of Carbon Dioxide (2018)","https://doi.org/10.1021/acscatal.8b01340","Product analysis and reproducible CO₂RR benchmarking."],
 ["Recent advances in electrocatalytic reduction of nitrate to ammonia: current challenges, resolving strategies, and future perspectives (2025)","https://doi.org/10.1039/D5TA02848E","Nitrate conversion, selectivity and experimental limitations."],
 ["Andersen et al. · A rigorous electrochemical ammonia synthesis protocol with quantitative isotope measurements (2019)","https://doi.org/10.1038/s41586-019-1260-x","Gas impurities, quantitative isotope measurements and source validation."]
);
const topicRefs={oer:[extraSource,extraSource+1,7],her:[extraSource+2,6],hor:[extraSource+2,6],co2rr:[extraSource+3],no3rr:[extraSource+4],nrr:[extraSource+5],devices:[extraSource,extraSource+2],hpor:[3,4],infrared:[6],xps:[],xas:[],microscopy:[],uvvis:[]};
const reactionCatalog = [
 ["orr-chemistry","ORR","Oxygen reduction","Reduction · O₂ / water / peroxide"],
 ["oer","OER","Oxygen evolution","Oxidation · water / O₂"],
 ["her","HER","Hydrogen evolution","Reduction · H⁺ / H₂O / H₂"],
 ["hor","HOR","Hydrogen oxidation","Oxidation · H₂"],
 ["hpor","HPOR / HPRR","Peroxide electrochemistry","Oxidation and reduction"],
 ["co2rr","CO₂RR","Carbon dioxide reduction","Carbon-product selectivity"],
 ["no3rr","NO₃RR / NO₂RR","Nitrate and nitrite reduction","Nitrogen-product balance"],
 ["nrr","NRR","Nitrogen reduction","Source validation and controls"],
 ["alcohol-oxidation","AOR","Alcohol oxidation","Partial and complete oxidation"]
];
const reactionDetails = {
 "orr-chemistry":{
  equations:[["Acid · four-electron","O₂ + 4H⁺ + 4e⁻ → 2H₂O"],["Alkaline · four-electron","O₂ + 2H₂O + 4e⁻ → 4OH⁻"],["Acid · peroxide","O₂ + 2H⁺ + 2e⁻ → H₂O₂"],["Alkaline · peroxide","O₂ + H₂O + 2e⁻ → HO₂⁻ + OH⁻"]],
  steps:[["O₂ adsorption","O₂ + * ⇌ O₂*","O₂ + * ⇌ O₂*"],["Hydroperoxyl formation","O₂* + H⁺ + e⁻ → OOH*","O₂* + H₂O + e⁻ → OOH* + OH⁻"],["O–O cleavage","OOH* + H⁺ + e⁻ → O* + H₂O","OOH* + e⁻ → O* + OH⁻"],["Hydroxyl formation","O* + H⁺ + e⁻ → OH*","O* + H₂O + e⁻ → OH* + OH⁻"],["Site regeneration","OH* + H⁺ + e⁻ → H₂O + *","OH* + e⁻ → OH⁻ + *"],["Competing peroxide release","OOH* + H⁺ + e⁻ → H₂O₂ + *","OOH* + e⁻ → HO₂⁻ + *"]],
  sections:[
   ["Mechanistic alternatives","A dissociative route starts with O₂ + 2* → 2O*. Outer-sphere reduction may initially form O₂•⁻ without chemisorption. Associative and dissociative networks can coexist; end-on or bridge geometry alone cannot establish selectivity. Direct 4e and sequential 2+2e can yield the same net electron count."],
   ["Catalyst families and interfacial effects","Pt and Pt alloys are acid benchmark families; Pd, Ag, Au, M–N–C, oxides and carbons offer different activity and peroxide selectivity depending on surface state, electrolyte and morphology. Sulfate, chloride, cations, water structure and local pH can modify rates even at equal RHE potential. Avoid universal material assignments."],
   ["Energetics and descriptors","CHE energies of OOH*, O* and OH* describe standard-state thermodynamic steps. The conventional approximate OOH*–OH* scaling gap can constrain a single-site model; it does not identify a kinetic rate-controlling step. Explore the energy diagram with independent adsorption energies."],
   ["Technique selection and quantitative analysis","Use matched inert background, RDE rotation series and RRDE with independently calibrated collection and peroxide recovery. Report signed currents, raw/reference-corrected potential, rotation, catalyst loading, geometry, temperature, gas conditions and correction method. Compare limiting current with justified transport parameters and use kinetic current only inside its valid domain."],
   ["Stability, characterization and troubleshooting","Inspect film adhesion, activity drift, support background, dissolution and surface-state changes. Peroxide can undergo HPRR or chemical loss; oxygen may recycle. Operando vibrational or X-ray evidence can constrain intermediates but not uniquely prove a mechanism. A peroxide assay, loading and rotation tests help separate escape from production. See optional fictional Pd training exercise separately."]
  ],
  tools:["che","rrde","peroxide-flux","levich"]},
 oer:{
  equations:[["Acid","2H₂O → O₂ + 4H⁺ + 4e⁻"],["Alkaline","4OH⁻ → O₂ + 2H₂O + 4e⁻"]],
  steps:[["OH* formation","* + H₂O → OH* + H⁺ + e⁻","* + OH⁻ → OH* + e⁻"],["O* formation","OH* → O* + H⁺ + e⁻","OH* + OH⁻ → O* + H₂O + e⁻"],["OOH* formation","O* + H₂O → OOH* + H⁺ + e⁻","O* + OH⁻ → OOH* + e⁻"],["O₂ release","OOH* → O₂ + * + H⁺ + e⁻","OOH* + OH⁻ → O₂ + * + H₂O + e⁻"]],
  sections:[
   ["Mechanistic alternatives","The adsorbate evolution mechanism (AEM) uses a formal single-site sequence. Adjacent O* coupling, bifunctional sites, lattice oxygen participation and reconstruction can change this picture. Isotope labeling with controls for exchange and oxygen inventory, together with working-state spectroscopy, can constrain alternatives."],
   ["Catalyst families and interfacial effects","Ir-based and selected Ru-based oxides are commonly investigated in acid, with stability trade-offs. Ni–Fe oxyhydroxides, Co-based oxides and perovskites are prominent alkaline families. Trace Fe can change Ni-based activity; pH, cations, oxygen vacancies and conductivity affect the measured response. Compare materials under matched conditions rather than assigning universal rankings."],
   ["Energetics and descriptors","The model uses ΔG(OH*), ΔG(O*) and ΔG(OOH*) relative to water/hydrogen. At U=0, the four oxidation steps sum to +4.916 eV; each shifts by −U eV at potential U vs RHE. The largest zero-potential step gives a conventional thermodynamic limiting potential, not a measured overpotential or activation barrier."],
   ["Technique selection and quantitative analysis","Measure steady or appropriately slow polarization with reference calibrated in the same electrolyte. Determine uncompensated resistance and distinguish prior from post-correction. Quantify O₂ by a calibrated collection or gas analysis method and compare with 4F per mole. Report overpotential at stated geometric/mass/specific current, Tafel fitting range, conditioning and independent preparations."],
   ["Stability and troubleshooting","Bubbles change accessible area and resistance; oxidation of supports or chloride in susceptible media can inflate current. Catalyst dissolution and phase changes may continue even at stable current. Compare gas recovery, blank support, potential hold, electrolyte analysis and before/working/after structure. Report time, current/potential history and dissolution per generated O₂ where measured."]
  ],tools:["oer-che","gas-yield","faradaic-efficiency","tafel"]},
 her:{
  equations:[["Acid","2H⁺ + 2e⁻ → H₂"],["Alkaline","2H₂O + 2e⁻ → H₂ + 2OH⁻"]],
  steps:[["Volmer · adsorption","* + H⁺ + e⁻ → H*","* + H₂O + e⁻ → H* + OH⁻"],["Heyrovsky · electrochemical desorption","H* + H⁺ + e⁻ → H₂ + *","H* + H₂O + e⁻ → H₂ + OH⁻ + *"],["Tafel · chemical recombination","2H* → H₂ + 2*","2H* → H₂ + 2*"]],
  sections:[
   ["Reaction energetics","The free energy of H* relative to half H₂ is a common thermodynamic descriptor. Too weak or strong adsorption may impede a formal step; this alone omits reaction barriers, site-pair geometry and water dissociation."],
   ["Catalyst families","Pt is a widely used benchmark; alloys, sulfides, phosphides, carbides, nitrides and transition-metal interfaces are investigated in various media. Acid stability and alkaline water activation impose different constraints. Composition labels do not fix intrinsic activity."],
   ["Technique selection and quantitative analysis","Use gas-tight calibrated product collection, inert background, stable reference, controlled bubble removal and appropriate counter separation. Report current normalization, H₂ FE, overpotential and stable Tafel range; distinguish activation control from ohmic or gas coverage."],
   ["Working state and artifacts","Monitor phase change, dissolved metal, hydrogen uptake and support contribution. Trace Pt contamination can create an apparently improved non-noble catalyst. Compare separated counter, blank, product recovery, independent preparations and post-test composition."]
  ],tools:["her-che","gas-yield","faradaic-efficiency","tafel"]},
 hor:{equations:[["Acid","H₂ → 2H⁺ + 2e⁻"],["Alkaline","H₂ + 2OH⁻ → 2H₂O + 2e⁻"]],steps:[["Tafel · dissociation","H₂ + 2* → 2H*","H₂ + 2* → 2H*"],["Volmer · oxidation","H* → * + H⁺ + e⁻","H* + OH⁻ → * + H₂O + e⁻"],["Alternative Heyrovsky","H₂ + * → H* + H⁺ + e⁻","H₂ + OH⁻ + * → H* + H₂O + e⁻"]],sections:[["Materials and interface","Pt-group metals and alloys are common models; Ni-based and other alkaline catalysts are studied. Hydrogen binding, water structure, OH adsorption and poisoning influence rates."],["Experimental analysis","Determine H₂ transport, use calibrated reference and a clean gas stream, and compare kinetic currents only when mass-transfer correction is valid. Near equilibrium use small perturbations and track background."],["Stability and controls","CO or sulfur impurities may block sites; oxidation and crossover can change surface state. Compare before/after H adsorption, fresh gas and blank current."]],tools:["kinetics","levich","tafel"]},
 hpor:{equations:[["Acid · reduction","H₂O₂ + 2H⁺ + 2e⁻ → 2H₂O"],["Acid · oxidation","H₂O₂ → O₂ + 2H⁺ + 2e⁻"],["Alkaline · reduction","HO₂⁻ + H₂O + 2e⁻ → 3OH⁻"],["Alkaline · oxidation","HO₂⁻ + OH⁻ → O₂ + H₂O + 2e⁻"],["Chemical loss","2H₂O₂ → 2H₂O + O₂"]],sections:[["Materials and pathways","Metals, oxides, carbons and molecular sites can differ in peroxide adsorption, O–O cleavage and chemical loss. The actual pathway is potential- and surface-dependent; distinguish net reactions from elementary mechanisms."],["Experimental analysis","Calibrate the assay and electrode response in the same electrolyte. Compare electrolysis and open-circuit depletion with matched electrolyte/support blanks. Determine reaction direction with signed current and product balance."],["Troubleshooting","Oxide-covered detectors may have finite kinetics. Competing hydrogen oxidation inflates a ring signal; suppressed peroxide oxidation biases conventional ORR electron number upward. Regenerated O₂ can be reduced again."]],tools:["faradaic-efficiency","peroxide-flux"]},
 co2rr:{equations:[["CO","CO₂ + 2H⁺ + 2e⁻ → CO + H₂O"],["Formic acid","CO₂ + 2H⁺ + 2e⁻ → HCOOH"],["Methane","CO₂ + 8H⁺ + 8e⁻ → CH₄ + 2H₂O"],["Ethylene","2CO₂ + 12H⁺ + 12e⁻ → C₂H₄ + 4H₂O"]],sections:[["Candidate pathways","CO can arise via carboxyl-like intermediates, formate through formate-like binding, and further CO reduction or C–C coupling can generate other products. These are candidate networks rather than universal elementary paths."],["Catalyst families","Ag and Au often favor CO under selected conditions; Sn and Bi are commonly investigated for formate; Cu can yield hydrocarbons and oxygenates. Molecular and carbon-supported catalysts have varied behavior. Local pH, electrolyte and structure determine selectivity."],["Experimental analysis","Use calibrated chromatography or equivalent assays for all relevant gas and liquid products. Convert actual molar rates to partial currents with balanced stoichiometry; track feed/outlet flow and carbonates. Distinguish single-pass conversion, FE and energy efficiency."],["Stability and controls","Assess catalyst dissolution, Cu reconstruction, GDE flooding, carbonate precipitation, crossover and solvent-derived products. Blank electrolysis and carbon isotope labeling can help establish product origin."]],tools:["faradaic-efficiency","gas-yield"]},
 no3rr:{equations:[["Nitrate to nitrite","NO₃⁻ + 2H⁺ + 2e⁻ → NO₂⁻ + H₂O"],["Nitrate to ammonium","NO₃⁻ + 10H⁺ + 8e⁻ → NH₄⁺ + 3H₂O"],["Nitrite to ammonium","NO₂⁻ + 8H⁺ + 6e⁻ → NH₄⁺ + 2H₂O"],["Nitrate to nitrogen","2NO₃⁻ + 12H⁺ + 10e⁻ → N₂ + 6H₂O"]],sections:[["Mechanistic alternatives","Nitrite can form a branch point; adsorbed NO-related and hydrogenated intermediates may lead to ammonium or N–N coupling. A product network is more defensible than a universal elementary sequence."],["Materials and interface","Cu-based, transition-metal and single-site materials have been investigated; selectivity depends on activity of nitrogen species, local pH, coverage and competing HER."],["Experiments and artifacts","Track nitrogen inventory across compartments, assay interferences, ammonia volatility and background. Compare nitrate-free controls, nitrite reactivity and time-resolved product data."]],tools:["faradaic-efficiency"]},
 nrr:{equations:[["Overall formal acid reaction","N₂ + 6H⁺ + 6e⁻ → 2NH₃"],["Ammonium in acid","N₂ + 8H⁺ + 6e⁻ → 2NH₄⁺"]],sections:[["Candidate mechanisms","Associative distal, alternating and dissociative pathways are proposed for various systems; their occurrence requires direct supporting evidence. The overall equation alone does not establish activation at the electrode."],["Experimental validity","Compare N₂ and inert-gas blanks, measure ammonia/NOx in gas before and after purification, test cell materials and catalyst, then perform quantitative isotope accounting. Report limits of quantification and uncertainty rather than subtracting an uncontrolled blank."],["Interpretation","Where source attribution is unresolved, do not claim N₂ fixation. Report negative or indeterminate results. Conventional catalyst activity descriptors cannot replace rigorous product provenance."]],tools:["faradaic-efficiency","ratio-uncertainty"]},
 "alcohol-oxidation":{equations:[["Complete methanol oxidation","CH₃OH + H₂O → CO₂ + 6H⁺ + 6e⁻"],["Ethanol to acetic acid","C₂H₅OH + H₂O → CH₃COOH + 4H⁺ + 4e⁻"],["Complete ethanol oxidation","C₂H₅OH + 3H₂O → 2CO₂ + 12H⁺ + 12e⁻"]],sections:[["Reaction networks and materials","Pt, Pd, alloys and oxide/hydroxide surfaces can favor different dehydrogenation and oxygenation pathways. Adsorbed CO and acetyl-like species may accumulate. C–C cleavage is a separate mechanistic challenge."],["Experiments and analysis","Collect liquid and gaseous products, report charge and carbon balances, quantify carbonate and use solvent/support blanks. In situ infrared spectra can probe candidate adsorbates, but pair them with product flux."],["Stability and controls","Potential-dependent oxide formation, poisoning, carbon-support oxidation and dissolution can redistribute current. Compare electrolyte composition, time dependence and reproducible cleaning/conditioning."]],tools:["faradaic-efficiency"]}
};
paths[2]=["Electrocatalysis researcher","Connect surface chemistry, kinetics, transport and reaction modules.","exchange adsorption tafel-method area electrocatalyst-metrics orr-chemistry oer her co2rr spectroscopy validation"];
paths.push(["Water electrolysis","Water equilibrium, hydrogen and oxygen kinetics, gas recovery and device boundaries.","water-stability her oer faradaic cell-geometry devices"],["Surface science and spectroscopy","Link working-state interface chemistry to independent probes.","interface adsorption surface-state xps xas infrared uvvis microscopy validation"],["Data quality and experimental design","Connect calibration, instrument checks and uncertainty.","potentiostat cell-geometry ohmic calibration uncertainty data-processing"]);
protocols.push(
 ["OER benchmarking","oer","Measure oxygen production and potential-dependent activity.","Calibrated reference, appropriate electrode and gas collection; separate counter products.","Condition reproducibly, collect blank and stepped polarization, measure O₂ at representative holds, check iR.","Report gas recovery, FE, loading, area, dissolution and repeated preparation."],
 ["HER gas recovery","her","Compare target gas rate and electrochemical charge.","Use approved gas-compatible cell, calibrated gas assay and separated counter.","Measure background, collect steady-state polarization and time-matched gas inventory.","Check H₂ recovery, bubbles, reference drift and counter contamination."],
 ["CO₂RR product accounting","co2rr","Resolve competing carbon and hydrogen products.","Calibrated feed/outlet flow, gas and liquid analysis, matrix standards.","Collect timed product samples and charge at fixed bias; evaluate crossover and carbonate.","Report partial currents, carbon balance and recovery, not FE alone."],
 ["Nitrate product accounting","no3rr","Measure nitrogen balance across products.","Matrix-matched nitrate, nitrite and ammonia assays, blanks and separation.","Compare initial/final inventories, time-resolved conversion and charge.","Test ammonia contamination, spike recovery and competing products."],
 ["Potential-step current","chronoamperometry","Separate transient charging from reaction and diffusion.","Defined WE geometry, reference, bandwidth and controlled initial state.","Record blank and reactant steps with adequate time resolution; compare t⁻¹/² scaling.","Identify instrument limit, early RC response and late convection."],
 ["Optical spectroelectrochemistry","infrared","Relate potential-dependent bands to functional measurements.","Document cell/optics, reference and background, optical geometry and timing.","Collect synchronized spectra and current; change reference, isotope or potential to test assignments.","Check solvent subtraction, bubbles, orientation and independent product evidence."],
 ["Local activity mapping","microscopy","Compare spatial activity and morphology.","Calibrate probe, wetting footprint and current response; use stable reference.","Collect repeated images or local maps and register with structural characterization.","Avoid treating footprint or height contrast as intrinsic chemistry."],
 ["Constant-current battery test","battery","Measure charge, energy and cycling response.","Set justified voltage window and temperature with approved battery safety systems.","Integrate charge and voltage-current product over charge/discharge intervals.","Report cutoff, mass basis, C-rate, energy efficiency and independent cells."],
 ["Sensor calibration","sensors","Validate response in the sample matrix.","Prepare matrix blanks and independent standards, control temperature.","Collect calibration, spike recovery and interferent tests.","Report uncertainty, fit residuals, drift and limits of quantification."],
 ["Nitrogen-source validation","nrr","Assess whether ammonia derives from nitrogen feed.","Characterize gas, electrolyte and materials for ammonia and reducible nitrogen.","Use inert and open-circuit controls and quantitative isotope assays with gas purification.","Require mass balance and uncertainty sufficient to separate contamination."]
);
trouble.push(
 ["OER current without expected oxygen","oer","Measure gas recovery, dissolved gas, crossover and blank support oxidation. Oxide charging and corrosion can contribute anodic charge."],
 ["OER potential rises during a hold","oer","Track resistance, gas coverage, catalyst mass and reference stability. Stable imposed current is not evidence of stable surface."],
 ["HER activity improves after cycling","her","Check counter redeposition, roughness and surface conditioning. Compare a separated counter and independent surface analysis."],
 ["HER current but deficient hydrogen recovery","her","Check leakage, dissolved H₂, crossover, hydride uptake and gas-calibration interval before assigning side reactions."],
 ["CO₂RR total current rises but selectivity falls","co2rr","Compute partial currents; assess HER, flooding, local pH, CO₂ supply and carbon balance."],
 ["Nitrate disappearance without nitrogen closure","no3rr","Measure nitrite and other products, adsorption, ammonia volatilization and assay recovery; verify both compartments."],
 ["Ammonia detected in nitrogen reduction","nrr","Establish feed and material blanks and quantitative isotope accounting; avoid treating trace contamination as fixation."],
 ["Unstable baseline in IR difference spectrum","infrared","Repeat references and blank electrolyte, check optical drift, bubbles, water contributions and surface orientation."],
 ["XPS binding energies shift together","xps","Test charging and energy referencing; a common shift may not represent a chemical change."],
 ["Capacitive current increases unexpectedly","double-layer-charging","Compare frequency and scan-rate dependence, accessible area, electrolyte and surface redox. Do not equate every current increase with roughness."],
 ["Gas diffusion electrode suddenly loses current","cell-geometry","Inspect feed flow, wetting, pressure, salt deposition and electrical contacts; compare recovery under controlled conditions."],
 ["Battery capacity appears above expected value","battery","Check mass basis, parasitic charge, voltage limits, integration and current calibration."],
 ["Ratio uncertainty explodes at low signal","uncertainty","Retain raw numerator and denominator, compare blank noise, account for correlation and mark unreliable ratios rather than clipping."],
 ["Large differences between replicate electrodes","data-processing","Separate scan repeatability from independent preparations; inspect loading, reference, geometry, conditioning and each analysis transform."]
);
Object.assign(glossary,{
 "AEM":"Adsorbate evolution mechanism; a formal surface-intermediate OER pathway.",
 "LOM":"Lattice oxygen mechanism or participation; oxygen atoms from an oxide lattice may contribute to products under defined conditions.",
 "CHE":"Computational hydrogen electrode; thermodynamic reference for proton–electron chemical potential.",
 "PCET":"Proton-coupled electron transfer; proton and electron transfer can be concerted or sequential.",
 "Volmer step":"Electrochemical adsorption of hydrogen (or reverse oxidation of H*).",
 "Heyrovsky step":"Electrochemical hydrogen desorption or reverse activation.",
 "Tafel step":"Chemical recombination of two adsorbed H atoms or reverse dissociation.",
 "CO₂RR":"Electrochemical carbon dioxide reduction.",
 "NRR":"Electrochemical nitrogen reduction.",
 "NO₃RR":"Electrochemical nitrate reduction.",
 "AOR":"Alcohol oxidation reaction.",
 "Standard state":"Defined reference for activity or fugacity in thermodynamic expressions.",
 "Formal potential":"Conditional equilibrium potential for a specified medium and conventions.",
 "Chemical potential":"Partial molar Gibbs energy.",
 "Electrochemical potential":"Chemical potential including electrical contribution zFφ.",
 "SHE":"Standard hydrogen electrode reference convention.",
 "RHE":"Reversible hydrogen electrode in the specified electrolyte and gas conditions.",
 "Luggin capillary":"Reference junction geometry placing the sensing tip near the working electrode.",
 "Compliance voltage":"Maximum output voltage available to maintain instrument control.",
 "Bipotentiostat":"Instrument controlling two working-electrode potentials relative to a reference.",
 "Diffusion":"Transport driven by chemical potential or concentration gradient.",
 "Migration":"Transport of charged species driven by an electric field.",
 "Convection":"Transport by fluid motion.",
 "Levich equation":"Laminar rotating-disk limiting current relation.",
 "Cottrell equation":"Planar semi-infinite diffusion-limited potential-step current relation.",
 "Microdisk":"Small inlaid disk electrode supporting radial diffusion.",
 "Collection efficiency":"Fraction of released stable generator product collected at a detector under defined conditions.",
 "Double layer":"Interfacial charge separation between electrode and solution.",
 "Potential of zero charge":"Potential where specified surface charge is zero; free and total charge definitions differ.",
 "Differential capacitance":"Derivative of interfacial charge with respect to potential.",
 "Langmuir isotherm":"Independent identical single-occupancy site equilibrium model.",
 "Adsorbate":"Species attached to a surface.",
 "Coverage":"Fraction of specified sites occupied by an adsorbate.",
 "Exchange current density":"Magnitude of opposing partial reaction current densities at equilibrium under defined conditions.",
 "Tafel slope":"Change in overpotential per decade of current in an applicable region.",
 "Reaction order":"Logarithmic derivative of rate with respect to activity under specified conditions.",
 "Mass activity":"Current divided by stated catalyst mass.",
 "Specific activity":"Current divided by stated accessible active area.",
 "TOF":"Turnover frequency per defined active site.",
 "Partial current":"Current attributable to a specified reaction or product.",
 "Charge transfer resistance":"Local differential resistance associated with Faradaic kinetics under a stated model.",
 "Nyquist plot":"Complex impedance plot, commonly −Im Z versus Re Z.",
 "Bode plot":"Frequency-dependent impedance magnitude and phase representation.",
 "Chronoamperometry":"Measure current as a function of time following controlled potential.",
 "Chronopotentiometry":"Measure potential as a function of time under controlled current.",
 "Coulometry":"Quantification through integrated electric charge.",
 "Passivation":"Formation or maintenance of a state with reduced dissolution rate.",
 "Pitting":"Localized corrosion associated with breakdown of protective behavior.",
 "Mixed potential":"Potential at which the sum of relevant partial currents is zero.",
 "XPS":"X-ray photoelectron spectroscopy.",
 "XANES":"X-ray absorption near-edge structure.",
 "EXAFS":"Extended X-ray absorption fine structure.",
 "ATR-SEIRAS":"Attenuated total reflection surface-enhanced infrared absorption spectroscopy.",
 "PM-IRRAS":"Polarization modulation infrared reflection absorption spectroscopy.",
 "Operando":"Measurement under working conditions with concurrent functional information.",
 "In situ":"Measurement in the relevant environment or configuration.",
 "SECCM":"Scanning electrochemical cell microscopy.",
 "GDE":"Gas diffusion electrode.",
 "MEA":"Membrane electrode assembly.",
 "C-rate":"Current divided by stated battery capacity, in reciprocal hours.",
 "Coulombic efficiency":"Discharge charge divided by charge input under a defined cycle.",
 "Energy efficiency":"Useful output energy divided by input energy under defined boundaries.",
 "Pseudocapacitance":"Faradaic charge storage with capacitive electrochemical response.",
 "Blank":"Measurement without the target analyte or reaction, matched to relevant conditions.",
 "Matrix effect":"Effect of sample composition on response or recovery.",
 "LOD":"Limit of detection under a defined statistical decision procedure.",
 "LOQ":"Limit of quantification under defined precision/bias requirements.",
 "Uncertainty":"Parameter describing dispersion of values attributable to a measurand.",
 "Covariance":"Measure of joint variation between uncertain inputs."
});

for(const row of [["gcs-interface",3,"Gouy–Chapman–Stern double layer","Separate compact and diffuse capacitance.","The compact and diffuse regions contribute in series. In the ideal planar symmetric monovalent model, diffuse capacitance increases with absolute diffuse-layer potential and ionic strength. The compact capacitance limits the total.","For a fixed compact capacitance of 20 µF/cm², a diffuse capacitance of 20 µF/cm² gives 10 µF/cm² total.","Measure differential capacitance under conditions with minimal Faradaic interference; compare concentration, potential and frequency.","Ion size, specific adsorption, dielectric saturation and pseudocapacitance can invalidate the continuum model.","Can the series capacitance exceed either component?","No; inverse capacitances add.","gcs","interface potential"],["kl-method",5,"Kinetic–transport separation","Distinguish kinetic limitation from mass transport.","At a fixed potential, independent kinetic and transport limitations give reciprocal addition of magnitudes. For simple RDE transport, the reciprocal limiting term varies with inverse square root of angular speed.","If |jk| = 10 and |jL| = 5 mA/cm², the measured magnitude is 3.33 mA/cm².","Compare rotations at a fixed corrected potential; use consistent areas and backgrounds and test intercept uncertainty.","Side reactions, changing selectivity, film transport and non-first-order kinetics can invalidate a simple Koutecký–Levich interpretation.","Is linearity alone evidence of a fixed electron number?","No; the physical assumptions must be checked.","kl","rotation orr-balance"],["cpe-method",6,"Nonideal impedance: constant phase element","Interpret an empirical distribution-like impedance response.","The CPE admittance is Q(iω)^α. In parallel with a resistance, it produces a depressed arc. Q is not generally a capacitance when α differs from one.","At α=1, the CPE becomes an ideal capacitor; Q has units F.","Measure repeat spectra at small amplitude; compare plausible circuits and inspect residuals, frequency range and parameter correlations.","A good fit cannot uniquely assign roughness, adsorption or a microscopic distribution. Convert Q to capacitance only with a justified circuit-specific relation.","Does α=0.8 uniquely determine surface roughness?","No.","cpe","impedance interface"],["warburg-method",6,"Diffusion impedance","Recognize the limits of semi-infinite diffusion.","A semi-infinite Warburg term has equal real and negative imaginary contributions proportional to ω⁻½. Finite diffusion layers and blocking or transmissive boundaries give different low-frequency limits.","Increasing frequency fourfold halves both ideal diffusion increments.","Check stationarity and frequency range; vary transport length or concentration and compare alternative distributed models.","A 45° segment alone is not unique evidence of diffusion; porous electrodes and distributed circuits can mimic it.","Does the semi-infinite model predict a finite low-frequency plateau?","No; finite-length models are needed for that boundary.","warburg","impedance diffusion"],["xrd",10,"X-ray diffraction and lattice spacing","Connect diffraction geometry to crystal structure.","Bragg diffraction constrains interplanar spacings. Phase assignment uses multiple reflections and structural references; broadening can arise from size, strain and instrument resolution.","At 2θ=40° and λ=1.5406 Å, first-order spacing is about 2.25 Å.","Calibrate angle and resolution, compare reference patterns, record geometry and inspect overlapping peaks.","Texture, substrate reflections, amorphous material and phase mixtures constrain interpretation; one peak is insufficient.","Should 2θ be inserted directly into sin θ?","No; use half the reported angle.","bragg","xps microscopy"],["eqcm-method",10,"Electrochemical quartz crystal microbalance","Relate charge, frequency and interfacial mass.","For a thin rigid uniformly coupled film, the Sauerbrey relation maps overtone-normalized frequency shift to areal mass. Compare signed mass and charge over the same potential or time interval.","For a 5 MHz crystal with nominal 17.7 ng/cm²/Hz sensitivity, −100 Hz at the fundamental gives +1770 ng/cm².","Check overtone scaling, dissipation where available, blank liquid response, temperature and calibration.","Viscoelasticity, trapped liquid, viscosity and roughness can change frequency without equivalent rigid-film mass.","Does positive mass identify an adsorbed species by itself?","No; solvent and counterions may co-transfer.","eqcm","interface faradaic"]]) topics.push(topic(...row));
topics.find(t=>t.id==="xps").tool="xps-energy";
protocols.push(["Impedance model comparison","cpe-method","Test plausible nonideal circuits.","Record electrode area, electrolyte, DC bias and perturbation amplitude.","Repeat spectra, inspect frequency coverage, residual structure and parameter covariance before assigning a CPE.","Check linearity and stationarity; report nonuniqueness."],["Diffraction phase check","xrd","Evaluate structural assignments.","Use a suitable calibrated diffractometer and record wavelength and geometry.","Compare multiple reflections against structural references and check substrate and texture.","Report instrument resolution, uncertainty and phase overlap."],["EQCM mass/charge comparison","eqcm-method","Compare coupled charge and interfacial mass.","Calibrate sensitivity and record overtones, electrolyte and temperature.","Collect synchronized charge and frequency; test blank liquid response and overtone normalization.","Assess rigid-film validity and alternative ion/solvent contributions."]);
trouble.push(["Depressed impedance arc","cpe-method","Compare multiple plausible circuits; an empirical exponent is not a unique structural assignment."],["Low-frequency 45° response","warburg-method","Vary transport and check stationarity before assigning semi-infinite diffusion."],["Unexpected mass-to-charge ratio","eqcm-method","Check liquid loading, solvent and counterion exchange, overtone normalization and side reactions."]);
Object.assign(glossary,{"CPE":"Constant phase element; empirical admittance Q(iω)^α.","Warburg impedance":"Ideal diffusion impedance proportional to inverse square root of angular frequency.","Sauerbrey relation":"Rigid-film conversion of overtone-normalized frequency shift to areal mass.","Bragg angle":"Half of the scattering angle 2θ for the conventional diffraction geometry."});

const v03ReferenceOffset=sources.length;
sources.push(...[["IUPAC Gold Book · Nernst equation (5th ed.)","https://goldbook.iupac.org/terms/view/09068","Activity-based reduction-potential convention."],["Addressing selectivity challenges in seawater splitting: Catalyst design for oxygen and chlorine evolution reactions","https://doi.org/10.1002/bkcs.70003","Competition between chloride oxidation and oxygen evolution."],["Mechanism of electro-oxidation of carbon monoxide on stepped platinum electrodes in alkaline media","https://doi.org/10.1039/B914013A","Surface-dependent CO oxidation and OH-related kinetics."],["Recent advances in formic acid electro-oxidation: from the fundamental mechanism to electrocatalysts","https://doi.org/10.1039/D0NA00803F","Competing formic-acid pathways and catalyst-dependent poisoning."],["Copper-based catalysts for electrochemical carbon monoxide reduction","https://www.sciencedirect.com/science/article/pii/S2666386422003666","CO reduction product networks and copper-based materials."],["Electrochemical ammonia oxidation reaction: From mechanistic understanding to practical applications","https://doi.org/10.1002/inc2.12025","Nitrogen, nitrite and nitrate selectivity."],["Urea removal from aqueous solutions—a review","https://doi.org/10.1007/s10800-016-0993-6","Urea oxidation and alternative conversion pathways."],["Enhanced Electrocatalysis on Copper Nanostructures: Role of the Oxidation State in Sulfite Oxidation","https://doi.org/10.1021/acscatal.3c05897","Oxidation state and sulfite conversion on copper-derived surfaces."],["Quinones: understanding their electrochemistry, chemistry and degradation pathways to tap their full potential in aqueous redox flow batteries","https://doi.org/10.1039/D5TA03034J","Quinone redox, speciation and stability."],["Reaction mechanisms of the oxygen reduction and evolution reactions in aprotic solvents for Li–O₂ batteries","https://www.sciencedirect.com/science/article/pii/S2451910318301984","Superoxide and peroxide pathways in aprotic oxygen electrochemistry."],["Electrochemical Nucleation and Growth Mechanism of Metals","https://doi.org/10.1002/elan.202400115","Nucleation and growth in electrodeposition."],["Characteristics of the Iodide/Triiodide Redox Mediator in Dye-Sensitized Solar Cells","https://doi.org/10.1021/ar900138m","Iodide/triiodide mediator chemistry and device limitations."]]);
const reactionModulesV03=[
 {
  "id": "chloride-oxidation",
  "abbr": "CER",
  "name": "Chloride oxidation",
  "desc": "Anodic selectivity and chlorine chemistry",
  "title": "Chlorine evolution and competing chloride oxidation",
  "summary": "Distinguish chloride-derived charge from oxygen evolution and secondary aqueous chemistry.",
  "body": "Chloride can undergo anodic oxidation to chlorine; dissolved chlorine can hydrolyze to hypochlorous acid, with acid–base speciation toward hypochlorite. Oxygen evolution and corrosion are competing sources of current. Industrial dimensionally stable anodes are designed for application-specific selectivity, not universally for oxygen production.",
  "example": "Two electrons correspond to one Cl₂ equivalent in the formal chloride oxidation balance. A current fraction attributable to chloride oxidation must be measured independently of O₂ production.",
  "control": "This lesson is for interpretation of existing data only. Chlorine and reactive chlorine species are hazardous; experimental work requires specialist facilities, risk assessment and an approved institutional SOP. Use validated product inventories and separately identified oxygen data.",
  "limit": "Total current and potential do not identify free chlorine, dissolved oxidants, O₂ or corrosion. Chemical hydrolysis, speciation, crossover and sampling change recovered inventories.",
  "question": "Does the observation of anodic current in chloride-containing electrolyte establish oxygen evolution?",
  "answer": "No. Chloride oxidation, surface oxidation and corrosion may contribute.",
  "tool": "parallel-selectivity",
  "related": "oer faradaic electrolytes passivation",
  "equations": [
   [
    "Formal chloride oxidation",
    "2Cl⁻ → Cl₂ + 2e⁻"
   ],
   [
    "Subsequent aqueous hydrolysis",
    "Cl₂ + H₂O ⇌ HClO + H⁺ + Cl⁻"
   ],
   [
    "Competing oxygen evolution",
    "2H₂O → O₂ + 4H⁺ + 4e⁻"
   ]
  ],
  "sections": [
   [
    "Mechanistic distinction",
    "Adsorbed halogen-containing species and oxygenated surface intermediates are candidates on different oxides. Competition depends on working surface and solution composition; an overall electron balance does not identify a surface elementary sequence."
   ],
   [
    "Materials and interface",
    "Mixed metal oxide anodes, including Ru- and Ir-containing families, have been studied for competing anodic reactions. Surface oxidation, electrolyte speciation and dissolved products affect measured selectivity."
   ],
   [
    "Analysis and scientific evidence",
    "Compare charge fractions, calibrated product recovery and corrosion information. Distinguish total active chlorine equivalents from molecular chlorine and distinguish chemical conversion after charge transfer."
   ],
   [
    "Stability and safety",
    "Corrosive or toxic oxidants and gas crossover are critical hazards. This is not a preparation or operating protocol; use approved specialist procedures only."
   ]
  ],
  "tools": [
   "parallel-selectivity",
   "faradaic-efficiency",
   "water-window"
  ],
  "network": [
   [
    "Chloride-containing interface",
    "Anodic current"
   ],
   [
    "Chloride oxidation",
    "Cl₂-derived species"
   ],
   [
    "Parallel OER",
    "O₂"
   ],
   [
    "Material oxidation",
    "Corrosion / oxide charge"
   ]
  ],
  "ref": 1
 },
 {
  "id": "co-oxidation",
  "abbr": "COOX",
  "name": "Carbon monoxide oxidation",
  "desc": "Adsorbate removal and surface poisoning",
  "title": "Carbon monoxide electrooxidation and stripping",
  "summary": "Connect adsorbed CO removal, oxygenated surface species and site recovery.",
  "body": "CO can occupy metal surface sites and suppress other reactions. Its electrooxidation to CO₂ often involves interaction with oxygenated adsorbates or water-derived species. A formal Langmuir–Hinshelwood-like picture on Pt is useful, but the elementary rate control and site geometry depend on surface and electrolyte.",
  "example": "Complete oxidation of one adsorbed CO molecule transfers two electrons in the formal balance. An integrated stripping charge of 193 µC corresponds to 1.00 nmol CO if all charge is attributable to that process.",
  "control": "Interpret existing CO-stripping datasets using matched background, initial coverage, surface history and independent product or spectroscopic evidence. CO is toxic; real gas work requires specialist approved equipment and procedures.",
  "limit": "CO stripping charge is a probe-dependent area metric. CO adsorption stoichiometry, incomplete coverage, baseline and surface oxidation affect the result. A peak potential alone does not determine an elementary barrier.",
  "question": "Does disappearance of an infrared CO band necessarily mean electrooxidation to CO₂?",
  "answer": "No; desorption, orientation and optical response can also change the band.",
  "tool": "competitive-adsorption",
  "related": "alcohol-oxidation area infrared adsorption",
  "equations": [
   [
    "Overall acid oxidation",
    "CO + H₂O → CO₂ + 2H⁺ + 2e⁻"
   ],
   [
    "Formal alkaline oxidation",
    "CO + 2OH⁻ → CO₂ + H₂O + 2e⁻"
   ]
  ],
  "steps": [
   [
    "CO adsorption",
    "CO + * ⇌ CO*",
    "CO + * ⇌ CO*"
   ],
   [
    "OH formation",
    "H₂O + * ⇌ OH* + H⁺ + e⁻",
    "OH⁻ + * ⇌ OH* + e⁻"
   ],
   [
    "Illustrative surface reaction",
    "CO* + OH* → CO₂ + 2* + H⁺ + e⁻",
    "CO* + OH* + OH⁻ → CO₂ + 2* + H₂O + e⁻"
   ]
  ],
  "sections": [
   [
    "Mechanistic alternatives",
    "A coadsorbed CO/OH model requires neighboring accessible sites. Direct water-assisted pathways or other interfacial routes may contribute. On stepped Pt, terrace and defect populations can have different kinetics."
   ],
   [
    "Materials and interfacial effects",
    "Pt, Pd and oxophilic alloy components are studied in relation to CO binding and availability of oxygenated species. Anion adsorption, local pH and surface structure can shift stripping behavior."
   ],
   [
    "Analysis and validation",
    "Separate pre-existing adsorbate charge from ongoing oxidation of dissolved CO. Compare initial and repeat traces, independently justified baseline and product evidence; propagate coverage and area uncertainty."
   ],
   [
    "Stability",
    "Probe-induced oxidation or reconstruction can alter the surface between measurements. Report conditioning and verify that the chosen stripping region does not irreversibly change the electrode."
   ]
  ],
  "tools": [
   "competitive-adsorption",
   "faradaic-efficiency",
   "ecsa"
  ],
  "network": [
   [
    "CO* + accessible site",
    "Adsorbate-covered surface"
   ],
   [
    "OH* availability",
    "Neighboring sites"
   ],
   [
    "CO₂ formation",
    "Site regeneration"
   ],
   [
    "Competing adsorbates",
    "Blocked or altered surface"
   ]
  ],
  "ref": 2
 },
 {
  "id": "formic-oxidation",
  "abbr": "FAOR",
  "name": "Formic acid oxidation",
  "desc": "Direct conversion and CO poisoning",
  "title": "Formic acid and formate electrooxidation",
  "summary": "Compare candidate direct paths with indirect CO-forming pathways.",
  "body": "Formic acid/formate conversion to CO₂ is formally a two-electron oxidation. On Pt-group surfaces, a route producing strongly adsorbed CO can compete with pathways that avoid persistent CO. The precise reactive role of adsorbed formate depends on surface and experimental evidence.",
  "example": "At unit efficiency 2F coulombs oxidize one mole formic acid to CO₂. A 75% charge fraction at 8 mA yields 6 mA assigned to the target conversion.",
  "control": "Compare matched product inventories, potential-dependent infrared bands and steady-state current with surface preparation and pH documented. Track carbonate and carbon balance.",
  "limit": "An intense formate band can represent a spectator rather than a rate-carrying intermediate. CO-related poisoning can coexist with direct conversion, and the relative contributions need not be constant.",
  "question": "Does lower CO coverage prove a larger intrinsic direct-path rate?",
  "answer": "No. Area, adsorption, charge balance and independent turnover information are required.",
  "tool": "parallel-selectivity",
  "related": "co-oxidation alcohol-oxidation infrared electrocatalyst-metrics",
  "equations": [
   [
    "Formic acid",
    "HCOOH → CO₂ + 2H⁺ + 2e⁻"
   ],
   [
    "Formate in alkaline representation",
    "HCOO⁻ + OH⁻ → CO₂ + H₂O + 2e⁻"
   ],
   [
    "Formal dehydration side path",
    "HCOOH + * → CO* + H₂O"
   ]
  ],
  "sections": [
   [
    "Mechanistic alternatives",
    "A direct route avoids long-lived CO poisoning; an indirect route produces CO* before oxidation. Formate-like structures are observed or proposed on particular surfaces, but their kinetic role cannot be inferred from concentration or band intensity alone."
   ],
   [
    "Catalyst families and interfacial effects",
    "Pt and Pd are common models. Alloying, ensemble geometry, defects, anions, acid–base speciation and oxygenated adsorbates affect reaction rate and poisoning."
   ],
   [
    "Experimental analysis",
    "Report full current, CO₂ or carbonate recovery and mass/specific/geometric normalization. Compare potential holds and repeat scans, not just initial peak currents."
   ],
   [
    "Working-state evidence",
    "Time-resolved IR and independent product analysis can test whether CO and formate track inhibition or conversion. Surface stability and dissolution must be assessed separately from activity."
   ]
  ],
  "tools": [
   "parallel-selectivity",
   "competitive-adsorption",
   "faradaic-efficiency",
   "intermediate-survival"
  ],
  "network": [
   [
    "HCOOH / HCOO⁻",
    "Reactant pool"
   ],
   [
    "Direct candidates",
    "CO₂"
   ],
   [
    "Indirect branch",
    "CO* → CO₂"
   ],
   [
    "Persistent coverage",
    "Site blocking"
   ]
  ],
  "ref": 3
 },
 {
  "id": "co-reduction",
  "abbr": "CORR",
  "name": "Carbon monoxide reduction",
  "desc": "Carbon coupling beyond CO₂ activation",
  "title": "Electrochemical carbon monoxide reduction",
  "summary": "Track CO conversion to C₁ and C₂ products separately from CO₂ activation.",
  "body": "CO reduction investigates chemistry downstream of CO formation in CO₂ electroreduction. Copper-based interfaces can produce methane, ethylene and oxygenated carbon products. Surface *CO coverage, C–C coupling, proton donors, local pH and gas transport influence selectivity.",
  "example": "The formal electron demand per ethylene molecule from two CO molecules is eight, rather than twelve from two CO₂ molecules. Using the wrong feed basis biases Faradaic efficiency.",
  "control": "Analyze existing calibrated gas and liquid product data on a common charge and carbon basis. Toxic CO requires specialist closed systems and institutional approval for actual experiments.",
  "limit": "CO feed conversion, charge selectivity and carbon utilization are distinct. Carbon contamination, gas leakage and crossover can obscure the carbon balance.",
  "question": "Can CO and CO₂ reduction use the same electron number for ethylene production?",
  "answer": "No. The carbon oxidation states of the feeds differ.",
  "tool": "faradaic-efficiency",
  "related": "co2rr faradaic cell-geometry electrocatalyst-metrics",
  "equations": [
   [
    "Methane from CO",
    "CO + 6H⁺ + 6e⁻ → CH₄ + H₂O"
   ],
   [
    "Ethylene from CO",
    "2CO + 8H⁺ + 8e⁻ → C₂H₄ + 2H₂O"
   ],
   [
    "Ethanol from CO",
    "2CO + 8H⁺ + 8e⁻ → C₂H₆O + H₂O"
   ]
  ],
  "sections": [
   [
    "Mechanistic alternatives",
    "Hydrogenation of adsorbed CO and coupling of carbon-containing surface species are possible branches. *CO dimer-like states and other coupling routes are model candidates; universal sequences should not be assumed."
   ],
   [
    "Materials and interface",
    "Copper surface structure, electrolyte composition, transport and reconstruction influence the carbon-product network. Distinguish gas-phase feed availability from actual surface coverage."
   ],
   [
    "Experimental analysis",
    "Use feed-specific balanced reactions to convert molar production into partial current. Report product recovery in gas and liquid compartments, total carbon recovery and blank contributions."
   ],
   [
    "Stability and interpretation",
    "GDE flooding, local pH drift, catalyst reorganization and loss of carbon products can alter apparent selectivity. This article is not a gas handling SOP."
   ]
  ],
  "tools": [
   "faradaic-efficiency",
   "parallel-selectivity",
   "film-diffusion"
  ],
  "network": [
   [
    "CO / CO*",
    "Carbon source"
   ],
   [
    "C₁ branch",
    "CH₄"
   ],
   [
    "C–C coupling",
    "C₂H₄ / oxygenates"
   ],
   [
    "Parallel cathodic current",
    "H₂"
   ]
  ],
  "ref": 4
 },
 {
  "id": "ammonia-oxidation",
  "abbr": "NH₃OR",
  "name": "Ammonia oxidation",
  "desc": "Nitrogen-product selectivity",
  "title": "Ammonia electrooxidation",
  "summary": "Compare nitrogen gas and oxidized nitrogen products.",
  "body": "Ammonia oxidation can produce N₂, nitrite or nitrate under different catalytic conditions. Ammonia/ammonium speciation affects availability; adsorbed nitrogen-containing species and oxygenated intermediates can redirect chemistry or inhibit sites.",
  "example": "Conversion to N₂ transfers three electrons per nitrogen atom, while conversion to nitrite or nitrate formally transfers six or eight. Nitrogen and charge balances therefore answer different questions.",
  "control": "Compare existing nitrogen-product and charge data, including blanks and recovered gas and liquid inventory. Actual work with ammonia requires appropriate chemical risk assessment and approved SOPs.",
  "limit": "Ammonia disappearance can include volatilization, crossover or adsorption. Nitrite, nitrate and N₂ quantification must include background and recovery uncertainty.",
  "question": "Does ammonia removal establish selectivity to N₂?",
  "answer": "No. The full nitrogen inventory is needed.",
  "tool": "faradaic-efficiency",
  "related": "no3rr nrr faradaic electrocatalyst-metrics",
  "equations": [
   [
    "N₂ in alkaline convention",
    "2NH₃ + 6OH⁻ → N₂ + 6H₂O + 6e⁻"
   ],
   [
    "Nitrite in alkaline convention",
    "NH₃ + 7OH⁻ → NO₂⁻ + 5H₂O + 6e⁻"
   ],
   [
    "Nitrate in alkaline convention",
    "NH₃ + 9OH⁻ → NO₃⁻ + 6H₂O + 8e⁻"
   ]
  ],
  "sections": [
   [
    "Mechanistic alternatives",
    "Dehydrogenated NHx species and possible N–N coupling are commonly considered for N₂ production. Oxygenated pathways to nitrite and nitrate may compete; the working surface determines feasible steps."
   ],
   [
    "Materials and interface",
    "Pt-group and transition-metal-based catalysts are investigated for different nitrogen products. OH adsorption, surface oxide state, ammonia activity and local pH can influence selectivity."
   ],
   [
    "Analytical requirements",
    "Quantify nitrogen in gas and liquid, distinguish ammonia from ammonium through specified analytical convention, and compare all products with electron-equivalent current."
   ],
   [
    "Stability",
    "Adsorbed nitrogen species, oxide changes and catalyst dissolution can alter activity with time. Control blank ammonia recovery and use independent material characterization."
   ]
  ],
  "tools": [
   "faradaic-efficiency",
   "parallel-selectivity",
   "buffer-ph"
  ],
  "network": [
   [
    "NH₃ / NH₄⁺",
    "Nitrogen source"
   ],
   [
    "N–N coupling candidates",
    "N₂"
   ],
   [
    "Oxygenated routes",
    "NO₂⁻ / NO₃⁻"
   ],
   [
    "Side processes",
    "OER / inventory loss"
   ]
  ],
  "ref": 5
 },
 {
  "id": "urea-oxidation",
  "abbr": "UOR",
  "name": "Urea oxidation",
  "desc": "Coupled carbon and nitrogen accounting",
  "title": "Urea electrooxidation",
  "summary": "Understand the formal six-electron conversion and competing products.",
  "body": "Urea oxidation is studied as a possible anodic process in nitrogen-containing wastewater treatment and electrolysis. The commonly written complete conversion produces nitrogen gas and carbon dioxide equivalents, but alternative nitrogen-containing products and surface redox can contribute.",
  "example": "Complete ideal conversion of 1 mmol urea to N₂ and CO₂ requires 6F×0.001 = 578.9 C. The charge alone does not establish that conversion pathway.",
  "control": "For existing datasets, compare residual urea, carbon products, nitrogen products and charge over the same interval. Treat potential-dependent Ni-based surface redox separately from product current.",
  "limit": "Carbonate formation, incomplete oxidation, nitrogen side products and catalyst charging complicate attribution. Total removal is not a substitute for product identification.",
  "question": "Does a Ni oxidation peak prove urea oxidation?",
  "answer": "No. The surface redox transition can occur without urea conversion.",
  "tool": "faradaic-efficiency",
  "related": "ammonia-oxidation oer faradaic surface-state",
  "equations": [
   [
    "Formal complete alkaline conversion",
    "CH₄N₂O + 6OH⁻ → N₂ + CO₂ + 5H₂O + 6e⁻"
   ],
   [
    "Subsequent carbonate formation",
    "CO₂ + 2OH⁻ → CO₃²⁻ + H₂O"
   ]
  ],
  "sections": [
   [
    "Mechanistic alternatives",
    "Ni-containing oxyhydroxide interfaces can couple redox-state changes and adsorbate conversion. Direct electrochemical turnover and chemically mediated routes have been discussed; a formal overall balance is not an elementary cycle."
   ],
   [
    "Materials and interface",
    "Ni-based materials, mixed oxides and other families are studied. Surface hydroxylation, reactant binding, local chemistry and competing OER determine the observed response."
   ],
   [
    "Analysis",
    "Track carbon and nitrogen atom inventories independently, including inorganic carbon speciation and partial products. Use product-derived electron balances rather than assigning the entire anodic current."
   ],
   [
    "Stability and artifacts",
    "Electrode charging, reconstruction, dissolved metal and oxygen evolution can masquerade as increased conversion. Compare blanks and stable working-state data."
   ]
  ],
  "tools": [
   "faradaic-efficiency",
   "parallel-selectivity",
   "electrolysis-energy"
  ],
  "network": [
   [
    "Urea",
    "C and N inventory"
   ],
   [
    "Formal complete path",
    "N₂ + CO₂ / carbonate"
   ],
   [
    "Incomplete conversion",
    "Nitrogen / carbon species"
   ],
   [
    "Surface redox",
    "Charging / OER"
   ]
  ],
  "ref": 6
 },
 {
  "id": "sulfite-oxidation",
  "abbr": "SO₃OR",
  "name": "Sulfite oxidation",
  "desc": "Sulfur oxidation and chemical background",
  "title": "Sulfite and bisulfite electrooxidation",
  "summary": "Separate electrochemical sulfate production from chemical oxidation and speciation.",
  "body": "Sulfite and bisulfite are sulfur(IV) species whose relative abundance depends on pH. Oxidation to sulfate is formally a two-electron process per sulfur atom. Chemical oxygen-driven oxidation and radical pathways may contribute in particular systems.",
  "example": "A formal 2e balance predicts 19.3 C for quantitative conversion of 100 µmol sulfite to sulfate. Chemical sulfate formation can make apparent electrochemical efficiency excessive.",
  "control": "Compare matrix-matched sulfur speciation, oxygen history, open-circuit blanks and time-aligned charge. Use institutionally approved procedures for sulfur-containing chemicals.",
  "limit": "Sulfite depletion alone does not establish electrooxidation, since solution reactions and sample handling can change speciation. Surface oxidation can add background current.",
  "question": "Can sulfate formation occur without passed charge?",
  "answer": "Yes. Chemical oxidation by dissolved oxygen or other oxidants can contribute.",
  "tool": "faradaic-efficiency",
  "related": "faradaic calibration electrolytes surface-state",
  "equations": [
   [
    "Alkaline formal oxidation",
    "SO₃²⁻ + 2OH⁻ → SO₄²⁻ + H₂O + 2e⁻"
   ],
   [
    "Bisulfite acid representation",
    "HSO₃⁻ + H₂O → SO₄²⁻ + 3H⁺ + 2e⁻"
   ],
   [
    "Chemical oxygen oxidation",
    "2SO₃²⁻ + O₂ → 2SO₄²⁻"
   ]
  ],
  "sections": [
   [
    "Mechanistic alternatives",
    "Surface-mediated electron transfer, oxygenated adsorbates and solution radical reactions may contribute depending on electrolyte and electrode. No single elementary path is assigned."
   ],
   [
    "Materials and interface",
    "Carbon, noble metals and copper-derived oxide surfaces have been investigated. Working oxidation state and adsorption of sulfur species affect kinetics."
   ],
   [
    "Analysis",
    "Report total sulfur balance, measured sulfite/bisulfite convention, sulfate recovery, blank chemical loss and charge. Compare potential-dependent currents only after matched background evaluation."
   ],
   [
    "Stability",
    "Track surface changes and chemical depletion between measurements. Matrix and oxygen controls are essential for reproducibility."
   ]
  ],
  "tools": [
   "faradaic-efficiency",
   "buffer-ph",
   "parallel-selectivity"
  ],
  "network": [
   [
    "S(IV) pool",
    "Sulfite / bisulfite"
   ],
   [
    "Electrooxidation",
    "Sulfate"
   ],
   [
    "Chemical oxidation",
    "Sulfate without charge"
   ],
   [
    "Surface reaction",
    "Changed active state"
   ]
  ],
  "ref": 7
 },
 {
  "id": "quinone-redox",
  "abbr": "Q/H₂Q",
  "name": "Quinone redox",
  "desc": "PCET and organic charge storage",
  "title": "Quinone/hydroquinone electrochemistry",
  "summary": "Connect protonation, electron transfer and reversible organic storage.",
  "body": "Quinone/hydroquinone couples provide a model of proton-coupled electron transfer. Depending on solvent, pH and substituents, successive one-electron transfers, semiquinone states and protonation equilibria can give different voltammetric features. Redox-flow battery molecules also face chemical degradation and crossover.",
  "example": "For the formal two-proton two-electron couple at fixed oxidized/reduced activity ratio, ideal equilibrium potential shifts −59.16 mV per pH unit vs SHE at 298.15 K.",
  "control": "Compare pH-dependent equilibrium or voltammetric data on a consistent reference scale. Use spectra, reversibility and concentration-dependent controls to constrain protonation and redox states.",
  "limit": "A single two-electron wave need not establish a concerted elementary 2e/2H event. Radical disproportionation, adsorption and follow-up chemistry can merge or distort waves.",
  "question": "Does an ideal pH slope distinguish concerted from sequential PCET?",
  "answer": "No. The slope constrains net equilibrium stoichiometry under stated assumptions.",
  "tool": "concentration-cell",
  "related": "pcet potential cv-method battery",
  "equations": [
   [
    "Benzoquinone/hydroquinone in acid",
    "C₆H₄O₂ + 2H⁺ + 2e⁻ ⇌ C₆H₆O₂"
   ],
   [
    "Formal aprotic first electron",
    "C₆H₄O₂ + e⁻ ⇌ C₆H₄O₂⁻"
   ],
   [
    "Formal second electron",
    "C₆H₄O₂⁻ + e⁻ ⇌ C₆H₄O₂²⁻"
   ]
  ],
  "sections": [
   [
    "Mechanistic alternatives",
    "A square scheme couples sequential electron transfer and protonation equilibria; semiquinone stability depends on medium. The displayed acid and aprotic equations are alternative representations, not a single universal path."
   ],
   [
    "Molecular materials and interface",
    "Substituents tune reduction energies, solubility and chemical stability. Carbon and other electrode surfaces can alter adsorption or kinetics; distinguish bulk redox from surface-confined responses."
   ],
   [
    "Experimental analysis",
    "Compare peak separation, scan-rate dependence, pH slopes, charge recovery and spectroscopic evidence. Use activity conventions or conditional formal potentials consistently."
   ],
   [
    "Stability",
    "Nucleophilic addition, radical reactions, disproportionation and crossover can degrade storage capacity. Verify chemical identity and mass balance, not just reversible current."
   ]
  ],
  "tools": [
   "nernst",
   "surface-cv",
   "intermediate-survival",
   "battery-energy"
  ],
  "network": [
   [
    "Quinone",
    "Oxidized state"
   ],
   [
    "Single electron",
    "Semiquinone candidate"
   ],
   [
    "Further reduction / protonation",
    "Hydroquinone"
   ],
   [
    "Chemical follow-up",
    "Loss / disproportionation"
   ]
  ],
  "ref": 8
 },
 {
  "id": "aprotic-oxygen",
  "abbr": "Aprotic ORR/OER",
  "name": "Aprotic oxygen redox",
  "desc": "Superoxide and lithium peroxide",
  "title": "Oxygen reduction and evolution in aprotic electrolytes",
  "summary": "Distinguish one-electron superoxide and metal–oxygen storage pathways from aqueous ORR.",
  "body": "In aprotic solvents, oxygen can accept one electron to form superoxide. In Li–O₂ systems, association with Li⁺ and further reduction or disproportionation can produce Li₂O₂. Solvent, cation coordination, solid deposition and side reactions govern reversibility.",
  "example": "Quantitative Li₂O₂ production corresponds formally to two electrons per O₂. Superoxide-only formation corresponds to one electron per O₂, so oxygen consumption must be measured independently.",
  "control": "Interpret existing oxygen-consumption, peroxide inventory and capacity data on consistent cell boundaries. Real nonaqueous cells and reactive oxygen intermediates require specialist facilities and approved procedures.",
  "limit": "Discharge capacity does not identify Li₂O₂; electrolyte and carbon decomposition may contribute. Oxygen recovered on charging need not equal consumed oxygen.",
  "question": "Can aqueous RRDE peroxide equations be transferred directly to an aprotic Li–O₂ system?",
  "answer": "No. Products, detector response and solid/solution chemistry differ.",
  "tool": "faradaic-efficiency",
  "related": "orr-chemistry battery devices surface-state",
  "equations": [
   [
    "One-electron oxygen reduction",
    "O₂ + e⁻ ⇌ O₂⁻"
   ],
   [
    "Ion association",
    "Li⁺ + O₂⁻ ⇌ LiO₂"
   ],
   [
    "Lithium peroxide electroformation",
    "LiO₂ + Li⁺ + e⁻ → Li₂O₂"
   ],
   [
    "Chemical disproportionation",
    "2LiO₂ → Li₂O₂ + O₂"
   ],
   [
    "Formal charging reaction",
    "Li₂O₂ → 2Li⁺ + O₂ + 2e⁻"
   ]
  ],
  "sections": [
   [
    "Mechanistic alternatives",
    "Soluble and surface-associated superoxide and LiO₂-like intermediates can have different lifetimes; solid peroxide formation may occur via electrochemical and chemical steps. The net product does not establish a unique growth route."
   ],
   [
    "Materials and interface",
    "Porous carbon, alternative supports and catalysts influence available surface, deposition and parasitic chemistry. Solvation and salt coordination affect intermediate stability."
   ],
   [
    "Analysis",
    "Combine oxygen inventory, product analysis and charge, distinguish reversible and irreversible loss and report reference and cell voltage conventions."
   ],
   [
    "Stability",
    "Reactive oxygen species can degrade solvent, salt and support. Solid product morphology can block transport; cycling capacity and gas recovery should be evaluated separately."
   ]
  ],
  "tools": [
   "faradaic-efficiency",
   "intermediate-survival",
   "solid-diffusion-time",
   "battery-energy"
  ],
  "network": [
   [
    "O₂",
    "Aprotic oxygen pool"
   ],
   [
    "One electron",
    "O₂⁻ / LiO₂"
   ],
   [
    "Further conversion",
    "Li₂O₂"
   ],
   [
    "Side chemistry",
    "Electrolyte / support degradation"
   ]
  ],
  "ref": 9
 },
 {
  "id": "copper-deposition",
  "abbr": "Cu deposition",
  "name": "Copper electrodeposition",
  "desc": "Metal growth and stripping",
  "title": "Copper electrodeposition and anodic dissolution",
  "summary": "Connect electron balance, deposition morphology and reversible stripping.",
  "body": "Copper ions can be reduced to metallic Cu and oxidized back into solution. Complexation, substrate, interfacial energy and overpotential affect nucleation and growth. Cu(I) intermediates or chemical disproportionation may occur in specific electrolytes.",
  "example": "A cathodic charge magnitude of 1 C deposits 0.329 mg Cu for the Cu²⁺/Cu balance at unit efficiency. Morphology is not fixed by that mass.",
  "control": "Compare calibrated charge, independent mass or dissolved inventory, initial substrate and microscopy. Use approved electrolyte and waste procedures and separate deposition from background reduction.",
  "limit": "Hydrogen evolution, Cu(I) speciation, trapped liquid and spontaneous corrosion can make stripping charge differ from deposited mass.",
  "question": "Does equal deposition charge ensure equal accessible area?",
  "answer": "No. Nucleation, morphology, transport and side reactions can differ.",
  "tool": "faraday",
  "related": "deposition nucleation nanoparticles eqcm-method",
  "equations": [
   [
    "Net Cu²⁺ deposition",
    "Cu²⁺ + 2e⁻ ⇌ Cu"
   ],
   [
    "Possible Cu(I) reduction",
    "Cu⁺ + e⁻ ⇌ Cu"
   ],
   [
    "Formal Cu(I) disproportionation",
    "2Cu⁺ ⇌ Cu²⁺ + Cu"
   ]
  ],
  "sections": [
   [
    "Mechanistic alternatives",
    "Adsorption, surface diffusion and nucleation precede growth in many systems. Sequential reduction through Cu(I) may be relevant depending on ligands and electrolyte; the net 2e reaction does not resolve the sequence."
   ],
   [
    "Materials and interface",
    "Substrate identity, crystal orientation, additives, complexing ligands and transport affect deposit morphology. Film conductivity and adhesion can alter accessibility."
   ],
   [
    "Experimental analysis",
    "Use charge/mass consistency, separate cathodic and anodic integrals and compare independent microscopy. Time-dependent transient models must be restricted to their assumed geometry and nucleation regime."
   ],
   [
    "Stability",
    "Copper can corrode, passivate, detach or redistribute. Ex situ morphology may differ from the working state; report history and quantify recovery."
   ]
  ],
  "tools": [
   "faraday",
   "particle-area",
   "eqcm",
   "film-diffusion"
  ],
  "network": [
   [
    "Cu ions",
    "Solution species"
   ],
   [
    "Electron transfer",
    "Nuclei"
   ],
   [
    "Growth",
    "Metal deposit"
   ],
   [
    "Reverse / side path",
    "Dissolution / corrosion"
   ]
  ],
  "ref": 10
 },
 {
  "id": "iodide-redox",
  "abbr": "I⁻/I₃⁻",
  "name": "Iodide/triiodide redox",
  "desc": "Soluble redox mediation and speciation",
  "title": "Iodide, iodine and triiodide electrochemistry",
  "summary": "Distinguish mediator electron balance from coupled iodine speciation.",
  "body": "The iodide/triiodide couple is a soluble redox mediator used in selected energy-conversion and analytical systems. Iodine association with iodide forms triiodide; other polyiodides and interfacial intermediates may occur depending on solvent and composition.",
  "example": "The formal triiodide reduction requires two electrons per I₃⁻ and yields three iodide ions. Equilibrium voltage depends on the quotient a(I⁻)³/a(I₃⁻), not a simple 1:1 concentration ratio.",
  "control": "Compare equilibrium potentials, calibrated spectra and current in an appropriately characterized matrix. Include species recovery and crossover; iodine handling requires approved procedures.",
  "limit": "Overlapping iodine species, solvent-dependent activity, adsorption and corrosion can alter optical or electrochemical signals. A single absorption band is not necessarily a unique species inventory.",
  "question": "Can triiodide reduction be treated as a one-electron I₃⁻ to I⁻ step?",
  "answer": "No. Its overall conversion to three iodide ions requires two electrons.",
  "tool": "nernst",
  "related": "potential uvvis sensors devices",
  "equations": [
   [
    "Formal triiodide reduction",
    "I₃⁻ + 2e⁻ ⇌ 3I⁻"
   ],
   [
    "Iodine reduction",
    "I₂ + 2e⁻ ⇌ 2I⁻"
   ],
   [
    "Association equilibrium",
    "I₂ + I⁻ ⇌ I₃⁻"
   ]
  ],
  "sections": [
   [
    "Mechanistic alternatives",
    "Electron-transfer steps and chemical iodine association can be coupled; transient iodine radical species may participate in particular photochemical and electrochemical systems. Overall stoichiometry does not identify an elementary event."
   ],
   [
    "Materials and interface",
    "Pt, carbon and alternative counter-electrode families have been studied for mediator conversion. Adsorption, solvent and corrosion influence practical performance."
   ],
   [
    "Experimental analysis",
    "Report electrolyte and activity convention, calibrated species concentrations, current normalization and transport conditions. Use the actual formal mediator quotient rather than an arbitrary 1:1 approximation."
   ],
   [
    "Stability",
    "Polyiodide absorption, diffusion, crossover, corrosion and chemical inventory loss may affect devices. Compare optical and electrochemical evidence rather than interpreting current alone."
   ]
  ],
  "tools": [
   "nernst",
   "beer-lambert",
   "reversible-wave",
   "intermediate-survival"
  ],
  "network": [
   [
    "I⁻ / iodine pool",
    "Mediator inventory"
   ],
   [
    "Electron-transfer balance",
    "I₂ / I⁻"
   ],
   [
    "Association",
    "I₃⁻"
   ],
   [
    "Side processes",
    "Polyiodides / crossover"
   ]
  ],
  "ref": 11
 }
];
for(const m of reactionModulesV03){
 topics.push(topic(m.id,9,m.title,m.summary,m.body,m.example,m.control,m.limit,m.question,m.answer,m.tool,m.related));
 reactionCatalog.push([m.id,m.abbr,m.name,m.desc]);
 reactionDetails[m.id]={equations:m.equations,steps:m.steps,sections:m.sections,tools:m.tools};
 topicRefs[m.id]=[v03ReferenceOffset+m.ref, v03ReferenceOffset];
}
protocols.push(...[
 [
  "Electrolyte preparation and conductivity",
  "electrolytes",
  "Check electrolyte identity and ionic transport reproducibly.",
  "Document water quality, reagent lot, nominal composition, temperature, conductivity calibration and approved preparation SOP.",
  "Measure a matrix blank and conductivity at controlled temperature; compare independent preparations and record pH.",
  "Investigate unexpected conductivity with contamination, temperature, ion association and dilution checks."
 ],
 [
  "Activity and concentration-cell comparison",
  "electrochemical-potential",
  "Separate an activity gradient from liquid-junction effects.",
  "Document both electrode equilibria, solution activities, reference convention and connection geometry.",
  "Compare open-circuit potential for matched and contrasting activities; reverse cell orientation and check drift.",
  "Check symmetry, junction contributions and nonideal activities; do not identify single-ion activity directly."
 ],
 [
  "Reference electrode drift verification",
  "reference-scale",
  "Quantify potential-reference stability.",
  "Use an independently calibrated reference in the same medium; record temperature and junction type.",
  "Compare reference differences before and after a measurement series with negligible sensing current.",
  "Report drift and uncertainty, not a nominal catalog offset alone."
 ],
 [
  "Hydroxide saturation and phase evidence",
  "water-stability",
  "Test whether a predicted precipitation boundary matches material state.",
  "Record measured pH, temperature, metal activity/speciation assumptions and appropriate solid reference patterns.",
  "Compare existing phase and solution measurements on both sides of the modeled boundary; document equilibration history.",
  "Distinguish precipitation, passivation, complexation and metastability; do not equate pH alone with phase identity."
 ],
 [
  "Differential capacitance mapping",
  "double-layer-charging",
  "Measure potential-dependent charge storage.",
  "Record electrode area, electrolyte, temperature, bias and selected nonreactive window.",
  "Compare small-signal capacitance and blank scan-rate dependence; repeat at several biases and frequencies.",
  "Check Faradaic contamination, dispersion and potential of zero charge; state the capacitance model."
 ],
 [
  "Competitive adsorption and site blocking",
  "adsorption",
  "Test whether a coadsorbate changes accessible site occupancy.",
  "Use characterized surface, reference activity measurement and a suitable surface-sensitive probe.",
  "Compare target-only and competitor-containing datasets with matched potential and transport; evaluate reversibility.",
  "Separate displacement from surface reconstruction, transport changes and optical intensity changes."
 ],
 [
  "Surface-confined redox scan-rate series",
  "cv-method",
  "Distinguish ideal surface redox from solution diffusion.",
  "Record area, scan rate, potential history, blank and supporting electrolyte.",
  "Compare integrated charge and peak-current scaling with v and √v over a justified rate range.",
  "Check background, resistance and reversibility; constant surface charge alone does not identify adsorbate structure."
 ],
 [
  "Temperature-dependent electrode kinetics",
  "exchange",
  "Assess apparent activation behavior.",
  "Measure temperature and reference calibration, control electrolyte, geometry and reactant availability.",
  "Compare steady kinetic-region currents at documented temperatures, keeping the driving-force convention fixed.",
  "Separate transport, equilibria and coverage changes; report fit uncertainty rather than assigning a unique barrier."
 ],
 [
  "Reaction-order and activity series",
  "rate-control",
  "Determine a local apparent order.",
  "Specify activities or concentration convention, potential scale and other fixed conditions.",
  "Compare steady target partial currents across a controlled activity series and inspect log–log residuals.",
  "Check surface state, transport and activity coefficients; do not equate order with an elementary stoichiometric coefficient."
 ],
 [
  "Microdisk steady-state check",
  "microelectrodes",
  "Validate isolated microelectrode diffusion behavior.",
  "Characterize radius, insulation, geometry and background response.",
  "Compare steady limiting current with radius and concentration; check sweep-rate independence within the model domain.",
  "Inspect leakage, recession, overlapping diffusion fields and convection."
 ],
 [
  "Constant-current transition analysis",
  "coulometry",
  "Recognize the limits of Sand-type depletion analysis.",
  "Document area, signed current, reference stability, initial solution and potential compliance.",
  "Compare measured transition time at several current magnitudes against inverse-square scaling.",
  "Check competing reactions, charging, convection and compliance before assigning depletion."
 ],
 [
  "Koutecký–Levich rotation series",
  "rotation",
  "Assess separation of kinetic and transport current.",
  "Record smooth disk geometry, rotation calibration, electrolyte properties, loading and reference.",
  "Compare steady currents at fixed corrected potential across rotation rates; repeat the initial condition.",
  "Report inverse-current fit interval and residuals; verify assumptions instead of inferring mechanism from linearity."
 ],
 [
  "Potential-step RC and diffusion separation",
  "chronoamperometry",
  "Distinguish instrumental charging and transport response.",
  "Record sampling bandwidth, potential step, measured resistance, blank and electrode area.",
  "Compare blank and reactant transients, early RC response and later t⁻½ behavior in justified intervals.",
  "Check time-zero accuracy, finite diffusion and convection; retain the raw transient."
 ],
 [
  "Finite-length impedance diagnosis",
  "warburg-method",
  "Compare transmissive and blocking diffusion limits.",
  "Use repeat small-signal spectra with documented frequency, bias, amplitude and temperature.",
  "Compare low-frequency behavior and independent transport-length information with candidate finite diffusion models.",
  "Reject nonstationary data and report model nonuniqueness; a single tail does not identify boundary conditions."
 ],
 [
  "Bode and Nyquist consistency",
  "impedance",
  "Cross-check characteristic frequencies and signs.",
  "Record raw complex impedance, frequency and sign convention; use calibrated instrument checks.",
  "Compare magnitude, phase and Nyquist representations from the same raw data.",
  "Inspect time constants, repeatability, residuals and instrument artifacts."
 ],
 [
  "CO stripping data interpretation",
  "co-oxidation",
  "Evaluate CO removal and accessible charge using existing data.",
  "Use documented surface, independently justified CO coverage, matched blank and product or optical evidence. CO work requires specialist SOPs.",
  "Review original and background traces, integrate the stated potential interval and compare subsequent surface response.",
  "Distinguish oxidative removal from desorption and changes in oxide charge; state probe-area convention."
 ],
 [
  "Formic acid product and adsorbate correlation",
  "formic-oxidation",
  "Test the relation between poisoning and target carbon conversion.",
  "Use existing synchronized current, calibrated carbon-product inventory and vibrational data with reference conditions.",
  "Compare changes in CO/formate-like bands, partial current and carbon recovery across matched measurements.",
  "A correlated band is not sufficient to identify a reactive intermediate; check alternative coverage and transport effects."
 ],
 [
  "Carbon monoxide reduction data audit",
  "co-reduction",
  "Apply feed-specific electron and carbon balances.",
  "Use existing calibrated CO feed/outlet and product measurements from approved specialist equipment.",
  "Convert molar quantities with CO-based electron stoichiometries, check carbon closure and compare H₂ partial current.",
  "Report gas/liquid recovery, crossover and uncertainty; do not reuse CO₂ feed electron counts."
 ],
 [
  "Ammonia oxidation nitrogen inventory",
  "ammonia-oxidation",
  "Distinguish disappearance from nitrogen selectivity.",
  "Use existing calibrated ammonia/ammonium, nitrite, nitrate and gas data with matrix blanks.",
  "Reconcile nitrogen atoms and electron equivalents over the same charge interval.",
  "Account for background, volatilization, crossover and unresolved nitrogen products."
 ],
 [
  "Urea conversion balance",
  "urea-oxidation",
  "Evaluate both carbon and nitrogen recovery.",
  "Use existing time-matched residual urea, carbon products, nitrogen products and charge.",
  "Compare the formal complete-conversion electron count with measured product fractions and blank current.",
  "Do not assign surface charging or urea disappearance entirely to complete conversion."
 ],
 [
  "Sulfite chemical-loss control",
  "sulfite-oxidation",
  "Distinguish chemical sulfate formation from electrochemical conversion.",
  "Document existing sulfur-species measurements, oxygen history, pH and assay calibration.",
  "Compare open-circuit and electrochemical sulfur inventories and matched blanks.",
  "Check sample oxidation during storage and matrix effects before assigning current efficiency."
 ],
 [
  "Organic mediator pH-dependent voltammetry",
  "quinone-redox",
  "Separate equilibrium stoichiometry from microscopic PCET.",
  "Record reference scale, pH, redox concentration, scan rate, temperature and matrix.",
  "Compare voltammograms and equilibrium positions across pH; inspect reversibility and independent optical response.",
  "Report conditional formal potentials and possible follow-up chemistry; pH slope is not proof of concerted transfer."
 ],
 [
  "Aprotic oxygen cell inventory review",
  "aprotic-oxygen",
  "Compare oxygen uptake, recovered product and charge.",
  "Use existing gas, product and capacity data from approved specialist cell procedures.",
  "Reconcile oxygen and electron inventories for discharge and charge with independent product identification.",
  "Check electrolyte/support degradation and unresolved gas recovery; capacity does not identify product."
 ],
 [
  "Copper deposition charge–mass closure",
  "copper-deposition",
  "Relate deposited mass to Faraday-law expectation.",
  "Document electrode area, electrolyte species, signed charge, independent mass and calibration.",
  "Compare deposition and stripping inventories, blank response and morphology for matched records.",
  "Identify incomplete recovery, corrosion, side reactions and Cu(I) contributions."
 ],
 [
  "Iodine mediator optical/electrical consistency",
  "iodide-redox",
  "Compare mediator speciation and charge.",
  "Use validated optical calibration, electrolyte composition, reference potential and matrix blanks.",
  "Compare measured species inventories and reversible charge with balanced iodide/triiodide reactions.",
  "Check polyiodide overlap, corrosion and crossover; do not infer species from one uncalibrated band."
 ],
 [
  "XPS attenuation and angular dependence",
  "xps",
  "Test whether a simple uniform overlayer model is adequate.",
  "Record emission-angle convention, photon energy, attenuation length assumptions and reference spectra.",
  "Compare substrate intensity at multiple angles and independent surface morphology.",
  "Check roughness, elastic scattering and changes in chemistry before assigning a unique thickness."
 ],
 [
  "Diffraction broadening analysis",
  "xrd",
  "Estimate coherent domain length with appropriate broadening controls.",
  "Use calibrated angle, wavelength, instrumental width and fitted line shapes.",
  "Compare multiple reflections and separate instrument and strain contributions before using a size-only estimate.",
  "Report shape factor and uncertainty; distinguish coherent domain from particle diameter."
 ],
 [
  "Vibrational isotope and tuning check",
  "infrared",
  "Assess whether isotope shift and potential tuning support a band assignment.",
  "Record reference spectra, isotope composition, optical geometry, potential scale and temperature.",
  "Compare isotope-substituted spectra and reversible potential series; inspect baseline and independent product evidence.",
  "A shift supports but does not prove a specific intermediate; check coupling and coverage effects."
 ],
 [
  "Battery energy and coulombic accounting",
  "battery",
  "Compare charge efficiency with energy efficiency.",
  "Record calibrated current, voltage, time, mass basis, cutoff and cycling history from approved tests.",
  "Integrate charge and voltage-current product separately over charge and discharge intervals.",
  "State active-material/cell mass convention and distinguish energy loss from capacity loss."
 ],
 [
  "Mixed-potential corrosion assessment",
  "passivation",
  "Distinguish net open-circuit current from partial corrosion reactions.",
  "Use existing calibrated potential/current, dissolved inventory and surface characterization under matched conditions.",
  "Compare open-circuit potential with independent dissolution information and justified partial-current models.",
  "Check passivation, localized corrosion and transport; zero net current is not zero corrosion."
 ]
]);
paths.push(...[
 [
  "Thermodynamics and potential scales",
  "Undergraduate → advanced: activities, equilibrium, references, pH and stability. Finish by explaining why a measured potential is not a standalone absolute number.",
  "electron-balance electrochemical-potential electrolytes potential reference-scale water-stability gcs-interface"
 ],
 [
  "Interfacial chemistry and surface charge",
  "Master’s: move from double-layer screening through adsorption and working-state material changes. Compare coverage and capacitance models.",
  "interface gcs-interface double-layer-charging adsorption area surface-state nanoparticles infrared"
 ],
 [
  "Kinetics and mechanistic reasoning",
  "Master’s → PhD: connect elementary kinetics, PCET, apparent orders, Tafel behavior and competing pathways.",
  "exchange pcet rate-control tafel-method adsorption electrocatalyst-metrics orr-chemistry oer her"
 ],
 [
  "Transport and hydrodynamic methods",
  "Master’s: compare planar, radial and convective transport, then assess correction and collection assumptions.",
  "diffusion migration microelectrodes chronoamperometry rotation kl-method collection orr-balance"
 ],
 [
  "Impedance and transient diagnostics",
  "Master’s → PhD: connect ideal charging and instrument limits to nonideal circuits and diffusion.",
  "cell potentiostat ohmic double-layer-charging chronoamperometry impedance cpe-method warburg-method validation"
 ],
 [
  "Carbon electrocatalysis",
  "PhD: compare carbon-feed electron balances, adsorbate poisoning and product networks.",
  "faradaic adsorption co2rr co-reduction co-oxidation formic-oxidation alcohol-oxidation infrared electrocatalyst-metrics"
 ],
 [
  "Nitrogen and sulfur electrochemistry",
  "PhD: distinguish net conversion, selectivity, contamination and chemical background.",
  "faradaic calibration no3rr nrr ammonia-oxidation urea-oxidation sulfite-oxidation validation"
 ],
 [
  "Energy storage and soluble mediators",
  "Undergraduate → PhD: trace charge and energy from electrode reactions to material and device boundaries.",
  "electron-balance potential capacity battery supercapacitors quinone-redox iodide-redox aprotic-oxygen devices"
 ],
 [
  "Surface growth and corrosion",
  "Master’s → PhD: relate charge and material inventory to deposition, nucleation, surface state and dissolution.",
  "area nanoparticles deposition nucleation copper-deposition eqcm-method xrd mixed-potential passivation validation"
 ]
]);
const topicToolsV03={"electrolytes":["ionic-strength","davies","nernst-einstein","transference"],"electrochemical-potential":["concentration-cell","junction-potential"],"water-stability":["hydroxide-boundary","buffer-ph"],"rotation":["henry","kl-rotation"],"interface":["diffuse-potential","compact-field"],"adsorption":["adsorption-kinetics","competitive-adsorption"],"double-layer-charging":["surface-capacitance"],"cv-method":["surface-cv","reversible-wave","pulse-ec"],"exchange":["marcus-molecular","arrhenius"],"rate-control":["reaction-order"],"mixed-potential":["mixed-tafel"],"electrocatalyst-metrics":["parallel-selectivity"],"peroxide":["intermediate-survival"],"diffusion":["diffusion-length","film-diffusion"],"migration":["migration-drift"],"coulometry":["sand-time"],"chronoamperometry":["step-superposition"],"warburg-method":["finite-diffusion-through","finite-diffusion-block"],"impedance":["bode-rc","rc-frequency"],"cell-geometry":["film-resistance"],"supercapacitors":["capacitor-energy"],"devices":["electrolysis-energy","voltage-efficiency"],"battery":["battery-energy","solid-diffusion-time"],"nanoparticles":["particle-area"],"xps":["xps-attenuation"],"xrd":["scherrer"],"infrared":["vibration-isotope","stark-tuning"]};
for(const id of ["potential","reference-scale","electrochemical-potential","water-stability"])topicRefs[id]=[...new Set([...(topicRefs[id]||[]),v03ReferenceOffset,6])];
Object.assign(glossary,{
 "Ionic strength":"Half the sum of ionic concentrations weighted by squared charge numbers.",
 "Activity coefficient":"Factor linking activity to a specified concentration or molality convention.",
 "Transference number":"Fraction of current attributable to a specified ionic species under defined conditions.",
 "Liquid junction potential":"Potential difference arising across a boundary between electrolyte solutions, including unequal ion transport.",
 "Sand time":"Ideal transition time for planar constant-current depletion under semi-infinite diffusion.",
 "Marcus reorganization energy":"Energy cost of nuclear rearrangement in a two-state electron-transfer model.",
 "Chemical follow-up":"Reaction after an electron-transfer step, potentially modifying the reverse response.",
 "Blocking diffusion boundary":"Far boundary with zero flux in a finite-length diffusion model.",
 "Transmissive diffusion boundary":"Far boundary maintained at a specified concentration in a finite-length diffusion model.",
 "CO stripping":"Electrochemical removal of preadsorbed carbon monoxide as a surface probe under stated conditions.",
 "CORR":"Carbon monoxide electroreduction.",
 "FAOR":"Formic acid/formate oxidation reaction.",
 "UOR":"Urea oxidation reaction.",
 "Semiquinone":"One-electron redox intermediate of a quinone system, with charge and protonation dependent on medium.",
 "Superoxide":"One-electron reduction product of oxygen, O₂⁻ (radical anion)."
});

const auditRefV05=sources.length;
sources.push(
 ["Elgrishi et al. · A Practical Beginner’s Guide to Cyclic Voltammetry (2018)","https://doi.org/10.1021/acs.jchemed.7b00361","Experimental CV conventions and interpretation; teaching review."],
 ["IUPAC Gold Book · Levich equation","https://goldbook.iupac.org/terms/view/09140","Terminology, area, angular velocity and transport-property convention."],
 ["IUPAC Gold Book · Randles–Ševčík equations","https://goldbook.iupac.org/terms/view/09143","Reversible diffusion-controlled peak current convention."],
 ["Lazanas and Prodromidis · Electrochemical Impedance Spectroscopy—A Tutorial (2023)","https://doi.org/10.1021/acsmeasuresciau.2c00070","Linear impedance assumptions, equivalent circuits, CPE and diffusion models."],
 ["IUPAC · Terminology of Electrochemical Methods of Analysis (2019)","https://doi.org/10.1515/pac-2018-0109","Definitions and terminology for electrochemical measurements."]
);
for(const [id,extra] of Object.entries({"cv-method":[0,2,4],rotation:[1,4],"kl-method":[1,4],collection:[1,4],"orr-balance":[1,4],impedance:[3,4],"cpe-method":[3],"warburg-method":[3],chronoamperometry:[0,4],potentiostat:[0,4]})){
 topicRefs[id]=[...new Set([...(topicRefs[id]||[]),...extra.map(i=>auditRefV05+i)])];
}

const auditExtraV05=sources.length;
sources.push(
 ["Tafel Slope Plot as a Tool to Analyze Electrocatalytic Reactions (2024)","https://doi.org/10.1021/acsenergylett.4c00266","Conditions for kinetically meaningful Tafel slopes and potential-dependent diagnostics."],
 ["IUPAC Gold Book · Cottrell equation","https://goldbook.iupac.org/terms/view/09069","Planar semi-infinite transport-limited potential-step current."],
 ["From Formation to Failure: The Role of Hydrogen Peroxide in Proton Exchange Membrane Technologies","https://doi.org/10.1021/acscatal.5c08411","Standard-state oxygen/peroxide potentials and peroxide reactions; distinguish surface and aqueous species."],
 ["Electrocatalysis: From Planar Surfaces to Nanostructured Interfaces","https://doi.org/10.1021/acs.chemrev.4c00133","Electrocatalysis at planar and nanoparticle interfaces and ORR context."],
 ["IUPAC Gold Book · thickness of electrical double layer","https://goldbook.iupac.org/terms/view/T06343","Ionic-strength screening convention."]
);
for(const [id,indices] of Object.entries({"tafel-method":[0],"rate-control":[0],exchange:[0],chronoamperometry:[1],diffusion:[1],"orr-chemistry":[2,3],peroxide:[2],hpor:[2],interface:[4],"gcs-interface":[4],"double-layer-charging":[4]})){
 topicRefs[id]=[...new Set([...(topicRefs[id]||[]),...indices.map(i=>auditExtraV05+i)])];
}

// v0.7.1 source assignments: topic-relevant reading, not claim-level certification.
const auditSourceV071=sources.length;
sources.push(
 ["IUPAC Gold Book · Standard hydrogen electrode","https://goldbook.iupac.org/terms/view/S05917.html","Standard hydrogen reference definition; RHE conversion additionally assumes unit hydrogen fugacity."],
 ["Sixty years of electrochemical optical spectroscopy: a retrospective","https://doi.org/10.1039/D3CS00734K","Optical spectroelectrochemistry, IR and Raman methods and interpretation."],
 ["In Situ X-Ray Techniques for Electrochemical Interfaces","https://doi.org/10.1146/annurev-anchem-091020-100631","Electrochemical XAS and X-ray diffraction measurement context."],
 ["A step-by-step guide to perform x-ray photoelectron spectroscopy","https://doi.org/10.1063/5.0086359","Photoelectron energy referencing, attenuation and analysis."],
 ["IUPAC Gold Book · Effective attenuation length","https://goldbook.iupac.org/terms/view/09322","Application- and angle-dependent attenuation length in XPS/AES."],
 ["Electrochemical Imaging of Interfaces in Energy Storage via Scanning Probe Methods: Techniques, Applications, and Prospects","https://doi.org/10.1146/annurev-anchem-091422-110703","Electrochemical scanning probe imaging and its measurement limitations."],
 ["IUPAC Gold Book · Beer–Lambert law","https://goldbook.iupac.org/terms/view/B00626","Homogeneous absorption relation and spectral bandwidth assumptions."],
 ["Understanding the charging of supercapacitors by electrochemical quartz crystal microbalance","https://doi.org/10.1039/D2IM00038E","EQCM mass response and charge-storage interpretation; rigid-film applicability must be checked."]
);
for(const [id,indices] of Object.entries({potential:[0],"reference-scale":[0],"water-stability":[0],spectroscopy:[1,2],infrared:[1],xas:[2],xrd:[2],xps:[3,4],microscopy:[5],uvvis:[1,6],"eqcm-method":[7]})){
 if(topics.some(t=>t.id===id))topicRefs[id]=[...new Set([...(topicRefs[id]||[]),...indices.map(i=>auditSourceV071+i)])];
}
function assignedTopicRefs(t){return Object.hasOwn(topicRefs,t.id)?topicRefs[t.id]:t.ch===3?[0,6]:t.id==="orr-chemistry"?[4,5,7]:["collection","orr-balance","peroxide"].includes(t.id)?[1,3]:t.id==="rotation"?[1,2]:[6];}
// Explicit model-level assignment: general textbook grounding is kept separate from more specific literature.
function modelSourceRefs(m){
 const direct={nernst:[v03ReferenceOffset],reference:[v03ReferenceOffset,auditSourceV071],"water-window":[v03ReferenceOffset,auditSourceV071],che:[7],"oer-che":[7],"her-che":[7,extraSource+2],cottrell:[auditExtraV05+1],cv:[auditRefV05,auditRefV05+2],levich:[auditRefV05+1],rrde:[1,3,auditRefV05+4],"peroxide-flux":[3,auditExtraV05+2],tafel:[auditExtraV05],screening:[0],gcs:[0],"beer-lambert":[auditSourceV071+6],"atr-depth":[auditSourceV071+1],"vibration-isotope":[auditSourceV071+1],"stark-tuning":[auditSourceV071+1],"xps-energy":[auditSourceV071+3],"xps-attenuation":[auditSourceV071+3,auditSourceV071+4],bragg:[auditSourceV071+2],scherrer:[auditSourceV071+2],eqcm:[auditSourceV071+7]};
 for(const id of ["eis","cpe","warburg","finite-diffusion-through","finite-diffusion-block","bode-rc","rc-frequency","rc-transient"])direct[id]=[auditRefV05+3];
 const inherited=topics.filter(t=>t.tool===m.id||(topicToolsV03[t.id]||[]).includes(m.id)||(reactionDetails[t.id]?.tools||[]).includes(m.id)).flatMap(t=>Object.hasOwn(topicRefs,t.id)?topicRefs[t.id]:[]);
 return [...new Set([...(direct[m.id]||[]),...inherited,6])];
}
function modelSourceMarkup(m){return '<h2>Sources and further reading</h2><p class="model-scope">Selected model and related lesson references; the general textbook is background reading. Independent scientific review pending.</p><ul>'+modelSourceRefs(m).map(i=>'<li><a href="'+esc(sources[i][1])+'">'+esc(sources[i][0])+'</a><br><span class="model-scope">'+esc(sources[i][2])+'</span></li>').join("")+'</ul>';}


// Foundational lesson architecture v1. Original instructional prose; all independent review pending.
const foundationLessons={
  "electron-balance": {
    "objectives": [
      "Balance a half-reaction and use the electron stoichiometry to convert signed charge into chemical amount.",
      "Separate total measured charge from target-product Faradaic charge.",
      "Test charge balance against an independent product measurement."
    ],
    "intuition": [
      "An ammeter counts charge passing through the external circuit, not molecules. A reaction requiring two electrons consumes twice as much charge per mole of product as a one-electron reaction. The direction of conventional current is opposite to electron motion in a metal; the Atlas uses positive current for oxidation and negative for reduction at the working electrode.",
      "Distinguish a reaction's stoichiometric electron number from a measured apparent charge-to-product ratio. The stoichiometry belongs to the balanced half-reaction; the latter also contains experimental recovery, competing reactions and background currents."
    ],
    "derivation": [
      [
        "Q = ∫ I(t) dt",
        "Integrate the signed current in A over time in s to obtain coulombs. For sampled traces use the acquisition-time order and a justified numerical quadrature, not a potential-sorted array."
      ],
      [
        "Nₑ = |Q_F|/F",
        "For a target Faradaic charge magnitude |Q_F|, the amount of transferred electrons is in mol. F = 96,485.33212 C/mol."
      ],
      [
        "N_product = ε_F |Q|/(nF); m = M N_product",
        "For a single target with n electrons per product unit, ε_F is the fraction of total charge magnitude assigned to that product. M is molar mass in g/mol. If selectivity varies with time, integrate the signed partial current for the appropriate reaction rather than multiply unrelated average efficiencies."
      ],
      [
        "FE = nF N_product/|Q|",
        "This is an apparent charge balance from recovered product. It requires a matched time interval, appropriate reaction stoichiometry and recovery/background correction; it is not automatically a kinetic branching probability."
      ]
    ],
    "domain": [
      "Use the product-mass relation only with known stoichiometry and a consistent definition of Faradaic efficiency. For mixed-sign cycles separate the reaction and interval of interest: net zero charge does not imply zero reaction turnover.",
      "The model uses a fixed current magnitude and constant efficiency; it does not predict nucleation, morphology, transport or product recovery."
    ],
    "module": {
      "id": "charge-inventory",
      "kind": "model-investigation",
      "model": "faraday",
      "question": "Compare two synthetic constant-current depositions with identical passed charge. Predict the product mass before running each state. Capture the first curve as a baseline using the existing model controls.",
      "scenarios": [
        {
          "id": "ideal",
          "label": "Quantitative conversion",
          "params": {
            "I": 10,
            "t": 100,
            "M": 63.546,
            "n": 2,
            "eff": 100
          },
          "expected": 0.32930394,
          "unit": "mg",
          "tolerance": 1e-7,
          "why": "1.000 C corresponds to 5.182 µmol of Cu atoms, giving 0.3293 mg."
        },
        {
          "id": "competing",
          "label": "80% target efficiency",
          "params": {
            "I": 10,
            "t": 100,
            "M": 63.546,
            "n": 2,
            "eff": 80
          },
          "expected": 0.26344315,
          "unit": "mg",
          "tolerance": 1e-7,
          "why": "The charge is unchanged; only 0.800 C is assigned to the target, reducing mass to 0.2634 mg."
        }
      ]
    },
    "experiment": [
      "Record signed current, actual acquisition time, electrode identity and independent product inventory; retain the raw data. Determine background using an appropriate blank and compare repeat runs.",
      "Compare charge-predicted amount with a calibrated mass or product measurement. Match time boundaries; check collection or retention losses, chemical dissolution or non-electrochemical sources before assigning the discrepancy to a reaction."
    ],
    "interpretation": [
      [
        "Same Q, smaller recovered mass",
        "Reduced target conversion or loss after formation are both possible.",
        "Check independent recovery and product composition."
      ],
      [
        "Nonzero transient in a blank",
        "Interfacial charging and background Faradaic reactions may contribute.",
        "Evaluate the blank at the same state and acquisition conditions; a blank subtraction is an assumption, not universal correction."
      ]
    ],
    "misconceptions": [
      [
        "Current alone measures product rate",
        "Only target partial Faradaic current with known stoichiometry does."
      ],
      [
        "A signed charge of zero means nothing reacted",
        "Opposing contributions can cancel; retain separate intervals and products."
      ]
    ],
    "assessment": [
      [
        "A constant cathodic current of −2.00 mA lasts 50 s. For a one-electron product at 60% efficiency, what amount is predicted?",
        "Q = −0.100 C; target charge magnitude 0.0600 C; N = 0.0600/F = 0.622 µmol. Report reaction direction separately."
      ],
      [
        "A gravimetric measurement gives less material than the charge prediction. Can you distinguish a competing reaction from chemical dissolution?",
        "Not using charge and final mass alone. A time-resolved or independent product/recovery measurement and suitable blanks are needed."
      ]
    ],
    "links": [
      [
        "faradaic",
        "lesson"
      ],
      [
        "analysis:chrono",
        "resource"
      ],
      [
        "workspace:research",
        "resource"
      ]
    ]
  },
  "cell": {
    "objectives": [
      "Trace the potential-sensing and current-carrying paths in a three-electrode cell.",
      "Distinguish WE–RE measured potential from the local WE–solution interfacial potential and total cell voltage.",
      "Identify controls for reference drift, counter contamination and compliance limits."
    ],
    "intuition": [
      "A potentiostat is a feedback instrument, not an absolute-voltage source for a single interface. It compares the working electrode (WE) to a reference electrode (RE) through a high-impedance sensing input and adjusts the auxiliary/counter electrode (CE) circuit to supply the necessary current.",
      "The measurement separates sensing from current transport. The RE potential must remain stable and draw negligible current, while the CE supports the balancing reaction. The electrolyte carries ionic current; external conductors carry electronic current. A reference tip samples solution potential at a location, not at every point of the working surface."
    ],
    "derivation": [
      [
        "E_meas = φ_WE − φ_RE (terminal voltage convention)",
        "The reported voltage compares two electronic conductors. It includes the reference's interfacial potential and any solution-potential difference between the reference sensing region and the working interface."
      ],
      [
        "I_WE + I_CE + I_RE ≈ 0",
        "With electrode currents defined into the same cell boundary and negligible RE current, the counter current balances the working current. This is charge conservation, not equality of electrode potentials or reaction mechanisms."
      ],
      [
        "E_meas = E_int + I R_u",
        "On a common reference scale, a lumped uncompensated resistance R_u between sensing region and interface contributes a signed ohmic drop. This approximation assumes a quasi-static, known resistance; distributed currents and potential gradients require a spatial description."
      ],
      [
        "V_WE–CE is not E_WE–RE",
        "The complete cell voltage also includes counter polarization and other voltage losses. A two-terminal instrument cannot separately infer both electrode potentials from one terminal difference."
      ]
    ],
    "domain": [
      "The diagram is schematic: electrode spacing, separation and potential field depend on geometry. The guided model below explores lumped sensing error only; it is not a full potentiostat feedback or cell-field simulation.",
      "The feedback loop can exceed its voltage/current range or become unstable; terminal setpoint alone does not establish that the true interface follows the commanded waveform."
    ],
    "module": {
      "id": "sense-current-path",
      "kind": "model-investigation",
      "model": "ir",
      "question": "Hold a reported WE–RE potential fixed and reverse the sign of a synthetic current. Predict the local potential displacement; use the two cases to reason about sensing and current flow, not electrode geometry.",
      "scenarios": [
        {
          "id": "cathodic",
          "label": "Cathodic current",
          "params": {
            "E": 0.3,
            "I": -5,
            "ru": 20,
            "prior": 0
          },
          "expected": 0.4,
          "unit": "V",
          "tolerance": 1e-9,
          "why": "−5 mA × 20 Ω = −0.100 V, so Eint = 0.400 V."
        },
        {
          "id": "anodic",
          "label": "Anodic current",
          "params": {
            "E": 0.3,
            "I": 5,
            "ru": 20,
            "prior": 0
          },
          "expected": 0.2,
          "unit": "V",
          "tolerance": 1e-9,
          "why": "+5 mA × 20 Ω = +0.100 V, so Eint = 0.200 V."
        }
      ]
    },
    "experiment": [
      "Before interpreting a working-electrode trace, document reference type/filling solution, sensing position, counter material and separation, electrolyte and current range. Use an appropriate approved dummy circuit to check instrument response; inspect actual versus commanded potential and compliance indications.",
      "Independently verify RE stability before and after the measurement and assess Ru. Compare blanks and repeat with a suitable counter separation when crossover is plausible. Follow approved institutional electrical and chemical procedures."
    ],
    "interpretation": [
      [
        "All redox features shift together",
        "Reference or junction change is possible; a chemical change affecting multiple features is also possible.",
        "Compare a second calibrated reference and a stable probe."
      ],
      [
        "Setpoint appears stable but current distorts",
        "Feedback bandwidth, range, resistance or a changing interface may matter.",
        "Inspect reported potential, current range/compliance and dummy-cell response."
      ]
    ],
    "misconceptions": [
      [
        "The reference supplies reaction current",
        "A good sensing input draws negligible current; CE supplies the balancing current."
      ],
      [
        "Cathode always has a negative terminal voltage",
        "Cathode means reduction, not a universal voltage sign."
      ]
    ],
    "assessment": [
      [
        "Why cannot a stable two-terminal voltage demonstrate a stable WE potential?",
        "Counter polarization and electrolyte loss can change while their sum with the working contribution is unchanged."
      ],
      [
        "A reference is placed closer to the working electrode. Is that always better?",
        "It can reduce uncompensated resistance but may alter transport, field and geometry, or introduce contamination. Verify the change experimentally."
      ]
    ],
    "links": [
      [
        "potentiostat",
        "lesson"
      ],
      [
        "reference-scale",
        "lesson"
      ],
      [
        "ohmic",
        "lesson"
      ],
      [
        "workspace:virtual-lab",
        "resource"
      ]
    ]
  },
  "electrochemical-potential": {
    "objectives": [
      "Distinguish chemical potential, electric potential and electrochemical potential.",
      "Explain the signs of the electrical contribution for ions of different charge.",
      "Connect equality of electrochemical potentials with equilibrium, while recognizing reference and phase conventions."
    ],
    "intuition": [
      "Chemical potential is the marginal Gibbs energy associated with adding a species at fixed temperature, pressure and amounts of the other components. For charged species, redistribution also entails electrical work. Concentration alone is not the driving force: the activity and local electric potential must be considered together.",
      "In a uniform phase at equilibrium there is no net transfer driven by electrochemical-potential gradients. For an ion traversing two phases, chemical availability and electrical energy can offset one another; concentrations need not match. A voltmeter compares electronic terminals through a measurement circuit, not an independently accessible absolute Galvani potential at a single interface."
    ],
    "derivation": [
      [
        "μ_i = μ_i° + RT ln a_i",
        "At fixed T and pressure, the chemical contribution is defined using a dimensionless activity a_i relative to its specified standard state. μ_i is in J/mol; R is in J/(mol K)."
      ],
      [
        "μ̃_i = μ_i + z_i F φ",
        "For species with signed charge number z_i at electric potential φ, the electrical term is in J/mol. For an electron z = −1; increasing φ lowers its electrical energy. For a cation the opposite applies."
      ],
      [
        "Δμ̃_i = RT ln(a₂/a₁) + z_i F(φ₂ − φ₁)",
        "For the same species and same chemical standard state, the difference separates chemical and electrical contributions. If phase standard states differ, include Δμ_i°."
      ],
      [
        "Δμ̃_i = 0 ⇒ Δφ = −RT ln(a₂/a₁)/(z_iF)",
        "At transfer equilibrium for a charged species with matching standards, the two terms cancel. This is a restricted equilibrium condition, not a general expression for an electrode voltage or liquid-junction potential."
      ]
    ],
    "domain": [
      "Use the same phase conventions and activity standard states, with temperature specified. The separation into chemical and electrostatic contributions depends on conventions across phases; observables are appropriately defined differences or charge-balanced reaction energies.",
      "The embedded Nernst model demonstrates the consequence of a balanced reversible reduction relative to a reference; it does not calculate an absolute single-ion chemical potential or spatial electric field."
    ],
    "module": {
      "id": "activity-energy",
      "kind": "model-investigation",
      "model": "nernst",
      "question": "Compare reciprocal reaction quotients for an ideal one-electron reduction at 298.15 K and E° = 0.400 V. Connect the sign of RT ln Q to the electrical work needed for equilibrium.",
      "scenarios": [
        {
          "id": "reactant-rich",
          "label": "Q = 0.1",
          "params": {
            "E": 0.4,
            "Q": 0.1,
            "n": 1,
            "T": 298.15
          },
          "expected": 0.45915935,
          "unit": "V",
          "tolerance": 1e-7,
          "why": "The reaction chemical term RT ln Q is negative; the reversible reduction potential is 59.16 mV above E°."
        },
        {
          "id": "product-rich",
          "label": "Q = 10",
          "params": {
            "E": 0.4,
            "Q": 10,
            "n": 1,
            "T": 298.15
          },
          "expected": 0.34084065,
          "unit": "V",
          "tolerance": 1e-7,
          "why": "RT ln Q is positive; the reduction equilibrium potential is 59.16 mV below E°."
        }
      ]
    },
    "experiment": [
      "Choose a reversible redox system with controlled temperature, composition and reference; compare equilibrated potentials at several activity ratios. For concentrations used as activity surrogates, document fixed ionic strength, speciation and formal-potential convention.",
      "Check junction composition and reference repeatability before attributing a voltage difference solely to chemical potential. A gradient can exist without current if electrical and chemical driving forces balance."
    ],
    "interpretation": [
      [
        "Changing concentration changes voltage",
        "Activity, speciation and junction contributions may all vary.",
        "Compare controlled activity ratios and reference calibration."
      ],
      [
        "Concentration differs at equilibrium",
        "Different electrostatic or standard-state contributions can balance chemical potential.",
        "Specify both phases and the species being exchanged."
      ]
    ],
    "misconceptions": [
      [
        "Electric potential and electrochemical potential have the same unit",
        "φ is J/C (V); μ̃ is J/mol. Multiplication by zF connects them."
      ],
      [
        "An ion's motion is determined solely by its charge",
        "The chemical-potential gradient and electric field both contribute; even a neutral solute can diffuse."
      ]
    ],
    "assessment": [
      [
        "At fixed activity, what is the electrochemical-potential change for a monovalent cation and anion when φ increases by 0.100 V?",
        "For z = +1: +9.6485 kJ/mol. For z = −1: −9.6485 kJ/mol. These are electrical contributions, not measured absolute energies."
      ],
      [
        "Two regions have a twofold activity difference for a +1 ion with matching standard states at 298.15 K. What φ₂−φ₁ balances a₂/a₁ = 2?",
        "−(RT/F) ln 2 = −17.81 mV; chemical and electrical contributions cancel under the stated assumptions."
      ]
    ],
    "links": [
      [
        "potential",
        "lesson"
      ],
      [
        "reference-scale",
        "lesson"
      ],
      [
        "model:concentration-cell",
        "resource"
      ]
    ]
  },
  "potential": {
    "objectives": [
      "Derive the Nernst relation from a reversible reaction's Gibbs energy.",
      "Construct a dimensionless reaction quotient from a balanced reduction and calculate signed potential shifts.",
      "Distinguish standard, formal and mixed open-circuit potentials."
    ],
    "intuition": [
      "A reversible electrode potential is a thermodynamic balance point, not a statement about how fast the reaction occurs. Increasing the activity of the oxidized form favors reduction; increasing the reduced form favors oxidation. The potential at which the two directions balance shifts logarithmically with their activity ratio.",
      "The equilibrium condition applies to a particular reaction and standard-state convention. An experimentally observed open-circuit potential can instead be a mixed potential at which several reactions have opposing partial currents."
    ],
    "derivation": [
      [
        "Δ_rG = Δ_rG° + RT ln Q",
        "For a balanced reaction, Q is the product of dimensionless activities raised to signed stoichiometric powers (products positive, reactants negative). Electrons are represented through the electrical work term rather than an arbitrary electron concentration."
      ],
      [
        "Δ_rG = −nFE_cell",
        "For the complete reversible cell reaction, maximal electrical work gives this relation with n > 0. When expressing a half-cell reduction potential relative to a fixed reference, use the corresponding standard potential and a consistent reference convention."
      ],
      [
        "E_eq = E° − (RT/nF) ln Q",
        "Subtract the standard-state relation from the equilibrium relation. For Ox + ne⁻ ⇌ Red with unit coefficients, Q = a_Red/a_Ox. A larger Q lowers the reduction potential."
      ],
      [
        "dE_eq/dlog₁₀Q = −2.303RT/(nF)",
        "At 298.15 K this equals −59.16/n mV per decade. This is an equilibrium composition dependence, not a kinetic Tafel slope."
      ]
    ],
    "domain": [
      "Specify the balanced reaction, temperature, reference and standard states. Pure solids or liquids have unit activity in their chosen pure-phase standard state; a dissolved concentration is not automatically an activity.",
      "Formal potentials E°′ are conditional on medium and concentration conventions. Neither the Nernst equation nor a formal potential predicts a current, onset, stability window or mechanism by itself."
    ],
    "module": {
      "id": "nernst-decades",
      "kind": "model-investigation",
      "model": "nernst",
      "question": "Set Q = 10 and E° = 0.400 V at 298.15 K. Compare the potential shift for one and two electrons while holding the balanced quotient definition fixed as an idealized teaching comparison.",
      "scenarios": [
        {
          "id": "one-electron",
          "label": "One-electron quotient",
          "params": {
            "E": 0.4,
            "Q": 10,
            "n": 1,
            "T": 298.15
          },
          "expected": 0.34084065,
          "unit": "V",
          "tolerance": 1e-7,
          "why": "The decrease is 59.16 mV."
        },
        {
          "id": "two-electron",
          "label": "Two-electron quotient",
          "params": {
            "E": 0.4,
            "Q": 10,
            "n": 2,
            "T": 298.15
          },
          "expected": 0.37042033,
          "unit": "V",
          "tolerance": 1e-7,
          "why": "At the same dimensionless Q change the decrease is 29.58 mV; different actual reactions can have different stoichiometric quotients."
        }
      ]
    },
    "experiment": [
      "Measure equilibrated potentials over a series of independently prepared redox ratios at controlled temperature and medium; check drift, equilibration and the reference before and after. Plot potential versus log₁₀Q, specifying how activity coefficients and complexation were treated.",
      "Examine reversibility and possible parallel reactions. If slope or intercept differs from prediction, first check the balanced quotient, activity model, junction and calibration before interpreting stoichiometry."
    ],
    "interpretation": [
      [
        "Near-linear E versus log ratio",
        "Consistent with an equilibrium relation, conditional on activities and speciation.",
        "Test more ratios and independent reference checks."
      ],
      [
        "Stable OCP deviates from Nernst prediction",
        "Mixed currents, a different activity ratio or drift may account for the difference.",
        "Test composition, gas/environment effects and individual redox responses."
      ]
    ],
    "misconceptions": [
      [
        "A −59 mV/decade slope proves one-electron kinetics",
        "The Nernst slope concerns equilibrium composition, not rate; stoichiometric activity powers also matter."
      ],
      [
        "Doubling both redox concentrations shifts E",
        "For a simple 1:1 quotient and unchanged activity-coefficient ratio, the quotient and E are unchanged."
      ]
    ],
    "assessment": [
      [
        "For a one-electron reduction, Q decreases by a factor of 100 at 298.15 K. What is ΔE?",
        "−(RT/F) ln(0.01) = +118.32 mV. State the reduction and reference convention."
      ],
      [
        "Can a stable OCP prove thermodynamic equilibrium of every reaction?",
        "No; a stationary mixed potential can maintain equal opposing partial currents with nonzero reaction rates."
      ]
    ],
    "links": [
      [
        "electrochemical-potential",
        "lesson"
      ],
      [
        "mixed-potential",
        "lesson"
      ],
      [
        "equation:nernst",
        "resource"
      ]
    ]
  },
  "reference-scale": {
    "objectives": [
      "Explain what a reference electrode establishes and why offsets depend on conditions.",
      "Derive the SHE-to-RHE pH conversion and use measured reference offsets with correct signs.",
      "Separate genuine chemistry shifts from reference drift and junction artifacts."
    ],
    "intuition": [
      "Electrode potentials are differences on a stated scale. Two reference electrodes may provide different numerical voltages for the same working-electrode state; conversion changes the coordinate system, not the physical state or measured current.",
      "The standard hydrogen electrode (SHE) fixes a thermodynamic convention. A reversible hydrogen electrode (RHE) in a particular electrolyte tracks the hydrogen equilibrium potential at its proton activity. Ag/AgCl and other practical references have medium- and temperature-dependent potentials and may introduce liquid-junction offsets."
    ],
    "derivation": [
      [
        "E_WE/SHE = E_WE/ref + E_ref/SHE",
        "Add the reference potential on the SHE scale to the measured WE–reference difference; an effective experimentally calibrated offset may incorporate the measurement junction under matching conditions."
      ],
      [
        "2H⁺ + 2e⁻ ⇌ H₂; Q = (f_H₂/f°)/a_H⁺²",
        "For unit hydrogen fugacity relative to standard fugacity, ln Q = −2 ln a_H⁺. pH = −log₁₀ a_H⁺."
      ],
      [
        "E_H₂/SHE = −(2.303 RT/F)pH",
        "Insert the quotient into the Nernst expression; at 298.15 K the slope is −59.16 mV per pH unit. Non-unit hydrogen fugacity adds a separate term −RT ln(f_H₂/f°)/(2F)."
      ],
      [
        "E_WE/RHE = E_WE/ref + E_ref/SHE + (2.303RT/F)pH",
        "Subtract the hydrogen-equilibrium potential from the SHE-referenced WE potential. The reverse conversion subtracts the same offset and pH contribution."
      ]
    ],
    "domain": [
      "Use a measured or traceable offset at the actual temperature, electrolyte and junction. Tabulated offsets apply only to their specified filling solution and conditions; junction potentials may not be included.",
      "The ideal RHE conversion assumes unit hydrogen fugacity and stated hydrogen-ion activity. In nonaqueous or strongly nonideal media, the meaning and measurement of pH and reference scales need separate treatment."
    ],
    "module": {
      "id": "reference-conversion",
      "kind": "model-investigation",
      "model": "reference",
      "question": "Take an illustrative measured reference offset of +0.210 V vs SHE and a reported 0.000 V vs that reference. Compare the coordinate conversion at pH 1 and pH 7; do not assume the same offset would actually be measured in both media.",
      "scenarios": [
        {
          "id": "ph-one",
          "label": "pH 1",
          "params": {
            "refkind": "Measured offset",
            "E": 0,
            "off": 0.21,
            "ph": 1,
            "T": 298.15,
            "dir": "Reference → RHE"
          },
          "expected": 0.26915935,
          "unit": "V",
          "tolerance": 1e-7,
          "why": "Add 0.210 V plus 0.05916 V = 0.26916 V."
        },
        {
          "id": "ph-seven",
          "label": "pH 7",
          "params": {
            "refkind": "Measured offset",
            "E": 0,
            "off": 0.21,
            "ph": 7,
            "T": 298.15,
            "dir": "Reference → RHE"
          },
          "expected": 0.62411545,
          "unit": "V",
          "tolerance": 1e-7,
          "why": "The ideal pH contribution is 0.41412 V; actual offset and junction must be checked again when medium changes."
        }
      ]
    },
    "experiment": [
      "Document reference identity, filling electrolyte, calibration against a suitable standard, junction geometry, temperature and bulk pH. Compare offsets before and after the experiment under matched conditions. Record whether the potential scale is nominal or experimentally calibrated.",
      "When comparing datasets, retain original columns and conversion metadata. Convert each dataset separately; avoid treating a constant literature offset as a substitute for in-medium reference calibration."
    ],
    "interpretation": [
      [
        "Identical current features appear shifted by a common voltage",
        "Coordinate conversion, reference drift or junction potential can explain an offset.",
        "Compare stable probe and reference calibration; look for current-dependent rather than common shifts."
      ],
      [
        "RHE-referenced onsets differ with pH",
        "RHE compensates the ideal hydrogen equilibrium dependence only; reaction kinetics, local pH and surface state can still change.",
        "Control activity and transport, and compare the actual reaction's equilibrium potential."
      ]
    ],
    "misconceptions": [
      [
        "RHE makes all reaction equilibria pH-independent",
        "Only reactions with the appropriate proton/electron stoichiometry and specified activities have cancellation under ideal conditions."
      ],
      [
        "Ag/AgCl has one universal offset",
        "Chloride activity, temperature and junction differ; record the actual reference."
      ]
    ],
    "assessment": [
      [
        "At 298.15 K and pH 3, E_WE/ref = +0.100 V and the measured offset is +0.200 V. What is ideal E vs RHE?",
        "0.100 + 0.200 + 3 × 0.05916 = 0.47748 V, assuming unit H₂ fugacity."
      ],
      [
        "Why must the measured offset be repeated if changing electrolyte?",
        "Changes in activities, junction and reference environment can change the effective offset; the numerical conversion alone does not establish a stable reference."
      ]
    ],
    "links": [
      [
        "potential",
        "lesson"
      ],
      [
        "cell",
        "lesson"
      ],
      [
        "equation:reference",
        "resource"
      ]
    ]
  },
  "interface": {
    "objectives": [
      "Explain screening, surface charge and the compact/diffuse-layer distinction.",
      "Derive the weak-field Debye screening length and distinguish it from measured differential capacitance.",
      "Identify when ideal capacitive CV scaling is insufficient to establish surface area."
    ],
    "intuition": [
      "An electrode surface charge reorganizes adjacent ions and solvent. Counterions become enriched and coions depleted, screening the field as distance increases. A compact interfacial region includes molecular-scale solvation and possible specific adsorption; the diffuse region is a statistical redistribution of ions.",
      "The double layer is not a uniform parallel-plate slab with a universal thickness. Screening length describes decay of a small perturbation in a bulk electrolyte, while measured differential capacitance describes incremental charge storage as electrode potential changes."
    ],
    "derivation": [
      [
        "I_s = ½ Σ c_i z_i²",
        "Ionic strength is concentration-weighted squared ionic charge; use c_i in mol/m³ for SI expressions. For a symmetric monovalent electrolyte at concentration c, I_s = c."
      ],
      [
        "c_i(x) ≈ c_i,b[1 − z_iFψ(x)/(RT)]",
        "At equilibrium in dilute ideal solution, Boltzmann distributions linearize for |z_iFψ| ≪ RT. ψ is solution potential relative to bulk, not the reported electrode potential."
      ],
      [
        "d²ψ/dx² = κ²ψ; κ² = 2F²I_s/(εRT)",
        "Insert the linearized charge density into Poisson's equation for a planar interface with bulk electroneutrality and constant permittivity ε."
      ],
      [
        "ψ(x) = ψ(0)e^(−x/λ_D); λ_D = κ⁻¹",
        "The solution decays into a semi-infinite bulk with ψ → 0. λ_D scales as I_s⁻¹/² and has units of length."
      ],
      [
        "C_diff = dQ/dE; I_ch = C_diff (dE/dt)",
        "For a quasi-equilibrated, purely charging interface of fixed area, total differential capacitance is in F. A linear ramp gives I_ch = C_diff v; areal capacitance uses current density. A series compact/diffuse model is an additional idealization."
      ]
    ],
    "domain": [
      "Linear screening assumes dilute mean-field ions, weak diffuse potentials, fixed permittivity and planar geometry; the model here uses water at 298.15 K. High concentration, strong fields, ion correlations, confinement and specific adsorption break these assumptions.",
      "Differential capacitance is not inherently a measure of active area. It depends on surface state, electrolyte, potential, frequency/time scale and accessible geometry."
    ],
    "module": {
      "id": "screening-comparison",
      "kind": "model-investigation",
      "model": "screening",
      "question": "Predict how a tenfold increase in ionic strength changes the characteristic screening length. Compare the calculated normalized potential profiles at 1 and 10 mM.",
      "scenarios": [
        {
          "id": "dilute",
          "label": "1 mM",
          "params": {
            "c": 1
          },
          "expected": 9.6137008,
          "unit": "nm",
          "tolerance": 0.00001,
          "why": "At 298.15 K and εr = 78.4, λD ≈ 9.61 nm."
        },
        {
          "id": "higher-ionic-strength",
          "label": "10 mM",
          "params": {
            "c": 10
          },
          "expected": 3.04011913,
          "unit": "nm",
          "tolerance": 0.00001,
          "why": "The screening length is smaller by √10; the normalized potential decays more rapidly. This is not a measured physical film thickness."
        }
      ]
    },
    "experiment": [
      "Use a scientifically justified potential region and several scan rates, keeping surface history, electrolyte and area controlled. Compare signed charging response on forward and reverse ramps and verify that no unresolved Faradaic features or drift dominate.",
      "Compare a suitable small-signal impedance response and independent surface characterization. Report total versus areal capacitance, normalization, potential and assumed equivalent circuit; do not convert to ECSA without a justified calibration."
    ],
    "interpretation": [
      [
        "Charging magnitude increases with scan rate",
        "Consistent with differential capacitance, but fast surface redox may also scale with v.",
        "Compare reversal, frequency response, potential dependence and independent state information."
      ],
      [
        "Higher ionic strength shortens ideal screening",
        "A real compact layer, adsorption or dielectric changes can alter measured capacitance.",
        "Do not infer quantitative capacitance from λD alone."
      ]
    ],
    "misconceptions": [
      [
        "Debye length is the physical thickness of the entire double layer",
        "It is an idealized decay length for diffuse electrostatic screening."
      ],
      [
        "Larger Cdl proves more active sites",
        "Capacitance per area can change with state and electrolyte; independent evidence is required."
      ]
    ],
    "assessment": [
      [
        "If ionic strength increases by a factor of four in the weak-field model, what happens to λD?",
        "It is halved, provided temperature and permittivity are fixed."
      ],
      [
        "An ideal electrode has total capacitance 20 µF and v = 0.100 V/s. What is forward charging current?",
        "I = Cv = 2.00 µA; reversing the ramp reverses the sign in the ideal model."
      ]
    ],
    "links": [
      [
        "double-layer-charging",
        "lesson"
      ],
      [
        "model:gcs",
        "resource"
      ],
      [
        "model:capacitive-cv",
        "resource"
      ],
      [
        "method:eqcm",
        "resource"
      ]
    ]
  },
  "ohmic": {
    "objectives": [
      "Use signed total current and a clearly defined residual resistance to correct potential.",
      "Relate current density to area-specific resistance without mixing units.",
      "Identify measurement distortion, overcorrection and uncertainty that cannot be repaired by pointwise correction."
    ],
    "intuition": [
      "A working electrode at appreciable current drives an electric field through the electrolyte. The reference samples solution potential away from the reaction plane; the potentiostat's reported WE–RE voltage therefore includes a voltage loss or gain relative to the local interface. The sign follows the signed current, not the absolute current magnitude.",
      "Resistance correction is a coordinate estimate. It does not undo the actual potential history, surface evolution, feedback oscillation or diffusion that occurred when the experiment was recorded. Preserve the uncorrected potential and the compensation metadata."
    ],
    "derivation": [
      [
        "ΔE_Ω = I R_u",
        "For a lumped linear uncompensated resistance, use I in A and Ru in Ω to obtain V; positive oxidation convention."
      ],
      [
        "E_int = E_raw − IR_u",
        "Subtract the signed drop on the same reference scale. A negative cathodic current produces a positive correction."
      ],
      [
        "E_int ≈ E_reported − I R_u(1−f_prior)",
        "If fraction f_prior of this same IRu term was already removed from the exported potential, subtract only the residual. This assumes the recorded correction convention and Ru are known."
      ],
      [
        "I = jA; IR_u = j(R_u A)",
        "For j in A/cm², area-specific resistance R_uA is in Ω cm². Use the same normalization area; mA must be converted to A."
      ],
      [
        "σ_E² ≈ σ_Erep² + (R_res σ_I)² + (I σ_Rres)²",
        "First-order uncertainty for independent E, I and residual resistance, at fixed state. If values are correlated or prior compensation uncertain, include covariance and the uncertainty of that compensation. This expression does not describe dynamic feedback errors."
      ]
    ],
    "domain": [
      "A scalar Ru estimate is appropriate only for a well-defined lumped response; geometry, bubbles, changing conductivity and distributed current can produce time- or position-dependent losses.",
      "High-frequency intercepts may include other elements or artifacts, and current interrupt depends on timing and instrument response. Do not prescribe a universal feedback percentage; stability and calibration matter."
    ],
    "module": {
      "id": "residual-ir",
      "kind": "model-investigation",
      "model": "ir",
      "question": "At reported E = +0.800 V, current −10 mA and Ru = 10 Ω, compare no prior correction with 50% already removed. Predict the corrected potential and explain why it differs even though the displayed E and I are held fixed in this teaching comparison.",
      "scenarios": [
        {
          "id": "uncompensated",
          "label": "No previous correction",
          "params": {
            "E": 0.8,
            "I": -10,
            "ru": 10,
            "prior": 0
          },
          "expected": 0.9,
          "unit": "V",
          "tolerance": 1e-9,
          "why": "Signed IRu = −0.100 V; Eint = 0.900 V."
        },
        {
          "id": "partial",
          "label": "50% already corrected",
          "params": {
            "E": 0.8,
            "I": -10,
            "ru": 10,
            "prior": 50
          },
          "expected": 0.85,
          "unit": "V",
          "tolerance": 1e-9,
          "why": "The residual correction is +0.050 V. Do not remove the same loss twice."
        }
      ]
    },
    "experiment": [
      "Measure Ru independently with a suitable high-frequency intercept or current-interrupt method and check validity at the relevant DC state. Record reference geometry, electrolyte, bandwidth, actual current and prior compensation/export settings; examine repeated checks for drift.",
      "Retain original values and create a derived corrected potential column with signed current, Ru estimate, uncertainty and provenance. Compare raw and corrected curves over the same time order. Test whether surface state, mass transport or charging differ between acquisition histories."
    ],
    "interpretation": [
      [
        "Voltage shift proportional to signed current",
        "Consistent with a resistive contribution but not uniquely conclusive.",
        "Measure Ru independently and compare both current directions."
      ],
      [
        "Corrected CV peaks move closer",
        "The coordinate correction may remove part of apparent separation; it does not reconstruct the acquisition waveform.",
        "Repeat with a better characterized sensing geometry and stable instrument settings."
      ]
    ],
    "misconceptions": [
      [
        "Use |I| for both branches",
        "The sign is essential; using magnitude for cathodic current moves the potential in the wrong direction."
      ],
      [
        "100% or greater feedback compensation is automatically best",
        "Feedback may become unstable; a mathematical residual correction is not a recommended instrument setting."
      ]
    ],
    "assessment": [
      [
        "At j = −20 mA/cm² on 0.20 cm², Ru = 25 Ω, with no prior correction and reported E = 0.300 V, calculate Eint.",
        "I = −4 mA = −0.004 A; IRu = −0.100 V; Eint = 0.400 V."
      ],
      [
        "Why is a corrected Tafel slope not automatically intrinsic?",
        "Transport, background, changing surface coverage and uncertain resistance still alter the observed current; fit a justified kinetic window and test alternatives."
      ]
    ],
    "links": [
      [
        "model:ir-tafel",
        "resource"
      ],
      [
        "analysis:tafel",
        "resource"
      ],
      [
        "workspace:research",
        "resource"
      ],
      [
        "impedance",
        "lesson"
      ]
    ]
  },
  "exchange": {
    "objectives": [
      "Explain dynamic equilibrium in terms of anodic and cathodic partial currents.",
      "Derive the one-electron Butler–Volmer form from a linear activation-barrier response.",
      "Recognize near-equilibrium and Tafel limits and the conditions required for kinetic inference."
    ],
    "intuition": [
      "A reversible electron transfer proceeds in both directions even at equilibrium. The net current vanishes because the partial currents cancel, not because electron transfer ceases. An overpotential changes the relative activation barriers and therefore biases the balance.",
      "Exchange current density j₀ is defined for a specified reaction, surface state, temperature and interfacial composition. It measures the magnitude of the opposing equilibrium partial currents in an elementary model, not an universal activity descriptor independent of normalization."
    ],
    "derivation": [
      [
        "η = E_int − E_eq",
        "Define overpotential for the specified reaction, on one reference scale, using interfacial rather than uncompensated terminal potential. This model holds surface activities fixed."
      ],
      [
        "ΔG‡_a(η) = ΔG‡_a(0) − αFη; ΔG‡_c(η) = ΔG‡_c(0) + (1−α)Fη",
        "Assume one elementary electron transfer and linear variation of activation barriers. Here α is the anodic symmetry coefficient in the Atlas convention; the complementary cathodic coefficient is 1−α."
      ],
      [
        "j_a = j₀ exp(αFη/RT); j_c = −j₀ exp[−(1−α)Fη/RT]",
        "An activated rate proportional to exp(−ΔG‡/RT), with equal equilibrium magnitudes and fixed surface activities, gives the two signed partial currents."
      ],
      [
        "j = j₀{exp(αFη/RT) − exp[−(1−α)Fη/RT]}",
        "Sum the partial currents. For |Fη/RT| ≪ 1, Taylor expansion gives j ≈ j₀Fη/RT; the near-equilibrium areal differential resistance is RT/(Fj₀) for j₀ in A per unit area."
      ],
      [
        "η ≈ (2.303RT/αF) log₁₀(j/j₀)",
        "When the anodic exponential overwhelmingly dominates, the anodic Tafel approximation follows. The cathodic branch has a negative signed slope with 1−α. This is a restricted limit, not a universal mechanism assignment."
      ]
    ],
    "domain": [
      "The model assumes an elementary one-electron transfer, constant surface composition, fixed j₀ and α, no concentration polarization, no residual ohmic loss, and one reaction. Multistep kinetics need not have complementary apparent transfer coefficients.",
      "IUPAC defines transfer coefficients through corrected partial-current slopes without inserting the overall reaction electron number by default. Do not infer elementary stoichiometry or reaction mechanism merely from a fitted slope."
    ],
    "module": {
      "id": "partial-current-balance",
      "kind": "model-investigation",
      "model": "kinetics",
      "question": "At 298.15 K, α = 0.5 and j₀ = 0.010 mA/cm², predict the signed net current at opposite overpotentials. Inspect the partial-current representations and net response near equilibrium.",
      "scenarios": [
        {
          "id": "positive-eta",
          "label": "η = +50 mV",
          "params": {
            "eta": 0.05,
            "j0": 0.01,
            "a": 0.5,
            "T": 298.15,
            "view": "Net current"
          },
          "expected": 0.0226805456,
          "unit": "mA/cm²",
          "tolerance": 1e-8,
          "why": "Net oxidation dominates. The opposing cathodic current remains finite."
        },
        {
          "id": "negative-eta",
          "label": "η = −50 mV",
          "params": {
            "eta": -0.05,
            "j0": 0.01,
            "a": 0.5,
            "T": 298.15,
            "view": "Net current"
          },
          "expected": -0.0226805456,
          "unit": "mA/cm²",
          "tolerance": 1e-8,
          "why": "With complementary equal coefficients the magnitude is the same and the sign reverses; this symmetry does not hold for arbitrary α."
        }
      ]
    },
    "experiment": [
      "Determine the equilibrium potential, surface condition, normalization and electrolyte. Measure controlled polarization or a small perturbation at a sufficiently stable state; check Ru, transport and background. Fit signed data, compare both branches where appropriate and inspect residuals.",
      "Vary reactant activity or transport under comparable conditions, and test reproducibility. The same apparent slope may arise from different rate laws and surface coverage changes; use additional mechanistic evidence."
    ],
    "interpretation": [
      [
        "Net current is zero at equilibrium",
        "The elementary model permits finite exchange current.",
        "A small perturbation can reveal differential response, but only if other processes are controlled."
      ],
      [
        "A linear region appears in log |j|",
        "It may be an activation-controlled limiting branch, or a narrow apparent linear interval.",
        "Check local slopes, corrected kinetic current, transport and surface stability."
      ]
    ],
    "misconceptions": [
      [
        "j₀ is the net current at equilibrium",
        "Net current is zero; j₀ is the magnitude of opposing partial currents."
      ],
      [
        "A fitted α identifies the rate-determining step",
        "Different mechanisms and nonkinetic distortions can yield similar apparent coefficients."
      ]
    ],
    "assessment": [
      [
        "For a one-electron elementary model at 298.15 K with j₀ = 1.00 mA/cm², estimate the small-signal areal resistance.",
        "RT/(Fj₀) = 0.02569 V/(0.001 A/cm²) ≈ 25.69 Ω cm². This is differential resistance at equilibrium."
      ],
      [
        "Why is log |j| undefined at η = 0?",
        "The signed net current is zero. Taking the logarithm of its magnitude cannot recover the exchange current directly."
      ]
    ],
    "links": [
      [
        "tafel-method",
        "lesson"
      ],
      [
        "equation:kinetics",
        "resource"
      ],
      [
        "model:ir-tafel",
        "resource"
      ],
      [
        "analysis:tafel",
        "resource"
      ]
    ]
  },
  "diffusion": {
    "objectives": [
      "Derive the planar potential-step concentration profile from diffusion and boundary conditions.",
      "Connect the surface concentration gradient to the Cottrell current and its finite integrated charge.",
      "Distinguish valid diffusion intervals from charging, finite geometry, migration and convection."
    ],
    "intuition": [
      "Immediately after a sufficiently strong potential step, reactant is consumed at the surface faster than it is replenished. A concentration gradient develops; as the depleted region spreads, the gradient weakens and current decays. The diffusion region has a continuous profile, not a sharp moving boundary.",
      "The characteristic scale √(Dt) is a length; a particular numerical definition of diffusion-layer thickness requires a convention. A planar perfectly absorbing boundary is an ideal limiting case, not a general current law for every transient."
    ],
    "derivation": [
      [
        "∂C/∂t = D∂²C/∂x²",
        "Use Fick's second law for one-dimensional planar diffusion, constant D, x measured into solution. Initial C(x,0) = C_b, C(0,t) = 0 and C(∞,t) = C_b for t > 0."
      ],
      [
        "ξ = x/(2√Dt); C/C_b = f(ξ)",
        "The similarity transformation removes explicit time dependence; substitution gives f″ + 2ξ f′ = 0, with f(0)=0 and f(∞)=1."
      ],
      [
        "C(x,t)/C_b = erf[x/(2√Dt)]",
        "Integrate the similarity equation with its boundary conditions. Differentiating at the surface gives ∂C/∂x|₀ = C_b/√(πDt)."
      ],
      [
        "|J(0,t)| = D ∂C/∂x|₀ = C_b√(D/πt)",
        "Fick's flux points toward the depleted electrode (negative x). Its magnitude is mol/(cm² s) if C_b is mol/cm³, x in cm and D in cm²/s."
      ],
      [
        "|I| = nFAC_b√(D/πt); |Q(0,t)| = 2nFAC_b√(Dt/π)",
        "For a single transport-limited Faradaic reaction with n electrons, multiply flux magnitude by nFA. A reduction has negative signed current. The ideal t⁻¹/² singularity integrates to finite charge; real electronics and kinetics regularize early behavior."
      ]
    ],
    "domain": [
      "The Cottrell result requires planar semi-infinite diffusion, initially uniform solution, excess supporting electrolyte (negligible migration of the dilute reactant), no convection, fixed active area and absorbing boundary after the step.",
      "At early time, RC charging, finite kinetic rate and bandwidth may matter; at late time, finite cell depth, edge diffusion or natural convection may matter. A t⁻¹/² interval does not uniquely prove an elementary mechanism."
    ],
    "module": {
      "id": "cottrell-scaling",
      "kind": "model-investigation",
      "model": "cottrell",
      "question": "Hold area 0.196 cm², concentration 1.2 mM, D = 1.9 × 10⁻⁵ cm²/s and n = 1 constant. Compare 1 and 4 s; predict the ratio and check the existing model's current magnitude. Use the related concentration-profile model to inspect the corresponding spatial distribution.",
      "scenarios": [
        {
          "id": "early",
          "label": "1 s",
          "params": {
            "t": 1,
            "A": 0.196,
            "C": 1.2,
            "D": 0.000019,
            "n": 1
          },
          "expected": 0.0558085164,
          "unit": "mA",
          "tolerance": 1e-8,
          "why": "The calculated magnitude is 55.81 µA; the reduced species flux points toward the electrode."
        },
        {
          "id": "later",
          "label": "4 s",
          "params": {
            "t": 4,
            "A": 0.196,
            "C": 1.2,
            "D": 0.000019,
            "n": 1
          },
          "expected": 0.0279042582,
          "unit": "mA",
          "tolerance": 1e-8,
          "why": "The diffusion length scale doubles and the current magnitude halves; |I|√t is constant in the ideal limit."
        }
      ]
    },
    "experiment": [
      "Record a time-resolved blank and suitable reaction step with a defined initial state, known geometry and controlled temperature. Preserve the earliest data even if excluded from a fit. Check that the selected step is consistent with the assumed absorbing boundary and no dominant side reactions.",
      "Plot signed current or explicitly stated magnitude versus t⁻¹/² and |I|√t versus t. Compare multiple fit intervals, blanks and repeat preparations. Assess late-time convection or finite geometry rather than automatically fitting the whole record."
    ],
    "interpretation": [
      [
        "|I|√t is constant over a window",
        "Consistent with a planar diffusion-limited transient under stated conditions.",
        "Check slope versus concentration and area; test early and late interval sensitivity."
      ],
      [
        "Current decays more slowly at late times",
        "Edge/radial transport, convection or changing surface state may contribute.",
        "Compare geometry, stirring conditions and independent blank."
      ]
    ],
    "misconceptions": [
      [
        "√Dt is a sharp boundary of zero concentration",
        "It is a characteristic scale; the error-function profile varies continuously."
      ],
      [
        "The singularity means infinite transferred charge",
        "The current divergence is integrable; integrated ideal charge grows as √t."
      ]
    ],
    "assessment": [
      [
        "If the same planar step has magnitude 80 µA at 1 s, predict current magnitude at 16 s.",
        "80/√16 = 20 µA, assuming the same diffusion regime."
      ],
      [
        "A log current–log time slope is −0.5 for a short window. Can this establish the electron number without other information?",
        "No. The amplitude contains n, A, C_b and √D, and additional processes may mimic the scaling. Independent quantities and controls are required."
      ]
    ],
    "links": [
      [
        "chronoamperometry",
        "lesson"
      ],
      [
        "model:diffusion-profile",
        "resource"
      ],
      [
        "experiment:chrono",
        "resource"
      ],
      [
        "analysis:chrono",
        "resource"
      ]
    ]
  },
  "cv-method": {
    "objectives": [
      "Connect a triangular potential waveform, surface equilibrium and diffusion history to reversible CV peaks.",
      "Explain the Randles–Ševčík scaling and distinguish it from ideal surface-confined or capacitive scaling.",
      "Use a scan-rate series and independent controls to interpret peak separation without overassigning mechanism."
    ],
    "intuition": [
      "During a forward sweep the potential increasingly favors one direction of a reversible redox couple, changing the surface concentration ratio. The diffusion field evolves as species are consumed and formed. Current initially grows with driving force but later decreases as transport supply weakens, forming a peak. On the reverse sweep, previously generated species remain near the interface and can react back.",
      "A cyclic voltammogram is history dependent: potential is the programmed coordinate, time controls transport and charging, and the same potential on forward and return sweeps does not imply the same concentration distribution."
    ],
    "derivation": [
      [
        "E(t) = E_start − vt on the cathodic ramp; dE/dt = ±v",
        "Scan rate v is a positive magnitude in V/s; the sign of dE/dt switches at the vertex. Time and acquisition order are essential."
      ],
      [
        "C_Red(0,t)/C_Ox(0,t) = exp[nF(E°′−E(t))/(RT)]",
        "For an ideal reversible couple with concentration-based formal potential in a fixed medium, the Nernst surface ratio is established rapidly compared with the experiment. Initially and at the far boundary specify composition; equal diffusivities simplify the conserved total concentration."
      ],
      [
        "t_v = RT/(nFv); ℓ_v = √(Dt_v)",
        "Nondimensionalize the diffusion equation with the time needed to sweep one thermal potential scale. A flux scale is D C_b/ℓ_v = C_b√(DnFv/RT)."
      ],
      [
        "|i_p| = 0.4463 nFAC_b√(nFDv/RT)",
        "The reversible planar diffusion solution gives the numerical peak coefficient 0.4463; dimensional scaling alone does not derive that coefficient. The existing simulator evaluates the reversible surface-boundary history numerically and separately reports the analytical peak metric."
      ],
      [
        "ΔE_p ≈ 2.218 RT/(nF)",
        "For the limiting reversible analytical case the peak separation is about 57.0/n mV at 298.15 K. The exact numerical result depends on excursion, initial state and discretization. In contrast an ideal fixed surface-confined redox inventory and constant charging capacitance have peak or current magnitude proportional to v under their own assumptions."
      ]
    ],
    "domain": [
      "The embedded CV model assumes reversible surface equilibrium, equal diffusivities, planar semi-infinite transport and a finite triangular sweep. It excludes finite electron-transfer kinetics, charging, uncompensated resistance, migration, adsorption and following chemistry.",
      "Do not force a universal peak-separation criterion onto multistep reactions, coupled chemistry, surface-confined redox, microelectrodes or porous films; report the tested model and potential window."
    ],
    "module": {
      "id": "scan-rate-scaling",
      "kind": "model-investigation",
      "model": "cv",
      "question": "Compare reversible solution CVs at 25 and 100 mV/s with fixed area, concentration, diffusivity, electron number and temperature. Predict the analytical peak magnitude ratio. Capture the first simulated trace as a baseline, then change the scan rate; use the model's waveform/peak-scaling representations to inspect the distinction.",
      "scenarios": [
        {
          "id": "slow",
          "label": "25 mV/s",
          "params": {
            "v": 0.025,
            "A": 0.196,
            "C": 1.2,
            "D": 0.000019,
            "n": 1,
            "T": 298.15,
            "view": "Cyclic voltammogram"
          },
          "expected": 0.043548024,
          "unit": "mA",
          "tolerance": 1e-8,
          "why": "The analytical peak magnitude is 43.55 µA. The numerical trace is a finite-sweep approximation."
        },
        {
          "id": "fast",
          "label": "100 mV/s",
          "params": {
            "v": 0.1,
            "A": 0.196,
            "C": 1.2,
            "D": 0.000019,
            "n": 1,
            "T": 298.15,
            "view": "Cyclic voltammogram"
          },
          "expected": 0.0870960481,
          "unit": "mA",
          "tolerance": 1e-8,
          "why": "A fourfold rate increase doubles the reversible diffusion peak metric, not quadruples it."
        }
      ]
    },
    "experiment": [
      "Record a blank and scan-rate series for a suitable redox probe, keeping switching potentials, temperature, reference, initial state, electrolyte and area controlled. Record actual acquisition rate and potential/current channels. Repeat the initial scan rate at the end to detect drift.",
      "Extract forward and reverse peaks using documented baseline and windows; compare |ip| versus √v and v, peak separation, peak ratios and signed charge. Measure Ru independently, inspect residuals and compare appropriate reversible, finite-kinetic or coupled-reaction models. A fit alone is not mechanism proof."
    ],
    "interpretation": [
      [
        "Peak magnitude scales with √v",
        "Supports diffusion-controlled scaling in the chosen range; it is not unique mechanistic evidence.",
        "Check area/concentration scaling, peak shape and independent transport assumptions."
      ],
      [
        "Peak separation grows at higher v",
        "Finite kinetics and signed iR loss are both candidates; surface changes or instrument bandwidth may also contribute.",
        "Measure Ru, examine a suitable reversible probe, compare raw/corrected traces and rate repeatability."
      ],
      [
        "Reverse peak diminishes",
        "Product loss by following chemistry, switching history, kinetics or background may cause this.",
        "Vary switching interval and scan rate; use independent product evidence."
      ]
    ],
    "misconceptions": [
      [
        "A single CV peak identifies a reaction pathway",
        "Current can include several reactions and charging; independent chemical evidence is necessary."
      ],
      [
        "Any slope near 0.5 in log ip versus log v proves reversible diffusion",
        "It supports one scaling law only. Finite kinetics, geometry and mixed contributions must still be examined."
      ]
    ],
    "assessment": [
      [
        "An ideal reversible solution peak at 10 mV/s is 15 µA. Predict the magnitude at 90 mV/s.",
        "15√(90/10) = 45 µA. An ideal surface-confined contribution would instead grow ninefold for fixed inventory."
      ],
      [
        "Can larger ΔEp by itself identify k⁰?",
        "No. iR, waveform/initial state, follow-up chemistry, adsorption and model assumptions matter. Independent controls and a valid kinetic model are needed."
      ]
    ],
    "links": [
      [
        "experiment:cv",
        "resource"
      ],
      [
        "experiment:cv-kinetic",
        "resource"
      ],
      [
        "analysis:cv",
        "resource"
      ],
      [
        "model:surface-cv",
        "resource"
      ]
    ]
  }
};
const foundationReferenceAssignments=[
  [
    "IUPAC Gold Book · Faradaic current density",
    "https://goldbook.iupac.org/terms/view/F02322",
    "Charge-number and reaction-rate relation.",
    [
      "electron-balance"
    ]
  ],
  [
    "IUPAC Gold Book · Three-electrode cell",
    "https://goldbook.iupac.org/terms/view/09081",
    "Three-electrode configuration and potential control.",
    [
      "cell"
    ]
  ],
  [
    "IUPAC Gold Book · Potentiostat",
    "https://goldbook.iupac.org/terms/view/09079",
    "Controlled and measured electrical quantities.",
    [
      "cell"
    ]
  ],
  [
    "IUPAC Gold Book · Electrochemical potential",
    "https://goldbook.iupac.org/terms/view/E01945",
    "Definition of electrochemical potential.",
    [
      "electrochemical-potential"
    ]
  ],
  [
    "IUPAC Gold Book · Nernst equation",
    "https://goldbook.iupac.org/terms/view/09068",
    "Balanced reduction and dimensionless activity quotient.",
    [
      "electrochemical-potential",
      "potential",
      "reference-scale"
    ]
  ],
  [
    "IUPAC Gold Book · Equilibrium electrode potential",
    "https://goldbook.iupac.org/terms/view/09064",
    "Equilibrium conditions and reversible electrode potential.",
    [
      "potential",
      "exchange"
    ]
  ],
  [
    "IUPAC Gold Book · Formal electrode potential",
    "https://goldbook.iupac.org/terms/view/09065",
    "Concentration-based conditional formal potential.",
    [
      "potential",
      "cv-method"
    ]
  ],
  [
    "IUPAC Gold Book · Reference electrode",
    "https://goldbook.iupac.org/terms/view/R05229",
    "Stable potential-sensing reference.",
    [
      "reference-scale",
      "cell"
    ]
  ],
  [
    "IUPAC Gold Book · Thickness of electrical double layer",
    "https://goldbook.iupac.org/terms/view/T06343",
    "Diffuse screening length and ionic-strength expression.",
    [
      "interface"
    ]
  ],
  [
    "IUPAC Gold Book · Exchange current",
    "https://goldbook.iupac.org/terms/view/E02238",
    "Equilibrium exchange-current convention.",
    [
      "exchange"
    ]
  ],
  [
    "IUPAC · Definition of the transfer coefficient in electrochemistry (2014)",
    "https://doi.org/10.1515/pac-2014-5025",
    "Corrected partial-current slopes and limits of inserting an overall electron number.",
    [
      "exchange"
    ]
  ],
  [
    "IUPAC Gold Book · Cottrell equation",
    "https://goldbook.iupac.org/terms/view/09069",
    "Transport-limited planar step and physical assumptions.",
    [
      "diffusion"
    ]
  ],
  [
    "Elgrishi et al. · A Practical Beginner’s Guide to Cyclic Voltammetry (2018)",
    "https://doi.org/10.1021/acs.jchemed.7b00361",
    "Experimental CV conventions and interpretation, including reference and iR controls.",
    [
      "cv-method",
      "ohmic",
      "cell"
    ]
  ],
  [
    "IUPAC · Terminology of Electrochemical Methods of Analysis (2019)",
    "https://doi.org/10.1515/pac-2018-0109",
    "Definitions of cell, current, potential and measurement methods.",
    [
      "electron-balance",
      "cell",
      "reference-scale",
      "ohmic",
      "cv-method"
    ]
  ]
];
// Append only; retain prior source indices and assignments, including fallback references.
for(const [title,href,note,ids] of foundationReferenceAssignments){
 let index=sources.findIndex(s=>s[1]===href);
 if(index<0){index=sources.length;sources.push([title,href,note]);}
 for(const id of ids){const t=topics.find(x=>x.id===id);if(!t)throw Error('Missing foundation lesson '+id);topicRefs[id]=[...new Set([...assignedTopicRefs(t),index])];}
}


// Staged synthetic experimental-reasoning modules. Separate observations, controls and interpretations.
const experimentalCases={
  "cv-method": {
    "id": "cv-separation-controls",
    "kind": "experimental-case",
    "lesson": "cv-method",
    "title": "CV peak separation: kinetics or resistance?",
    "objective": "Distinguish a reconstructed ohmic potential displacement from a finite-rate interpretation of cyclic voltammetry.",
    "context": "A synthetic soluble redox couple is scanned cathodically and then returned at 100 mV/s. Both peak extrema are present, but their separation is larger than the limiting reversible expectation. The recorded potential is relative to the formal potential on one fixed reference scale. No instrument or material-specific identity is assumed.",
    "observation": "Inspect the reported potential and signed current, preserving acquisition order. Compare the sampled peak separation with 2.218 RT/(nF) for the stated one-electron, equal-diffusivity reversible limit. Is the difference enough to determine a rate constant?",
    "known": "298.15 K; n = 1; geometric area 0.196 cm²; bulk concentration 1.2 mM; D = 1.9 × 10⁻⁵ cm²/s; scan rate 0.100 V/s. The trace is noiseless to isolate the ambiguity.",
    "hypotheses": [
      "Finite electron-transfer kinetics can widen separation.",
      "Uncompensated resistance can move the cathodic and anodic potential coordinates apart.",
      "Other possibilities in real experiments include charging, coupled chemistry, unstable reference, surface evolution and bandwidth."
    ],
    "decision": {
      "question": "What is the most discriminating next measurement?",
      "options": [
        [
          "Fit k⁰ immediately from the reported peak separation.",
          "The trace does not establish that the kinetic model is applicable. Ohmic loss can produce similar separation."
        ],
        [
          "Measure Ru independently, inspect signed current and repeat at another scan rate.",
          "This adds a control on the current-dependent potential shift, and a rate-dependent cross-check. It still does not by itself prove a reversible mechanism."
        ],
        [
          "Shift both peaks by the same constant voltage.",
          "A uniform reference offset does not change separation and does not remove a signed current-dependent voltage loss."
        ]
      ],
      "correct": 1
    },
    "control": "Reveal a synthetic independent resistance calibration and a repeat at 25 mV/s. Estimate Eint = Ereported − IRu using signed total current, mA converted to A; do not reorder the trace. Compare both raw and derived peak metrics.",
    "assessment": {
      "question": "If the derived separation approaches the ideal reversible limit, which conclusion is defensible?",
      "options": [
        [
          "The original potentiostat waveform has been reconstructed exactly.",
          "A pointwise coordinate correction cannot undo acquisition history, charging or a real feedback error."
        ],
        [
          "A universal rate constant is now known.",
          "No finite-rate fit or independent identification of a kinetic parameter has been performed."
        ],
        [
          "The synthetic example is consistent with the calibrated ohmic displacement; real finite-rate and acquisition effects still need controls.",
          "This is a conditional, evidence-limited inference, not proof of a reaction mechanism."
        ]
      ],
      "correct": 2
    },
    "limitations": "Data use the existing reversible-sweep virtual experiment with zero charging and noise, and the synthetic reported coordinate Eint + IRu. This is a deliberately idealized reconstruction, not a self-consistent potentiostat simulation. The repeat and calibration are constructed teaching controls, not laboratory records. Real Ru may vary and uncertainty must be propagated. No Nicholson rate inference is performed.",
    "links": [
      "analysis:cv",
      "experiment:cv",
      "experiment:cv-kinetic",
      "model:ir",
      "ohmic"
    ],
    "mode": "cv",
    "windows": [
      {
        "id": "cycle",
        "label": "Complete acquisition-ordered cycle"
      }
    ]
  },
  "tafel-method": {
    "id": "tafel-window-controls",
    "kind": "experimental-case",
    "lesson": "tafel-method",
    "title": "Tafel slope: fitting window or kinetic change?",
    "objective": "Test whether a current-dependent residual resistance can explain different apparent slopes without changing the assumed intrinsic anodic kinetic law.",
    "context": "A synthetic steady anodic polarization series gives an apparently changing Tafel slope. The measured current is positive and normalized to a stated geometric area. The reported overpotential is on a consistent equilibrium reference scale. No catalyst-specific mechanism is assigned.",
    "observation": "Compare the lower and higher current-density decades. Fit η versus log₁₀(j), not log current versus η. Keep the current-density intervals identical between the observation and the derived trace; otherwise the comparison is confounded.",
    "known": "Geometric area 0.200 cm²; one anodic branch; 0.1–10 mA/cm², 121 logarithmically spaced points; background and transport effects intentionally omitted in the constructed dataset. No random noise.",
    "hypotheses": [
      "An apparent kinetic slope can change with coverage, mechanism or rate law.",
      "A residual ohmic term is proportional to total current, causing curvature in η versus log j.",
      "Transport, side reactions or surface evolution can create similar curvature in real data."
    ],
    "decision": {
      "question": "Which additional evidence best tests the ohmic hypothesis?",
      "options": [
        [
          "Select the interval with the highest R² and assign a rate-determining step.",
          "A narrow, smooth nonlinear curve may have a high R². Fit quality is not mechanistic identification."
        ],
        [
          "Fit all points with a single straight line regardless of current.",
          "The selected model would hide systematic curvature and give a range-dependent effective slope."
        ],
        [
          "Verify Ru and prior compensation metadata independently, then compare the same current windows before and after the signed residual correction.",
          "This isolates the assumed voltage-loss contribution while preserving the original data and fit windows."
        ]
      ],
      "correct": 2
    },
    "control": "Reveal the constructed resistance calibration and acquisition metadata. Use Rres = Ru(1−fprior) and Eint = Ereported − j A Rres/1000 for j in mA/cm². Fit each current decade before and after correction.",
    "assessment": {
      "question": "The corrected lower and upper current windows yield the same slope. What can be concluded?",
      "options": [
        [
          "The residual-resistance explanation is sufficient in this constructed example; the recovered slope remains conditional on the kinetic model.",
          "The model and independent synthetic control account for the difference without requiring a mechanism change."
        ],
        [
          "The recovered slope proves the elementary step.",
          "A Tafel slope alone does not determine a unique mechanism or an overall electron number."
        ],
        [
          "Apply the same correction fraction to every real instrument.",
          "A mathematical residual correction is not a hardware feedback prescription."
        ]
      ],
      "correct": 0
    },
    "limitations": "The existing specialist iR/Tafel engine constructs a single anodic one-branch asymptote with fixed intrinsic slope and current prefactor, no mass transport, charging, noise or coverage change. The known residual resistance and prior correction are synthetic metadata; a real fitted slope requires independent transport, surface-state, product and stability controls. At 0.1 mA/cm² the branch is already 100 times the extrapolated prefactor; this is not a net-current equilibrium model.",
    "links": [
      "analysis:tafel",
      "model:ir-tafel",
      "model:ir",
      "ohmic",
      "exchange"
    ],
    "mode": "tafel",
    "windows": [
      {
        "id": "low",
        "label": "Lower decade: 0.1–1 mA/cm²",
        "lo": 0.1,
        "hi": 1
      },
      {
        "id": "high",
        "label": "Upper decade: 1–10 mA/cm²",
        "lo": 1,
        "hi": 10
      },
      {
        "id": "all",
        "label": "Entire series: 0.1–10 mA/cm²",
        "lo": 0.1,
        "hi": 10
      }
    ]
  },
  "diffusion": {
    "id": "transient-blank-controls",
    "kind": "experimental-case",
    "lesson": "diffusion",
    "title": "Chronoamperometry: early charging or diffusion?",
    "objective": "Use matched blank evidence and fit-window sensitivity to distinguish an ideal diffusion transient from an added RC charging contribution.",
    "context": "A synthetic planar electrode undergoes a cathodic potential step. Early current is larger in magnitude than expected from a late-time Cottrell extrapolation. A large current at short times need not be entirely Faradaic.",
    "observation": "Inspect signed current against log₁₀(t/s). Compare the early and later Cottrell regressions (I versus t⁻¹/² with an intercept). A good fit in one interval does not establish the validity of the entire trace.",
    "known": "Area 0.196 cm²; concentration 0.500 mM; n = 1; 0.500 V step magnitude; 0.001–10 s; 201 logarithmically spaced samples. Noise is omitted so the effect of the control is visible.",
    "hypotheses": [
      "Same-sign interfacial charging can increase the early magnitude.",
      "Finite transfer rate, bandwidth, adsorption or surface evolution can alter a transient.",
      "Later convection or finite geometry may change the diffusion law in real experiments."
    ],
    "decision": {
      "question": "What additional measurement most directly tests an additive charging contribution?",
      "options": [
        [
          "Fit the earliest current to a Cottrell law and ignore residuals.",
          "An early fit may include charging, kinetics and bandwidth; the inferred D can be biased."
        ],
        [
          "Obtain a matched nonreactive blank at the same potential-step conditions and compare the fit windows.",
          "A matched blank tests the assumed additive background. The matching conditions and superposition assumption still require justification."
        ],
        [
          "Treat every late-time deviation as convection.",
          "A late-time change is not uniquely attributable to convection, and this does not address the early signal."
        ]
      ],
      "correct": 1
    },
    "control": "Reveal the constructed matched charging-only blank with identical time samples and the ideal RC calibration. Subtract the signed blank from the original measured current. Repeat the same early and late interval fits, retaining the intercept and conditional diffusivity.",
    "assessment": {
      "question": "If the corrected early and late fits agree, how should the result be reported?",
      "options": [
        [
          "The blank proves the same charging law for all interfaces.",
          "A real blank may change surface state, capacitance or Faradaic background; additivity must be checked."
        ],
        [
          "The corrected trace is a direct measurement of diffusion only.",
          "It is a derived signal based on an explicit subtraction model, not an independent direct measurement."
        ],
        [
          "The corrected trace is consistent with the ideal Cottrell law for this constructed system; diffusivity remains conditional on area, concentration, n and the model.",
          "Report original trace, blank, selected intervals, residuals and assumptions. Real early and late artifacts may persist."
        ]
      ],
      "correct": 2
    },
    "limitations": "The existing potential-step generator superposes ideal Cottrell and same-sign series-RC charging without coupling. The matched blank is the exact simulated charging component, not a measured experimental blank. No noise, convection, migration, finite kinetics or instrument bandwidth is included. This is not a claim that subtracting a blank universally isolates Faradaic current.",
    "links": [
      "analysis:chrono",
      "experiment:chrono",
      "model:cottrell",
      "chronoamperometry",
      "interface"
    ],
    "mode": "chrono",
    "windows": [
      {
        "id": "early",
        "label": "Early: 0.001–0.03 s",
        "lo": 0.001,
        "hi": 0.03
      },
      {
        "id": "late",
        "label": "Later: 0.2–2 s",
        "lo": 0.2,
        "hi": 2
      },
      {
        "id": "all",
        "label": "Entire trace: 0.001–10 s",
        "lo": 0.001,
        "hi": 10
      }
    ]
  }
};


// Four additional canonical, reaction-neutral staged teaching cases.
Object.assign(experimentalCases,{
  "impedance": {
    "id": "impedance-stationarity-controls",
    "kind": "experimental-case",
    "lesson": "impedance",
    "title": "Impedance: one arc, multiple models and changing state",
    "objective": "Separate a numerical circuit fit from physical identifiability and the requirement for a sufficiently linear, stationary system.",
    "context": "A noiseless constructed impedance spectrum has a single capacitive arc. It is acquired at a stated fixed DC bias and small AC amplitude. An excellent three-parameter fit is possible, but equivalent-circuit parameters alone do not identify a unique interfacial process.",
    "observation": "Inspect the Nyquist plot and fit the complex spectrum, retaining the signed imaginary component in the CSV. A parallel RC element gives R/(1+iωRC). Two series RC elements with identical relaxation time τ give (R₁+R₂)/(1+iωτ); their sum is mathematically indistinguishable from one element even with perfect data.",
    "known": "41 logarithmically spaced frequencies from 10 kHz to 0.1 Hz; 5 mV nominal perturbation; constructed linear snapshots, no stochastic noise. The first equivalent circuit is Rs + (Rct ∥ C).",
    "hypotheses": [
      "One ideal charge-transfer resistance and double-layer capacitance are consistent with a single arc, but are not uniquely established.",
      "Two or more processes with coincident relaxation times can produce exactly the same arc.",
      "A change in interfacial state between acquisitions can change apparent fitted parameters without proving a specific reaction or a unique model."
    ],
    "decision": {
      "question": "What evidence is needed before giving the fitted arc a mechanistic assignment?",
      "options": [
        [
          "A sufficiently small fit residual proves one charge-transfer process.",
          "Identical transfer functions may have different physical realizations."
        ],
        [
          "Repeat under controlled bias, examine a DC-state monitor, test perturbation amplitude and compare plausible models.",
          "Reproducibility and small-signal tests are independent checks; model equivalence still limits identifiability."
        ],
        [
          "Apply DRT to the spectrum and treat every peak as an elementary reaction.",
          "A DRT inversion is regularized and bandwidth-limited; it does not repair nonstationarity or make equivalent transfer functions distinct."
        ]
      ],
      "correct": 1
    },
    "control": "Reveal a second constructed spectrum and a DC-current monitor recorded before and after each synthetic acquisition. Compare the separately fitted spectra and the exact alternative circuit for the first spectrum. Do not average or correct the two spectra into a supposedly stationary spectrum.",
    "assessment": {
      "question": "Both spectra fit a simple RC circuit well, but resistance and DC state change. What follows?",
      "options": [
        [
          "The fitted capacitance proves a fixed number of active sites.",
          "Capacitance and fitted model parameters need independent physical interpretation."
        ],
        [
          "The two spectra should be merged to improve frequency resolution.",
          "Combining spectra from different states can violate the assumptions of a single transfer function."
        ],
        [
          "The synthetic repeats demonstrate changing state; withhold a unique mechanistic assignment and establish stationary, linear acquisition conditions first.",
          "Good residuals describe fit consistency within a snapshot, not global stationarity or microscopic identity."
        ]
      ],
      "correct": 2
    },
    "limitations": "Each spectrum is a separate ideal stationary circuit calculation; the independent monitor is deliberately constructed evidence of a change between and around acquisitions, not a time-resolved simulation of drift during frequency acquisition. The exact two-RC equivalence assumes identical time constants and ideal elements. Real systems need appropriately small amplitude tests, acquisition-order and repeat checks, residual and consistency analysis, and independent physical evidence. No DRT or Kramers–Kronig validation, uncertainty estimation or automatic equivalent-circuit selection is performed.",
    "links": [
      "analysis:eis",
      "model:eis",
      "model:cpe",
      "model:rc-frequency",
      "cpe-method",
      "warburg-method"
    ],
    "mode": "eis",
    "windows": [
      {
        "id": "all",
        "label": "Full matched frequency range"
      }
    ],
    "literature": [
      [
        "Lazanas and Prodromidis, Electrochemical Impedance Spectroscopy—A Tutorial (2023)",
        "https://doi.org/10.1021/acsmeasuresciau.2c00070"
      ]
    ]
  },
  "double-layer-charging": {
    "id": "capacitance-area-controls",
    "kind": "experimental-case",
    "lesson": "double-layer-charging",
    "title": "Capacitance: more charge storage or more surface area?",
    "objective": "Extract an apparent charging capacitance from paired sweep currents and distinguish area-normalized capacitance from an independently established active-site inventory.",
    "context": "Two electrodes of the same geometric footprint have different charging responses at a fixed potential. A larger current is observed for specimen B. The data are constructed from ideal linear charging plus a scan-direction-independent offset.",
    "observation": "For each positive scan-rate magnitude v, form ΔI/2 = (Iforward − Ireverse)/2 at the same potential. If the ideal charging current is ±Cv and the offset is identical in both directions, the slope versus v is total C (µA divided by V/s gives µF). Keep both signed original currents.",
    "known": "Eight scan rates from 10 to 200 mV/s; same potential window and geometric footprint; currents in µA. The selected rate intervals are matched across specimens. The synthetic offset is not an independently proven blank model for real interfaces.",
    "hypotheses": [
      "More accessible interface area could increase the total capacitance.",
      "The same accessible area with different specific capacitance could produce the observed difference.",
      "Fast surface redox, pore accessibility or changing surface state may also alter apparent charging response."
    ],
    "decision": {
      "question": "How can the area and specific-capacitance explanations be separated?",
      "options": [
        [
          "Divide both capacitances by a universal literature number and report an exact ECSA.",
          "Specific capacitance depends on material, potential, medium and state; the factor is not universal."
        ],
        [
          "Obtain an independent, appropriately calibrated area estimate under comparable conditions and compare the normalized charging response.",
          "This provides additional evidence without assuming that capacitance directly counts catalytic sites."
        ],
        [
          "Use the linearity of the scan-rate fit as proof that no Faradaic process exists.",
          "Fast reversible surface redox can also scale linearly with scan rate."
        ]
      ],
      "correct": 1
    },
    "control": "Reveal independent synthetic accessible-area estimates for specimens A and B. Regress the signed half-difference both before and after normalization, using the same scan-rate intervals. The normalized data have different current units and are shown separately.",
    "assessment": {
      "question": "Both independent area estimates agree, yet the normalized charging slopes differ by a factor of two. Which statement is justified?",
      "options": [
        [
          "The difference is consistent with different specific charging response at the same estimated area; it does not prove a twofold difference in catalytic active sites.",
          "The independent area estimates and charging slopes distinguish the constructed alternatives, not all mechanisms."
        ],
        [
          "B has exactly twice the active sites.",
          "The synthetic control concerns accessible area, not catalytic-site density."
        ],
        [
          "Every scan-rate-linear process is pure double-layer charging.",
          "Surface-confined redox and other responses may also be linear in rate."
        ]
      ],
      "correct": 0
    },
    "limitations": "Ideal constant capacitances and constant common-direction offsets are deliberately constructed. Independent accessible area estimates are hypothetical calibration results, not experimental ECSA measurements; even a real area method may probe a different accessible population. The slope is conditional on the matched potential and rate window and on the subtraction of direction-independent current. No universal area conversion or active-site count is inferred, and slope standard errors for noiseless data do not quantify systematic experimental uncertainty.",
    "links": [
      "model:capacitive-cv",
      "model:gcs",
      "model:surface-capacitance",
      "interface",
      "area",
      "cv-method"
    ],
    "mode": "capacitance",
    "windows": [
      {
        "id": "all",
        "label": "All eight scan rates"
      },
      {
        "id": "low",
        "label": "Lower rates: 10–60 mV/s",
        "lo": 0.01,
        "hi": 0.06
      },
      {
        "id": "high",
        "label": "Higher rates: 80–200 mV/s",
        "lo": 0.08,
        "hi": 0.2
      }
    ],
    "literature": [
      [
        "How to measure and report the capacity of electrochemical double layers, supercapacitors, and their electrode materials (2020)",
        "https://doi.org/10.1007/s10008-020-04804-x"
      ]
    ]
  },
  "reference-scale": {
    "id": "reference-drift-controls",
    "kind": "experimental-case",
    "lesson": "reference-scale",
    "title": "Reference drift or a real redox-potential shift?",
    "objective": "Use independent reference calibration to distinguish a common potential-axis displacement from a change in the redox chemistry.",
    "context": "A second CV of the same soluble redox probe appears shifted along the potential axis. The first and second sweeps have the same shape and signed currents in this deliberately constructed example. Their numerical reference coordinates differ.",
    "observation": "Compare the sampled cathodic and anodic peak positions, separation and signed charge. A constant reference offset moves both peaks together while preserving their separation. This alone does not distinguish an instrumental offset from a uniform thermodynamic shift.",
    "known": "One-electron reversible soluble probe, 298.15 K, scan rate 100 mV/s, 0.196 cm², 1.2 mM, D = 1.9 × 10⁻⁵ cm²/s. No uncompensated resistance, charging or noise is added. Potentials are relative to the initial formal-potential coordinate.",
    "hypotheses": [
      "A changed reference potential or liquid-junction offset can shift measured working-electrode potentials.",
      "A real shift in formal potential caused by activity, complexation or medium may also displace both peaks.",
      "Current-dependent ohmic effects or changing kinetics can alter peak separation as well as positions; these need separate controls."
    ],
    "decision": {
      "question": "Which measurement most directly tests the reference-offset explanation?",
      "options": [
        [
          "Force the shifted peak to its original position without calibration.",
          "This can erase a real chemical shift."
        ],
        [
          "Measure the reference against an independent stable comparison reference in the same medium before and after acquisition.",
          "A measured offset provides the sign and magnitude needed for coordinate conversion; probe chemistry and junction effects still require control."
        ],
        [
          "Normalize each CV by its maximum current.",
          "Current normalization does not calibrate a potential axis."
        ]
      ],
      "correct": 1
    },
    "control": "Reveal a constructed comparison-reference check: the working reference potential relative to the stable comparison is 40 mV lower during the second scan. Export the original baseline scan and compare the raw and corrected second-scan extrema using the same CV analysis.",
    "assessment": {
      "question": "After applying the measured offset, both peak positions coincide with the baseline. What is justified?",
      "options": [
        [
          "All possible chemical changes are excluded in any real system.",
          "A matched peak position is not complete chemical or mechanistic evidence."
        ],
        [
          "A calibrated constant offset explains the displacement in this synthetic case; report the original reference scale and the conversion.",
          "This preserves the distinction between an observed coordinate and a physical change."
        ],
        [
          "The correction reconstructs every transient reference fluctuation.",
          "A constant correction cannot recover unmeasured within-sweep drift or the actual potential history."
        ]
      ],
      "correct": 1
    },
    "limitations": "The second trace is generated by adding a constant +40 mV to the reported potential of the same reversible CV; an independent synthetic reference calibration gives the corresponding −40 mV change. The reference offset is constant within each modeled scan. This is not a dynamic reference or potentiostat simulation. Real junction changes, calibration uncertainty, probe speciation and time-dependent drift can invalidate a simple offset correction. Retain the original data and calibration metadata; never align peaks as a substitute for calibration.",
    "links": [
      "analysis:cv",
      "experiment:cv",
      "model:reference",
      "cell",
      "potential",
      "ohmic"
    ],
    "mode": "cv",
    "windows": [
      {
        "id": "cycle",
        "label": "Complete acquisition-ordered cycle"
      }
    ],
    "literature": [
      [
        "Elgrishi et al., A Practical Beginner’s Guide to Cyclic Voltammetry (2018)",
        "https://doi.org/10.1021/acs.jchemed.7b00361"
      ]
    ]
  },
  "faradaic": {
    "id": "product-recovery-controls",
    "kind": "experimental-case",
    "lesson": "faradaic",
    "title": "Faradaic efficiency: product recovery and charge balance",
    "objective": "Separate recovered product inventory from generated product inventory, and propagate calibration uncertainty without assigning unidentified charge to a reaction.",
    "context": "Four independent synthetic electrolysis batches pass different cathodic charge magnitudes. One target product requires two electrons per molecule according to the stipulated balanced half-reaction. Product quantification gives an apparent efficiency below unity, but recovery of that product has not yet been established.",
    "observation": "For each batch calculate apparent FE = 100 n F Nrecovered/|Q|, with amount in mol and charge in C. Determine whether the efficiency varies with charge. An efficiency below 100% is not sufficient to distinguish competing Faradaic reactions, product loss or an unaccounted background contribution.",
    "known": "Independent batches of 1, 2, 4 and 8 C; target stoichiometry n = 2. Illustrative independent relative standard uncertainties: charge 1%, recovered product amount 2%. No stochastic scatter is added to the constructed observations.",
    "hypotheses": [
      "Competing Faradaic reactions may consume some charge.",
      "Transport, chemical loss or incomplete collection may reduce the recovered amount.",
      "Incorrect calibration, an inappropriate integration interval or non-target background charge may bias the apparent balance."
    ],
    "decision": {
      "question": "Which additional evidence tests a product-recovery loss?",
      "options": [
        [
          "Renormalize the detected products to sum to 100%.",
          "Renormalization conceals missing charge and does not measure recovery."
        ],
        [
          "Assign the entire missing fraction to a particular side reaction.",
          "The charge deficit alone cannot identify its chemical origin."
        ],
        [
          "Use matched product-recovery controls and independent analytical calibration with documented uncertainty.",
          "A recovery estimate can support a conditional correction if the control represents the actual collection and loss process."
        ]
      ],
      "correct": 2
    },
    "control": "Reveal a constructed product-recovery calibration r = 0.75 with absolute standard uncertainty 0.03. Under the explicit multiplicative recovery model, Nestimated = Nrecovered/r. Propagate first-order uncertainty for independent charge, product amount and recovery; report percentage-point uncertainty, not a new experimental measurement.",
    "assessment": {
      "question": "The recovery-adjusted efficiency is below 100%. What should be concluded?",
      "options": [
        [
          "The unaccounted charge remains unassigned; further product and background measurements are needed.",
          "The recovery model changes the target-product estimate but does not identify any missing reaction."
        ],
        [
          "The remaining fraction proves a particular competing reaction.",
          "A chemical assignment needs independently quantified products and correct stoichiometry."
        ],
        [
          "The corrected efficiency can be treated as exact because the synthetic points lie on a straight line.",
          "Calibration uncertainty persists even in a noiseless dataset."
        ]
      ],
      "correct": 0
    },
    "limitations": "All batches, recovery and standard uncertainties are constructed teaching inputs. The recovery factor is assumed applicable to the entire target inventory and independent of charge and amount uncertainty. First-order propagation assumes small independent uncertainties; correlated or concentration-dependent recovery requires covariance or another model. The same recovery calibration can induce correlations across batches, so averaging does not eliminate its systematic contribution. The unaccounted charge is not a measured side product. No values are clipped to 100% and no reaction-specific selectivity diagnosis is implied.",
    "links": [
      "model:faradaic-efficiency",
      "model:faraday",
      "electron-balance",
      "uncertainty",
      "validation"
    ],
    "mode": "recovery",
    "windows": [
      {
        "id": "all",
        "label": "All four independent batches"
      }
    ],
    "literature": [
      [
        "Reliable reporting of Faradaic efficiencies for electrocatalysis research (2023)",
        "https://doi.org/10.1038/s41467-023-36880-8"
      ]
    ]
  }
});
