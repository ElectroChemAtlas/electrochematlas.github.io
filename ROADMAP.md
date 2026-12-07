# ElectroChem Atlas roadmap

## Version 0.3 — target expansion
- 14 chapters, 78 lessons, 80 distinct interactive models, 20 reaction modules, 50 teaching laboratory protocols, 15 learning pathways.
- Original reaction-network diagrams and native MathML, with explicit model scope and unit conventions.
- All new models linked to relevant articles and usable through in-article model selectors and the interactive workbench.
- Existing browser and offline routes, data-analysis workbench, original identity and licensing retained.

## Scientific depth and remaining 1.0 objectives
- Grow toward 250 substantial articles; the four selected catalog-count targets do not imply comprehensive treatment of each topic.
- Extend models beyond ideal analytical and phenomenological relations: electrode-continuum Marcus–Hush–Chidsey, microkinetics, concentrated Nernst–Planck transport, complex finite diffusion and nonlinear impedance fitting, material-specific Pourbaix and multiphysics battery models.
- More mechanism-specific atomic graphics, virtual experiments, interactive scientific exercises, advanced data processing, spectroscopy and materials depth.
- Independent topic-by-topic expert review, primary-reference verification beyond the added starting references, reproducibility assessment, and wider browser and physical-device testing.
- Laboratory entries are educational planning and interpretation guides, not approved SOPs. Toxic gases and reactive species are covered through theory and existing-data analysis, not generation or handling instructions.

## Version 0.4 maintenance
- Installable progressive web app with a scoped home start URL, home-screen icons, explicit offline release caching and standalone download.
- Official personal-site attribution, citation metadata and clarified legacy and newly reserved material scope.
- Corrected CPE/Warburg diagrams, Bragg geometry label clipping and narrow-screen reaction networks.
- Added real offline service-worker regression checks at both root and project scope. Native device installation behavior remains subject to platform support.

## Version 0.5 research workspace
Six integrated virtual experiments and eight local analysis workflows; four interactive balanced-mechanism players. Add detailed topic-specific evidence and independent review, expanded virtual experiments, global nonlinear circuit comparison, statistical uncertainty models, richer CV peak detection, spectra fitting and physical-device testing in subsequent work.

## Version 0.6 — first scientific library expansion
13 material profiles, 15 characterization profiles, directed concept navigator, five guided diagnostic checklists and shared scientific plot controls. Future depth: facet-specific and phase-specific data, full material catalog, more primary-source evidence, complete graphical refinement of internal articles, physical-device review, advanced data comparison and independently reviewed science.

## Version 0.7.1 — stabilization candidate
Priority A implementation: RRDE, signed regression, numerical and export integrity, characterization geometry, catalog endpoint coverage and source assignments, reciprocal knowledge navigation and 48 comparison entries. Release gate: exact-candidate CI, rendered screenshot review, maintainer approval, merge and deployment verification. No independent review or release is implied by candidate version metadata.

## Next after v0.7.1: version 0.8
Ideal, benchmarked FCC/BCC/HCP lattice and surface exploration, adsorption-site geometry, and balanced molecular reaction illustrations. Preserve ideal-vs-working-state distinctions. Expand material profiles with appropriate sources; do not generate material-specific Pourbaix predictions without validated thermodynamic datasets.

- v0.8 B1 initial scope: extend the existing ideal surface viewer with low-index BCC and ideal HCP basal geometry; keep non-basal HCP, independent density benchmarks, unit-cell rendering, adsorption sites and export as subsequent validated increments.

## B3 — molecular mechanism first increment
First increment: four reaction families, nine continuous formal pathways with acid/alkaline bookkeeping, original SVG and selected-state export. B1 and the initial B3 implementation were merged into main (PRs #11 and #12). Defer additional crystallography and broad material expansion. v0.8.0 release metadata and visual QA corrections are staged in a separate candidate; exact-head CI, screenshots and authorization are required. Next B3 increment: peroxide reaction pathways and branch comparison; then other reaction families. C/D/E follow validated release boundaries. Independent scientific review remains pending.

## Phase C — integrated virtual laboratory
C1/C2 candidate: diffusion–kinetics CV and finite-rate immobilized redox, with reversible reference, numerical refinement and analytical benchmark tests, synthetic transfer to CV analysis and complete CSV. Pending exact-head CI and screenshot inspection; C3 corrosion/SECCM, C4 spectroscopy, C5 X-ray methods, C6 synchronized multiprobe channels, and C7 integrated experiment workflows follow after validated release boundaries.

## Phase C3–C7 consolidated candidate
First integrated scope of all remaining C milestones: 11 new selectable experiments, five guided cases, 19 integrated and 28 total virtual experiments. C3 corrosion/SECCM, C4 four spectroscopy modules, C5 four X-ray modules, C6 five synchronized measurement channels plus charge/product bookkeeping, C7 guided experiments and research transfer. Exact-head CI, mobile/desktop inspection and independent scientific review remain outstanding. Future depth: mechanistic passivation/pitting, SECCM meniscus transport and contact dynamics, optical transfer functions, calibrated/material-specific XPS and XAS/EXAFS, self-consistent multiphysics and real synchronized instrument calibration. Phase D begins only after the C release gate.

## B3 catalog completion before Phase D
Complete coverage of the existing 20 reaction families and all canonical equations: 60 formal selectable paths in 73 medium combinations. Include same-representation comparison, molecular illustrations, independent element/charge/site/electron checks and three established CHE teaching models plus an optional user-input thermodynamic profile for other paths. The B3 implementation milestone is catalog coverage, not atomistic mechanistic completeness. Material-specific lattice-oxygen, C–C and nitrogen intermediates, solvent speciation, DFT and kinetics require independent evidence and are not represented as established mechanisms. Phase D1–D7 (import, processing, plotting, fitting, spectroscopy, uncertainty and reproducible projects) follows after B3 release gate. Phase C integrated candidate was merged in PR #18 and production workflow 47786578361 succeeded; coordinated v0.9.0 metadata and release verification remain outstanding.

## Phase D0–D3 first integrated increment
Verified B3/visual prerequisite: PR #21 merged on d76f46367bda09c7720ba1f59360e3bf1d1d1832; main workflow 47799533666 passed build, browser, offline/PWA and Pages deployment. Independent live fetch unavailable in the implementation environment. Phase D development branch: common versioned dataset core, explicit import/mapping, seven non-destructive processing operations, plot-first inspection and reproducible exports. D0/D1/D2/D3 partial, all subject to exact-head CI and actual screenshots. Remaining: multi-file projects/replicates, validated specific instrument text fixtures, additional filters/baselines, shared plot controls and PNG export, unification of legacy analysis and lab-transfer dataset contracts, D4 fitting, D5 spectra, D6 uncertainty and D7 persistence/reports. Phase E follows the authorized D release gate. Consolidated v0.9.0 version metadata awaits explicit maintainer release coordination.

## Phase E first increment (draft)
See PHASE_E_STATUS.md for E1–E8 status and EDITORIAL_REDUNDANCY_REGISTER.md for proposed, unapproved redundancies. Finish exact-head validation and full editorial review before extending neutral learning sequences, exercises, progress and figures. Phase D caveats remain.

## Learning experience candidate
Existing learning paths gain optional local reading progress and canonical lesson practice; see PHASE_E_STATUS.md for verified scope and remaining educational work. Preserve pending editorial decisions.

## Unified knowledge architecture candidate
Extend the existing knowledge map with typed resource discovery, explicit reciprocal adjacency and stable reference/experiment links. See PHASE_E_STATUS.md for scope and remaining educational work. No unapproved editorial consolidation.

## Foundational lesson architecture candidate
Ten substantial canonical lesson expansions with reusable structured teaching sections and guided scenarios in existing models. Future illustrations and experimental case modules use the typed module contract. See PHASE_E_STATUS.md for scope, verification and outstanding scientific review.

## Model-linked physical illustration candidate
Ten foundational views connect existing model parameters and guided scenarios to physical interpretation; no additional solver or standalone route. See PHASE_E_STATUS.md for scope and checks.

## Experimental reasoning candidate
Three staged canonical teaching cases reuse existing numerical generators, signed corrections and research analysis. Expand further only after validation and overlap review. See PHASE_E_STATUS.md.
