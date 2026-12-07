# Phase D production quality audit — 7 December 2026

Audited commit: `f6a24de8443a265fb7906bba5e296e8ce7d82352` (merged PR #24). Production workflow 47821863955 passed syntax, 337 numerical tests, build, root/project responsive and offline browser regressions, PWA and GitHub Pages deployment. Retrieved deployed Pages artifact 16061675068 and exact-head screenshot artifact 16060787518. Reviewed actual weighted fit, mobile dark Tafel fit, spectroscopy, independent replicate statistics, project and import panels. Direct independent public-URL retrieval was unavailable, so live rendering is not independently claimed.

## Independent numerical checks on exact production bundle

| Check | Result | Scope |
|---|---|---|
| Noisy RC impedance | Rs=12.04150 Ω (true 12); Rct=124.97414 Ω (true 125); C=180.030 µF (true 180); converged, covariance available; errors <0.35% | Deterministic bounded perturbations, 61 frequencies, one well-conditioned synthetic model, not broad instrument validation |
| Noisy Gaussian | Height .0800452 (true .08); center 1980.00211 (true 1980); FWHM 13.99137 (true 14); converged | 201 samples; one fixed seed; not multipeak or modality-specific validation |
| Known-sigma regression | slope 2; SE sqrt(.5); slope/intercept covariance −.5 | Analytic three-point benchmark; covariance not scaled by zero residual |
| Original bytes + signed integral | UTF-8 BOM/CRLF original bytes reproduced after verified project reopening; −0.006 C | Immutable source and replay, not all project schemas |
| 50k rows | ~0.53 s import and ~0.57 s median-101 in this Node runtime, 767275 bytes | Representative 2-column trace; not browser/UI/device or worst-case 64-column test |

## Findings and corrective increment

1. **D3 scientific presentation:** the figure renderer rounded every transformed axis label to four significant figures, giving identical tick labels for narrow high-offset spectral or potential ranges. Use adaptive distinct tick formatting, reject non-resolvable numerical domains rather than misleading labels; add tests. Long arbitrary axis labels still need device/stress review.
2. **D3/D7 reproducibility:** plot navigation mutated only the rendered figure; exported project and report used pre-navigation settings. Persist physical display limits back into the existing plot configuration and fields (including reverse/log conversion); zoom both axes for equal aspect. Keep secondary incompatible panels autoscaled and explicitly label the scope. Browser regression verifies saved limits in JSON and local reopen.
3. **D4/D5 numerical evidence:** extend noisy synthetic benchmark coverage with independently computed RC model and Gaussian peak fixtures. This is not a substitute for independent scientific validation.
4. **Visual observations:** fit/observation distinction and residual warning are improved; actual mobile labels remain small in dense forms. Sticky navigation overlapped some full-panel screenshot captures; future captures should suppress sticky header. Method-specific mobile task density and physical-device accessibility audit are deferred.
5. **Scope:** no independent validation of instrument export versions, advanced kinetics, quantitative EXAFS, XPS doublet constraints, multi-trace publication styling, uncertainty coverage, complete secondary-analysis replay, storage quotas or full worst-case performance. See PHASE_D_STATUS.md. All D0–D7 deployed as bounded implementations, not fully accepted against original master requirements. Phase E production integration must not be inferred as authorized.

New corrective changes require exact-head CI and representative screenshot inspection before merge. Existing version and licensing retained; no release or deployment in this branch.
