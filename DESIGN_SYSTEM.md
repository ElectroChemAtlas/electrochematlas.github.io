# Atlas design system and research integration — Phase D first increment

Status: candidate, 7 December 2026. Base d76f46367bda09c7720ba1f59360e3bf1d1d1832. Existing visual baseline from merged PRs #19, #20 and #21. Representative actual screenshots previously inspected from exact-main artifact 16049317400 and PR #21 artifact 16050630293: Home, reaction/characterization cards, protocol grouping, virtual lab and B3 mechanisms. PR #21 corrected molecular icon overlap; long closed native pathway labels can still truncate on phones, with full pathway text visible below. No new D visual approval until candidate screenshots are inspected.

## Shared primitives and route map
| Area | Shared component and contract |
| --- | --- |
| Global palette and type | style.css root tokens --bg, --surface, --side, --ink, --muted, --line, --green, --pale, --hero, --accent. Preserve existing editorial headings, scientific green card identifiers, theme and focus. No new framework. |
| Home, Reactions, Characterization | Preserve existing card layout, typography, icons, category filters and direct specialist shortcuts; no duplicated D/E landing directory. |
| Navigation and discovery | Keep four global groups, stable routes, search, hash routing, keyboard/mobile menu and deep links. New local task switch is inside existing Research route. |
| Lab and experiments | Preserve six protocol groups, five experiment groups, original setup diagrams, synthetic origin, full CSV and existing technique-transfer contract. |
| Research | render.js page header + rdWorkspaceMarkup; two local tasks Import & process and Technique analysis. Existing wsAnalysisMarkup/mount retained. Virtual-lab transfer opens technique analysis automatically. One dataset and recipe survive task changes, not page reload. |
| Fields and disclosures | Existing panel, ws-layout, ws-buttons, model-scope. New scoped rd-fields and mapping rows use same palette/borders. Column mapping previews at most three source records per column; optional metadata and provenance disclosed. No raw default numeric tables. |
| Charts | client.js graph, plotDomain, plotTickLabels and plotExportSVG reused. rdPlotSeries splits missing values and retains acquisition-order extrema; rdPlotGraphic replaces continuous lines with segment polylines/single points. Same-unit comparison solid/dashed, incompatible axes separate. Full numeric CSV independent of display. Existing plot zoom/pan/PNG not wired to new trace preview until gap-aware plot controls are validated. |
| E curriculum | Later augment existing content/curriculum/field/illustrations and paths. Preserve lesson URLs and source registry. |

## User journeys
1. ORR beginner: Home → ORR card → balanced pathway → linked RRDE simulation → lesson. Preserve links/back.
2. Calibration: Lab → search RRDE → collection calibration protocol; category expansion and offline anchors.
3. ATR-SEIRAS: Characterization → optical filter → method card → setup/related experiment.
4. Virtual experiment: grouped selector → parameters → plot → full synthetic CSV / Analyze this trace → legacy technique analysis. Retain origin and settings; no new automatic transfer to schema yet.
5. Research: choose file/paste → origin/settings → inspect columns → explicit roles/units → confirm immutable dataset → preview transformation and linked trace → apply/discard → undo/redo → raw and processed exports plus recipe. Task switch preserves active dataset.

## New figure provenance
D trace inspection is computed from user-mapped or explicitly synthetic source values, not a schematic or validated scientific simulation. Axes use canonical channel units; no reference conversion. Missing pairs split paths; extrema and acquisition order retained within display buckets. Comparison orange dashed versus green solid with text legend; different units/bases shown separately. SVG has axis labels and accessible description, numeric CSV alternative; no animation. Source: local data and explicit processing equations documented in SCIENTIFIC_REVIEW.md. Reuses shared graph/plot export primitives. Test gaps, narrow spikes, reversal, separate dimensions, numeric export and responsive bounds.

## Verification matrix
Existing tests for navigation, typography, reactions, methods, categories, links, virtual labs, offline and actual exports remain intact. Added root/project flow for synthetic import, mapping, source byte export, numerical CSV, JSON, SVG, preview/apply, undo/redo, separate units, tab context, 360/390/768/1440 layout and light/dark screenshots. Offline PWA test repeats synthetic import and processing after legacy transfer. Candidate screenshots: research-import-{360,1440}.png and research-process-{light,dark}-{360,1440}.png. Review actual artifacts, not mockups. Keyboard controls use native buttons/labels/selects; full screen-reader and physical-device audit pending. New workflow intentionally omits D4–D7, project storage and full plotting controls rather than showing inert tasks. Initial 2 MB/50k rows/64 columns/100 operations limits are provisional. No independent scientific or visual approval is implied by unit tests.

### Exact-head visual follow-up
Initial candidate run 47802635485 passed; inspected actual screenshots 16052127988. On mobile, fixed 600-wide viewBox made labels too small. Added optional responsive dimensions to shared graph helper (legacy defaults preserved), compact 340×270 viewBox with three ticks, actual resize redraw and export bounds matching viewBox. Collapsed import form after confirmation; source replacement clears previous example metadata and closes paste panel. Processing recipe uses human-readable parameters; unavailable operations visibly disabled. New exact-head CI and screenshots required.

## Specialist iR/Tafel module
Route `explore/ir-tafel` is a specialist model, not an additional global navigation group or alteration to existing generic `tafel` and `ir` models. Reuses Atlas page headings, palette, native MathML helper, SVG figure wrapper, shared graph axes/layout and SVG export helper; multi-series traces add consistent blue/orange/gray/purple colors and dash patterns. Main plot is followed by local slope, ohmic drop, compensation sensitivity and a sequential numerical heatmap. Synchronized native number/range controls, log sliders, compact chart viewBox, scroll-contained comparison tables and collapsible theory. Search record, Explore entry and related article/tool links preserve stable routes. Fit limits editable and draggable; display zoom/pan independent of fit. User-defined parameters can be shared in hosted query strings or standalone hash query. Actual browser screenshot review and exact-head test evidence required before integration.

Initial screenshot review: use horizontal checkbox/trace-swatch labels, decade ticks when visible on logarithmic axes, margin around autoscaled y extrema, unclipped valid endpoint markers, separated schematic annotations and self-contained export legends. These are targeted specialist changes; no legacy plotting changes.

## Phase E curriculum discovery draft
Learn reuses existing chapter anchors, palette and grid. Eight subject options and three suggested levels, native labeled controls, a search/reset and live count precede compact lesson objective cards. No new global navigation or duplicate explanation. Deep-linked chapters reset filters to reveal the target. Home and all existing courses retain their behavior. Review responsive 360/390/768/1440 screenshots and keyboard/offline flow on exact-head CI before acceptance. No claim of screenshot inspection yet.

## Learning experience candidate
Use native compact course disclosures, stable course deep links, optional reading marks, existing palette, 44 px controls, and focused practice sections inside canonical articles. Cottrell plot uses existing science.js values, axes and unit labels, accessible endpoint caption, no animation, deterministic variants. No new top-level route. Screenshot evidence required at 360/1440 widths; responsive checks at 360/390/768/1440; manually inspect before approval. Course user journey: Paths → first principles → mark reading → next lesson → resume. Research journey: existing lesson → related synthetic lab → existing Research workflow; no new transfer algorithm.

## Typed knowledge map candidate
Use focused resource search and native grouped relationship disclosures rather than a full-network hairball. Retain all legacy lesson focus keys, support share links and category filter, preserve green scientific identity and keyboard focus. Display relation direction, resource type and provenance as text, not color alone. Verify mobile/desktop screenshots and actual keyboard operation before approval.

## Foundational lesson module contract v1
Retain canonical article headings, anchors, model picker, native MathML and original exercise/CSV/plot controls. Add focused sections, accessible text derivation steps, two-column scenario and evidence cards (single column on mobile), native disclosure answers, explicit 44 px preset buttons, and a live status message. Module dispatch requires a registered renderer and mount hook where interactive; model-investigation uses complete validated parameter presets and the existing model. Test 360/390/768/1440, light/dark screenshots, standalone and offline. No new storage or research-data mutation.

## Model-linked physical illustrations
Use existing model inputs as the single control surface. Render a scoped view before the original numerical readout, with accessible descriptions, numeric rows, readable units, solid/dashed traces and signed locations. Native range for CV cursor, no animated playback or external graphics. Preserve numerical plot, CSV, baseline, model picker and original static figures. Responsive light/dark screenshot review required. Visual errors clear or isolate without suppressing numerical results.

## Experimental case module
Use canonical lesson anchor and existing module dispatch. Present original observation, hypotheses, control selection, explicit evidence reveal, matched analysis, formative interpretation and export. Preserve original acquisition order; no raw table by default, no new storage. Responsive cards and labeled residual plots; explicit synthetic provenance. Actual screenshots required before integration.
