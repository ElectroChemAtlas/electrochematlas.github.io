# Origins of Electrocatalytic Activity — implementation and scientific scope

## Entry points
- `/explore/origins-activity/` — specialist workbench.
- `/learn/active-sites-tof/` — supplemental Chapter 09 lesson.
- Reaction presets (OER, ORR, HER, HOR, CO₂RR), contextual cross-links, search, hosted routes and offline hash routes.
- Uses the shared Atlas navigation shell; stores reference and modified configurations and selected main plot settings in session storage. A share URL carries the current configurations. Frozen curves, expanded sections and advanced experiment control values are not persisted.

## Model
SI internal units; all currents are positive magnitudes for the selected reaction and driving overpotential. Concentration in mM is numerically mol/m³. Intrinsic reference activity is separate from bulk transport concentration. Product-specific current is nF times product molar flux, not total experimental current. Surface contributions use independently editable candidate density, accessibility/roughness, active and blocked fractions, utilization, reference TOF, slope, activation and kinetic order. Accessible area is a model input/derived quantity, not independently measured ECSA.
- Analytical conductance G = DA/δ, 4Dr, 2πDr, 4πDr or ideal Levich as geometry permits.
- Recessed disk uses series resistance; protruding cylinder and supported nanoparticle use a conservative shared disk-envelope approximation; porous layer uses shared planar conductance plus explicitly specified internal area and utilization. These are not exact local diffusion-field solutions. Surface fractions alter kinetic area, not external diffusion envelope.
- Reactant depletion and optional OER product inhibition are solved with bounded scalar bisection. Product capacity is only imposed in explicit cap mode. Other reaction presets are illustrative unidirectional single-product stoichiometries; no product feedback outside OER.
- The primary curves are quasi-steady-state. Capacitive magnitude may be added, but this alone is not a transient LSV.
- The advanced planar solver is cell-centered implicit finite-volume diffusion, single top-surface first-order kinetics, far fixed bulk concentration, no migration, no product feedback, no radial edge effects, no iR. Uses a 240/480-cell and 16/32-substep comparison; reports final-current refinement difference, inventory residual and diffusion-length/radius warning.
- The advanced optical experiment is a lumped four-equivalent precursor with productive and competing nonproductive relaxation; no mechanistic assignment or measured optical coefficient. Synthetic bands and cation perturbations are explicitly illustrative.

## Validation
`tests/origins.test.mjs`: seven groups cover current/site/TOF degeneracy, geometry/conductance scaling, stoichiometric fluxes, conservation and finite parameter boundaries, Cottrell convergence, and precursor inventory. Direct JS execution of all seven groups passed during development. For the absorbing boundary default example, final Cottrell ratio 1.000237 (240 cells) and 1.000101 (480 cells), coarse inventory residual relative to initial inventory about 4.7e-14.
`tests/browser.py`: exercises hosted and standalone pages, responsive widths, comparison presets, advanced experiments, CSV export and Back restoration. Full CI and physical device verification are pending.

## Remaining scope
The new lesson and tool are supplemental specialist routes, not additions to the fixed-size legacy lesson/model registries, so existing official catalog/review counts are unchanged. Independent scientific review and complete bibliography audit remain pending. No general 2D/3D diffusion-field solver, radial transient solver, full porous transport, bubble nucleation, kinetic mechanism/Butler–Volmer or temperature/Arrhenius module. No arbitrary independent local mass-transfer coefficient per facet: shared transport prevents double counting. Optical model is deliberately lumped; not calibrated to a specific catalyst. Illustrative geometry and product events are not quantitative trajectories. Current state is a substantial working initial implementation, not a fully validated implementation of every requested advanced option.
