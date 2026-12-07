# ElectroChem Atlas v0.8.0 — release candidate

Status: release preparation; not yet merged or deployed under v0.8.0. Integrated baseline main commit: b8f94ad605469d513b2b8951bee3922f89c500a1 (PR #12 merged by maintainer; B1 PR #11 already merged). The historical stable/v0.7.1 snapshot remains unchanged.

## Scope
- Ideal FCC/BCC (111), (100), (110) and ideal HCP basal (0001): layer spacing versus conventional plane spacing, density, nearest-neighbor distance and ideal coordination. No relaxed or material-specific structure is inferred.
- Nine separate formal ORR/OER/HER/HOR pathways, each in acid and alkaline representations, with explicit species metadata, surface continuity, conserved sites, molecular SVG, cumulative stoichiometry and selected-state SVG export.
- Existing lessons, numerical models, protocols, navigation, standalone edition and PWA preserved. Formal pathways are not proof of a microscopic mechanism; independent scientific review remains pending.
- Synchronize runtime/footer, package, lock, citation and analysis JSON version to 0.8.0. Historical license grants remain unchanged.
- Improve visual review coverage and mobile readability (see candidate commits and audit).

## Release gates
Exact-head dependency, syntax, unit, build, Chromium and offline CI; inspect corrected desktop/mobile screenshots; maintainer approval, production workflow and public version verification. No independent review, formal tag, stable v0.8.0 snapshot or public deployment is claimed before verification. Further crystallography and broad material-library expansion remain deferred. B3 expansion precedes C/D/E.

---

## Historical v0.7.1 candidate notes (retained for traceability)
The following notes describe the pre-release state at the time they were written. v0.7.1 was subsequently merged and deployed via workflow 47697322723.

# ElectroChem Atlas v0.7.1 — release candidate notes

Status: candidate only; not merged, tagged, published or deployed. Baseline: v0.7.0, commit d68856554d7865ed8a120b7207598ecdf6f8106a. Draft PR #10. No stable branch or formal GitHub release was found at the start of this development sequence; do not imply otherwise.

## Changes
- RRDE: reject nonfinite/near-zero and out-of-model dataset rows without clipping; preserve raw single-point diagnostics; avoid invalid plot connections and CSV truncation.
- Cottrell and ordinary least squares: signed slopes, centered regression, consistent residuals and numerical guards.
- Plotting and export: finite domains, log gap handling, impedance frequency and signed complex values, original binary64 CSV precision.
- Characterization: revised original diagrams for all 15 profiles, legible instrument plates, visual label corrections.
- Scientific conventions: thermodynamic and reference-potential consistency, zero-absorber endpoint, stable surface-redox derivative with integer electron count, individual endpoint/selection checks for all 80 models and visible source assignments.
- Navigation: focused map links, reverse access to directed editorial relationships, comparison of 13 materials, 20 reactions and 15 methods (373 unique unordered within-category pairs).
- PWA: expanded offline comparison, navigation and complete static route precache coverage. Version metadata synchronized.

## Validation and release gates
Previous A4 candidate passed push and pull-request workflows. A5 failed on an ambiguous browser heading locator; the candidate corrects that defect. Check exact-head npm ci, check, test, build, Chromium browser and PWA results; inspect new screenshots at mobile and desktop widths; verify no content regression, then obtain maintainer approval before merging to main. Verify GitHub Pages deployment and public site version before calling v0.7.1 released. Safari, Firefox, physical-device behavior and independent scientific review remain unverified. Targeted reference checks are not a full claim-by-claim scientific review. See AUDIT.md and SCIENTIFIC_REVIEW.md.

Historical licensing grants and attribution are preserved. No institutional endorsement is implied. Teaching models and protocols are not independently validated research software or approved laboratory SOPs.

### Release candidate follow-up
The release-preparation candidate also exposed a focused knowledge-map initialization defect in Chromium. The caller now passes parsed URLSearchParams rather than the raw fragment; hosted and standalone focused-navigation regressions are included. Final browser/PWA status must be checked on the corrected head.

### Final visual review follow-up
The passing navigation candidate's screenshot archive revealed a transient contrast problem when switching the homepage to dark mode. Background colors now switch immediately with foreground text; browser regression checks card contrast immediately after switching. The reviewed final characterization diagrams, comparison layout and knowledge-map layout require no further blocking changes. Final CI and screenshot review must be repeated on the updated revision before publication.
