# Phase D integrated research candidate — scope and release gates

Base: e8a6b35f40794fcc819f3b4b323229785416da9b (merged iR/Tafel PR #23).
This candidate extends all D0–D7 milestones. It does not claim independent
scientific certification or full acceptance of every master-prompt requirement.
Do not start Phase E by treating this checklist as a completed release.

| Phase | Implemented candidate | Remaining before full acceptance |
|---|---|---|
| D0 | Versioned immutable source datasets, canonical roles/units, validated metadata, active context and up to eight retained datasets; cancellable nonlinear fit worker | Worst-case performance and storage quota tests, full dependency lineage/migration, cancellation of every long processing operation |
| D1 | Generic delimited UTF-8 data, sequential multi-file mapping, EC-Lab ASCII counted-header and Gamry EXPLAIN counted-table subsets, full synthetic trace transfer | Real instrument-version fixture coverage; binary/non-UTF-8/proprietary readers; automatic mapping of every virtual experiment not claimed |
| D2 | Explicit recipe replay, offset, linear/polynomial/row-aligned reference baselines, mass/area/reference/peak normalization, signed iR, median/SG/moving average, differentiation/integration, scan/range selection and exclusion, before/after common-support charge | General resampling and cross-file reference recipes; advanced filtering and additional physically justified unit operations |
| D3 | Gap-aware XY/overlay of two datasets or separate incompatible dimensions, log/reversed axes, display units, Nyquist/Bode, ranges/zoom/pan, cursor, full-data CSV and SVG/PNG | Arbitrary multi-trace overlays, full error bars, drag selection and publication styling, extreme-label and device stress testing |
| D4 | Signed Tafel, Cottrell, Levich/KL prepared series, CV peak/charge/scaling, RRDE calibrated recovery and out-of-domain flags, bounded complex Rs/RC/CPE/Warburg fit, corrosion branches | Common-potential rotation-series interpolation, validated Nicholson/Laviron inverse or forward-model fitting, corrosion-rate uncertainty, KK consistency testing and stronger noisy/ill-conditioned benchmarks |
| D5 | IR/Raman/UV–Vis/XPS/XRD/XAS workflows via mapped spectra, peak components, band integration, differences, transmission/absorbance, calibrations, two-reference mixture, sensitivity-factor ratio, Bragg/conditional Scherrer, linear pre/post-edge normalization, pre-extracted EXAFS k-weighting, aligned spectral map/cross sections | General series peak tracking, robust Raman cosmic-ray treatment, constrained XPS doublets and energy referencing, quantitative EXAFS shell model, modality-specific expert validation |
| D6 | Independent replicates, n/mean/SD/SEM/t CI, MAD flags without deletion, OLS covariance/residuals, known-absolute-uncertainty weighted regression, pointwise mean confidence and OLS prediction limits, bounded fit covariance when eligible, ratio propagation with covariance | Specialized multivariate RRDE/FE uncertainty, correlated or errors-in-variables regression, coverage/conditioning benchmarks |
| D7 | Explicit local IndexedDB save/open/delete; versioned JSON raw+mapping+recipe+hash/settings; verified reconstruction; fit configuration replay; print-ready HTML report; local export | Complete persistence/replay of all secondary analysis states, reusable recipe remapping, storage quota and physical-device validation |

Scientific limits: all fits are conditional on model, units, selected interval and
assumptions. Nonlinear covariance is approximate and withheld for boundary,
nonconverged or ill-conditioned results. RRDE estimates are not clipped. Tafel
requires signed corrected kinetic branch. Cottrell and transport models require
independently specified physical inputs. Scherrer requires Gaussian broadening
assumptions. XAS normalization is not quantitative EXAFS. Replicates must
represent independent preparations, not adjacent points in one trace.
No experimental data are sent to a server. Local browser storage is not a
permanent backup. Export project JSON explicitly. Unsupported files are rejected,
not interpreted by filename alone.

Instrument text layout references:
- Gamry: https://help.gamry.com/Framework/general-information_datafileformat.html
- EC-Lab format details: https://dgbowl.github.io/yadg/5.0/apidoc/yadg.parsers.electrochem.html
- EC-Lab text header information: https://openreadout.github.io/openreadout/formats/biologic-eclab.html

Fixtures are synthetic, authored for supported layout subsets, not vendor
certification. No external parser code copied. Source and data rights unchanged.

Release gate: exact-head syntax, unit, build, browser, offline/PWA and screenshot
review; then maintainer acceptance and independent scientific review. This
candidate must remain a draft until its validation and residual scope are clear.

## Regression and residual follow-up
Initial draft head aeacbcb417bef55b29b59fe71ac206f73da97872 passed 333/333 tests and complete browser/PWA workflow 47818972937. Actual screenshots identified overlap of model markers and observations, and numerical roundoff magnified as residual structure. Build on the intervening fit-axis/line improvement; preserve unmodified numerical residuals but set a symmetric range at least 128 machine epsilons of the response scale. Add explicit weighted regression with known absolute response sigma (no reduced-χ² rescaling), pointwise mean confidence and optional OLS prediction limits. Four added tests and browser flow; exact-head CI and screenshots required.

Head 5068f4095532389a4757e8fcfdd36318066fdc1c passed 337/337 numerical tests and build. Browser run 47820751035 stopped on a literal text expectation mismatch after rendering the weighted fit (slope 0.352469, reduced chi-square 0.743336). Correct assertion to require the actual independent absolute uncertainty and non-rescaling warnings; add actual spectroscopy, statistics and projects screenshots. New exact-head verification required.

## Production and audit status
PR #24 merged at f6a24de8443a265fb7906bba5e296e8ce7d82352; pre-merge workflow 47821233958 and main workflow 47821863955 succeeded (337/337 tests, browser/PWA and Pages deployment). Production screenshot artifact 16060787518 inspected; Pages artifact 16061675068 used for independent numerical checks. The D implementation is deployed, not independently scientifically accepted. See PHASE_D_AUDIT.md for measured evidence, plot-axis and viewport persistence corrections and remaining gates. No Phase E release authorized.

## Follow-up validation candidate (2026-12-08)
- Shared educational model plots no longer expose the saved-simulation comparison button. Actual experimental reference/baseline processing and project-data overlays remain.
- Optional backward-compatible workspace fields record the active dataset and secondary statistics/map settings at explicit save/export. The last applied plot and last completed fit settings are saved; pending imports and unapplied fit/plot edits must be re-entered. Reopen never certifies previous numerical results.
- Rotation series helper exports signed current-density values aligned to a common corrected potential, with exact or adjacent-source-line linear interpolation, maximum bracket width, source hashes, recipes, intervals, units and reference/normalization labels. No extrapolation or silent sorting.
- EIS now offers a separate finite-window joint linear RC consistency diagnostic; no automatic pass/fail, model-order selection, or claim of complete Lin-KK validation. Real spectra and physical-device benchmarks remain necessary.
- Scientific references and analytical checks are documented in SCIENTIFIC_BENCHMARKS.md. No independent human reviewer or real-instrument acceptance is implied.
