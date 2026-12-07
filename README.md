# ElectroChem Atlas

<img src="assets/logo.svg" alt="ElectroChem Atlas logo" width="76" />

**[Open the live atlas](https://electrochematlas.github.io/)** · [Scientific review status](SCIENTIFIC_REVIEW.md) · [Roadmap](ROADMAP.md)

An independent scientific education project maintained by [Dr. Pouya Hosseini](https://drpouyahosseini.github.io/). A general interactive teaching encyclopedia for electrochemistry, from fundamental equations and physical intuition to experimental methods and research interpretation.

## Version 0.8.0 — B1/B3 release candidate

79 teaching articles across 14 chapter headings, 80 quantitative tools, 20 general reaction modules (aqueous electrocatalysis, selected nonaqueous and mediator systems, and metal deposition), 15 learning paths, 50 teaching protocols and expanded diagnostics/glossary. Earlier route IDs are preserved. The fictional Pd exercise remains optional. Mechanisms and models are educational drafts, not independently reviewed. The catalog also includes 13 material profiles, 15 characterization profiles, 28 virtual experiments across the two laboratory workspaces, and eight advanced analysis modes. See [the audit](AUDIT.md) and [release notes](RELEASE_NOTES.md) for release scope and validation status.

## Run locally

Requires Node.js 22+ (CI Node 24), npm and optionally Python 3 for serving. No npm dependencies or third-party network resources are required.

    npm ci
    npm run check
    npm test
    npm run build
    npm run serve

Open http://localhost:8000/. The build generates the static site in dist/ and the standalone HTML in the project root and dist/offline.html. Download the hosted offline edition or build it locally; generated files are not tracked. Current browsers with MathML support are recommended. The hosted app is installable via its web app manifest. Chrome/Edge/Android: Install app; iPhone/iPad: Share → Add to Home Screen. After the first online download, the service worker caches the published library. App launch targets the homepage; platforms may resume an already running instance.

## Architecture

- src/science.js: deterministic equations with explicit unit conversions.
- src/models.js: inputs, assumptions, outputs, model calculations and plots.
- src/content.js and src/curriculum.js: original catalog, extended reaction modules, method and troubleshooting additions.
- src/field.js: shared protocols, reference records, glossary and prerequisites.
- src/illustrations.js: original scientific SVG, chemical reaction typography, native MathML and symbol tables.
- src/render.js and src/client.js: semantic static routes, article contents, in-page tools, acid/alkaline mechanism comparison, baseline curve capture, CSV export and search.
- src/data.js: local bounded numeric CSV import, signed charge integration, iR correction, normalization, regression and residual export.
- src/style.css: responsive and print styling.

Numerical calculations use documented unit conventions. Positive current means oxidation. Figures distinguish conceptual schematics from calculated series. Native MathML is used instead of a rendering dependency to preserve offline support. Scientific review status is separate from software testing.

## Deployment and validation

GitHub Pages uses Actions; branch and PR builds run syntax checks, numerical/catalog tests and production build. Main deploys dist/. For another host use SITE_BASE=/project-name/ npm run build. Relative navigation supports root and project paths.

Browser regression:

    python -m pip install playwright
    python -m playwright install chromium
    python tests/browser.py
    python tests/pwa.py

The browser suite checks route availability, links, several viewport widths, interactive controls, offline navigation and runtime errors. See the Actions tab for current hosted CI status.

## Rights and citation

**Project creator and maintainer:** [Dr. Pouya Hosseini](https://drpouyahosseini.github.io/). The official project is published at https://electrochematlas.github.io/. Please cite Pouya Hosseini and ElectroChem Atlas contributors using [CITATION.cff](CITATION.cff), and preserve applicable contributor credits.

This is a mixed-rights repository, not a blanket grant to clone the entire Atlas. Legacy software and maintenance corrections: [MIT](LICENSE). Legacy original educational materials: [CC BY 4.0](LICENSE-CONTENT.md). Separately designated PWA, research workspace, homepage visual identity, library, advanced workspace, brand assets and the newly introduced cell schematics are reserved, to the extent rights are held, with permission for normal official-app use. See [RIGHTS.md](RIGHTS.md), [LICENSING.md](LICENSING.md) and [CITATION.cff](CITATION.cff). Existing grants remain effective; no institutional endorsement is asserted.

### New research workspace
Six synthetic experiments (CV, RDE, RRDE, EIS, potential-step transient, vibrational spectra), eight local analysis modes, residuals, SVG, PNG and JSON exports, four interactive formal mechanism players. Hosted simulation-to-analysis transfer uses one-time session storage for synthetic traces only. Imported experimental data are never sent or persisted by the application. Existing 80 models and all educational routes remain available. See SCIENTIFIC_REVIEW.md and RIGHTS.md.

The Scientific review register exposes all article and model review records, assigned references and scientific limitations.

### Version 0.5.1 — visual homepage
Responsive scientific landing page with switchable original interface illustration and calculated CV/Nyquist previews, illustrated reaction cards, accessible vector navigation icons, and direct paths to learning, models, virtual experiments and local data analysis. Existing PWA and all scientific content are preserved.

### Version 0.5.2 — streamlined navigation and plotting correction
Replaces the homepage preview with direct subject links and orders main navigation from learning to research, Reference last. The shared plotting engine guards against floating-point-scale axis collapse and duplicate tick labels. RRDE virtual-lab apparent n uses the physical 2–4 range, and conventional peroxide plots use 0–100%. No smoothing, rounding or alteration of numerical input/export is applied. Existing content and PWA retained.

### Version 0.6 scientific library
13 material profiles, 15 characterization method profiles, linked concept navigator and five rule-based diagnostic workflows. New source-linked educational entries are separate from the existing lesson catalog (currently 78 articles) and remain pending independent review.

Shared scientific plots now offer manual ranges, zoom, logarithmic transforms for positive data, comparison visibility, nearest displayed sample cursors, expanded viewing and SVG/PNG export. These are display transformations only; existing numerical exports are unchanged. Nyquist aspect ratio is maintained. Downsampled workspace plots show cursors on the displayed samples, not necessarily every raw sample.

### Version 0.7 development
Audit corrections, ideal FCC surface explorer, interactive oxygen adsorption geometry, nine additional synthetic teaching experiments and qualitative materials/reaction comparison. Independent scientific review pending. These extensions do not constitute a complete mechanistic or materials database.

Advanced experiment exports contain both x and y values for comparison traces; impedance CSV also includes frequency. The reaction comparison reuses the established balanced equations and scientific context.

### Molecular mechanisms and ideal surface geometry
The mechanism library and four existing reaction lessons share a branch-aware molecular player with nine formal pathways, explicit species/site accounting, cumulative electron/proton/hydroxide bookkeeping and SVG snapshot export. See the scientific review register for scope and sources. The ideal surface explorer includes low-index FCC and BCC surfaces plus ideal HCP basal (0001). B1 and initial B3 were merged through PRs #11 and #12. Version 0.8.0 metadata is staged here; deployment of this release candidate requires the exact-head release checks and maintainer approval.

### B3 expanded development candidate (not released)
Ten reaction families, 19 selectable formal pathways and 31 supported pathway/medium combinations, including peroxide reduction/oxidation, acid-reference CO/formic acid formation, CO oxidation, an indirect methanol route, nitrate/nitrite product branches and net nitrogen-to-ammonium balance. Compare complete pathways and explore existing CHE models only for matching acid-reference ORR/AEM/HER stoichiometry. Nitrogen paths are net bookkeeping, not molecular mechanisms; no new material-specific energy or rate data are supplied.

### Phase C1/C2 development candidate
Two finite-rate voltammetry experiments in the integrated virtual laboratory: planar equal-diffusivity semi-infinite transport with implicit Butler–Volmer flux (C1), and noninteracting immobilized redox with finite first-order surface rate constant (C2). Compare against reversible references; inspect interfacial fraction, signed charge, peak separation where resolved, export complete time series/parameters and transfer synthetic traces to local CV analysis. Candidate not deployed. No validated material-specific predictions or independent scientific review.

### Phase C3–C7 integrated laboratory candidate
Eleven new experiments, 19 in the integrated lab and 28 across both lab workspaces. Includes mixed-potential corrosion, SECCM wetting/activity maps, ATR-SEIRAS, PM-IRRAS, Raman, UV–Vis/NIR, XPS, FCC XRD, XAS edge mixing, illustrative EXAFS and synchronized current/EQCM/DEMS/ICP-MS/downstream optical response. Five guided scenarios link synthetic predictions and diagnostic reasoning to CSV and research overlay analysis. Models are bounded educational idealizations, not measured spectra or material-specific predictions. No raw numerical previews; full CSV and separate potential-dependent spectral-map CSV exports remain available. Exact-head tests and visual inspection required before release; independent scientific review remains pending.

### B3 catalog-completion candidate
All 20 catalog reaction families now have a molecular player, with 60 formal pathways and 73 supported pathway/representation combinations (acid reference, alkaline, aprotic and aqueous/unspecified pH). Each canonical published equation is represented as an overall balance or a step. New reaction-card icons, direct adjacent-O coupling, indirect formic acid oxidation, carbon and nitrogen product branches, chemical side reactions, quinone redox, lithium–oxygen, copper deposition and iodine speciation. Retains the three matched CHE models and adds optional user-supplied step-energy bookkeeping for the other paths. No inferred energy, activation barriers, kinetics, universal surface mechanisms or actual relaxed molecular geometries. Exact-head tests and visual inspection required; independent scientific review remains pending. Phase D not started.

### Unified visual discovery candidate
Shared reaction and characterization scientific-title typography; four icon-based navigation groups; six searchable protocol groups with stable deep links; category filters for reactions and characterization; five scientific experiment optgroups; direct homepage access to molecular mechanisms, surfaces and advanced experiments; compact workbench and reference indices. All existing content, route IDs, CSV and research functionality retained. Validation and visual review required before release. No change to licensing or runtime version.

## Phase D — research data foundation (development candidate)
The existing Research route gains **Import & process**, alongside the established technique-analysis workflow. Explicitly map UTF-8 comma/semicolon/tab-delimited numeric files or pasted text; keep the raw source, source-row indices, SHA-256, canonical units and metadata. Preview, apply, discard, undo and redo seven transformations: constant/linear baseline, area normalization, signed iR correction, trapezoidal charge, centered moving average and acquisition interval. Compare raw/processed traces with gaps retained; export original bytes, full processed CSV, provenance/recipe JSON and displayed SVG. Different dimensions or normalization bases are plotted separately. The import workflow holds one active dataset in memory; no experimental data uploads or automatic persistence. Technique-specific workflows and virtual-lab transfers remain available but are not yet integrated with the new dataset schema. No instrument-specific or binary parsers, project storage, general fitting engine or full publication plot editor are claimed. See DESIGN_SYSTEM.md, SCIENTIFIC_REVIEW.md and AUDIT.md. This development candidate does not change release metadata.

## Specialist educational simulator: iR compensation and Tafel analysis
`explore/ir-tafel/` adds a reaction-independent, idealized Tafel magnitude simulator alongside the 80 standard models. Explicit total-current units, analytic local slope and 241-sample unconstrained OLS slope are separate. Five interactive figures, geometry and tolerance calculators, ten synthetic presets, parameter sharing, quantitative tables, CSV/JSON/SVG/PNG exports, native MathML, qualitative cell/circuit diagrams and source-linked lessons. Experimental upload/fitting remains in the separate Research workflow; no experimental data is embedded. Independent scientific review pending.

## Phase E curriculum first draft
The existing Learn index gains subject and study-level discovery across the same lessons, retaining canonical URLs. See [PHASE_E_STATUS.md](PHASE_E_STATUS.md) and [EDITORIAL_REDUNDANCY_REGISTER.md](EDITORIAL_REDUNDANCY_REGISTER.md). No release or independent scientific approval is implied.
