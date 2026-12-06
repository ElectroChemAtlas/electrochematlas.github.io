# Scientific and software audit — v0.5
Scope: preserve 79 articles, 80 tools, 20 reaction modules, 50 teaching protocols, 15 paths and PWA; add research workflows without changing their scientific review status.

| Area | Verification evidence | Limit |
| --- | --- | --- |
| All 80 model defaults | Existing quality and numerical tests; finite outputs, math and symbol tables | Does not establish validity at all parameter combinations |
| 20 reaction modules | Existing atom, charge, surface-site balance tests | Formal pathways are not proof of actual elementary mechanism |
| CV | https://doi.org/10.1021/acs.jchemed.7b00361 and https://goldbook.iupac.org/terms/view/09143 | Reversible equal-diffusivity boundary model; simple additive charging |
| RDE and RRDE | https://goldbook.iupac.org/terms/view/09140 and https://doi.org/10.1515/pac-2018-0109 | Levich idealization; RRDE detector specificity, peroxide loss and O₂ recycling need controls |
| EIS | https://doi.org/10.1021/acsmeasuresciau.2c00070 | Single ideal circuit, equal absolute weighting, bounded search; no automatic physical inference |
| Advanced analysis | Synthetic benchmark tests and invalid-input rejection | No calibration, certified metrology, covariance, or universal fitting method |
| All 79 articles | Existing catalog/link/review markers and new selected topic-specific source links | Independent claim-by-claim expert review remains open |
| PWA and graphics | Browser regression on hosted/root/project and offline routes | Physical iOS/Android and other browser engines still require testing |

New references were matched to publisher/IUPAC pages. No claim is made that every historical reference has been re-read in full or all assertions verified. The website is an educational tool, not an authorized SOP or a validated commercial instrument package. Report scientific issues through repository review; retain the raw data and reproduce results before changing a review status.

The public /audit/ review register lists every current article and model, with source-assignment state and the explicit independent-review status. Additional targeted source checks: IUPAC Cottrell and double-layer terminology, 2024 Tafel diagnostics (10.1021/acsenergylett.4c00266), oxygen/peroxide thermodynamics (10.1021/acscatal.5c08411), and planar/nanostructured electrocatalysis (10.1021/acs.chemrev.4c00133). The existing ORR acid standard-state values 1.229, 0.695 and 1.763 V are internally electron-weighted consistent. The Tafel model now explicitly explains mA-to-A conversion; the iR example identifies >100% as overcompensation, not a recommended setting. All reviewed references are assigned as supporting reading, not certification of every claim.

## v0.7.1 candidate — first stabilization increment (2026-12-06)

- Baseline main commit: `d68856554d7865ed8a120b7207598ecdf6f8106a`. Historical workflow 47664049575 reports success at that commit. At inspection only main was listed; the specified stable branch and formal releases were not found. No protection or immutability is claimed.
- Research workspace CSV now uses round-trip decimal serialization of finite JavaScript numbers, including signed zero; it no longer truncates to 12 significant digits. This preserves parsed numeric values, not the original textual formatting or precision beyond binary64. Original imported text remains in the JSON report.
- RRDE batch validity now applies the same absolute numerical denominator guard (D + R/N > 10⁻¹² mA, D = −I_disk, R = I_ring) as the core calculation. Below-guard rows are marked invalid individually; no new detection limit or calibration is implied. Other signed-current and two-product checks remain unchanged. Core single-point out-of-model ratios remain visible.
- Added regression cases for exact CSV numeric round-trip, mixed valid/near-zero RRDE samples, all-rejected RRDE input, and signed Cottrell slope rejection. No new scientific equations or references are claimed. CI and full scientific review pending. This increment is not a complete v0.7.1 audit or release.

### Second candidate increment — optical and X-ray geometry / plotting ranges
Source-level review: ATR-SEIRAS was drawn with a thick separate electrode and a reflection point below it; external IR reflection omitted the optical window and thin electrolyte layer; transmission XAS used a shared solution-only beam path that missed the electrode. Original schematic SVGs now explicitly represent the prism-supported metal film, external thin-layer reflection (with distinct PM-IRRAS polarization label), and an XAS transmission path intersecting the absorbing electrode. Geometry is conceptual, not a ray trace; omissions are labeled. Supporting literature: https://doi.org/10.1039/D3CS00734K (optical spectroscopy retrospective), https://doi.org/10.1246/bcsj.70.2861 (Osawa SEIRAS), https://doi.org/10.1038/s41467-025-57563-6 (in situ/operando best practices and XAS transmission). The existing method reference assignments include the retrospective and best practices. No full independent review is claimed.
Plot controls reject nonfinite spans and ranges that collapse after logarithmic transformation rather than generating invalid SVG coordinates. Added source-level geometry and range regression tests. Visual inspection of rendered pages, other characterization schematics, and full export audit remain outstanding. Candidate CI pending.

Follow-up: fixed SERS ray endpoint to intersect the illustrated nanostructure; retained a light scientific plate for instrument diagrams in both themes to avoid light labels on light fixed material fills. Chromium captures mobile dark-theme views and checks the foreground color. CI now retains browser screenshots as an Actions artifact for visual review. This does not constitute a visual review until the images have been opened and inspected.
