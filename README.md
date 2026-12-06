# ElectroChem Atlas

<img src="assets/logo.svg" alt="ElectroChem Atlas logo" width="76" />

**[Open the live atlas](https://electrochematlas.github.io/)** · [Scientific review status](SCIENTIFIC_REVIEW.md) · [Roadmap](ROADMAP.md)

A general interactive teaching encyclopedia for electrochemistry, from fundamental equations and physical intuition to experimental methods and research interpretation.

## Version 0.2 — encyclopedia foundation

68 teaching articles across 14 chapter headings, 36 quantitative tools, nine general reaction modules (including ORR, OER, HER, HOR, peroxide chemistry, CO₂RR, nitrate/nitrite, nitrogen reduction and alcohol oxidation), six learning paths, 20 methods and expanded diagnostics/glossary. Earlier route IDs are preserved. The fictional Pd exercise remains optional. Mechanisms and models are educational drafts, not independently reviewed.

## Run locally

Requires Node.js 22+ (CI Node 24), npm and optionally Python 3 for serving. No npm dependencies or third-party network resources are required.

    npm ci
    npm run check
    npm test
    npm run build
    npm run serve

Open http://localhost:8000/. The build generates the static site in dist/ and the standalone HTML in the project root and dist/offline.html. Download the hosted offline edition or build it locally; generated files are not tracked. Current browsers with MathML support are recommended.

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

The browser suite checks route availability, links, several viewport widths, interactive controls, offline navigation and runtime errors. See the Actions tab for current hosted CI status.

## Reuse

Original software: [MIT](LICENSE). Original educational materials: [CC BY 4.0](LICENSE-CONTENT.md). See [LICENSING.md](LICENSING.md) for attribution, third-party and brand exclusions. No institutional affiliation or endorsement is asserted.
