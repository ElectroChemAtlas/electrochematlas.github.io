# ElectroChem Atlas

<img src="assets/logo.svg" alt="ElectroChem Atlas logo" width="76" />

**[Open the live atlas](https://electrochematlas.github.io/)** · [Scientific review status](SCIENTIFIC_REVIEW.md)

A self-contained teaching atlas for electrochemistry. Open **ElectroChem-Atlas.html** directly in a modern browser for offline use. The same content builds to conventional static pages for web hosting.

## Release content

47 navigable routes, including 24 original teaching articles across 14 chapter headings, 15 interactive models, three learning paths, seven experimental methods, 13 troubleshooting cases, a glossary, equations and references. Six connected lessons form the oxygen-reduction sequence. The Pd/GC research exercise uses fictional values. Chapter breadth and independent scientific review remain in progress.

## Run locally

Requires Node.js 22 or newer (tested on Node 24), npm, and optionally Python 3 for serving. There are no npm package dependencies.

    npm ci
    npm run check
    npm test
    npm run build
    npm run serve

Open http://localhost:8000/. The build writes the multi-page site to dist/ and regenerates the standalone HTML in the project root. Syntax checks use Node's parser. The project uses JavaScript and has no separate TypeScript typecheck or ESLint step.

## Publish with GitHub Pages

1. The source is tracked directly at the repository root. Make changes on a feature branch and merge through a pull request after checks pass.
2. In repository Settings → Pages → Build and deployment → Source, select **GitHub Actions**.
3. Push or merge to the default branch, or run **Build and publish atlas** from the Actions tab on that branch. Branch and pull request builds run checks; deployment uses the repository's actual default branch.
4. Open the URL in the successful deploy job and test a deep link such as explore/rrde/. The canonical site is https://electrochematlas.github.io/.

The deploy job uploads only dist/. Navigation and asset links are relative to the generated page depth. The Pages action supplies the base path for the 404 home link. For another host use SITE_BASE=/project-name/ npm run build, or omit SITE_BASE for a root site.

## Architecture and data

Node pre-renders each page from the shared catalog. Browser JavaScript runs search, the simulations, CSV export and theme switching. The offline edition uses hash routes. The hosted edition uses real directories, so a direct link works without a rewrite rule. The site uses system fonts, original SVG and local assets. Only following an external reference leaves the site. Theme preference is stored in this browser.

- src/science.js contains physical constants, pure equations and the reversible-diffusion convolution solver.
- src/models.js declares units, parameter bounds, assumptions, outputs and numerical series.
- src/content.js contains stable lesson IDs, worked examples, controls, limitations and related lessons.
- src/field.js contains methods, diagnostics, sources, learning paths and ORR-specific checks.
- src/render.js builds semantic page markup. src/client.js implements the interactive controls and chart/table equivalents. src/style.css controls print, themes and responsive layout.

The transport library uses cm, s and mol/cm³, with explicit conversion from the displayed mM and mA units. EIS uses Ω, Hz and µF inputs. Oxidation current is positive. Numerical tests compare a Levich result independently calculated in SI. CSV exports the plotted coordinates for the selected representation; parameter provenance should accompany exported data.

## Browser regression suite

After building, install Python Playwright in a virtual environment and run:

    python -m pip install playwright
    python -m playwright install chromium
    python tests/browser.py

Or set CHROMIUM to an installed Chromium executable. The runner serves temporary root and project-path sites, checks content and internal links, operates models, and captures mobile and desktop home screenshots. Screenshots are QA references.

## Reuse

Original software is available under the [MIT License](LICENSE), and original educational content under [CC BY 4.0](LICENSE-CONTENT.md). See [LICENSING.md](LICENSING.md) for exact scope, attribution and brand and third-party exclusions. No institutional affiliation, endorsement or named reviewer is claimed.
