# Contributing

Add a topic record in src/content.js with a unique descriptive ID, chapter, educational objective, physical picture, reproducible example, experimental control, interpretive limit and an explained knowledge check. Link existing topic and model IDs. Register any new source once in src/field.js and link it on the relevant page. Preserve existing route IDs so course links continue working.

For a new model, implement deterministic equations in src/science.js, document every input unit, add the field definitions and output interpretation in src/models.js, and test independent reference values in tests/science.test.mjs. Document explicit singularities, sign conventions, unsupported conditions and data provenance. Provide a numerical equivalent and CSV export for each plotted series.

Run the commands in README and the browser suite before merging. Check word wrapping, keyboard focus, a phone-sized viewport, print layout, dark mode and link validity. Keep all experimental data fictional or openly licensed, with provenance. Do not assign contributors or reviewers without their agreement.

Contributions to legacy licensed material must be compatible with the respective MIT (software) or CC BY 4.0 (educational content) license. New reserved material requires an explicit compatible contribution agreement and a documented scope/rights holder before publication; do not assume a repository-wide MIT or CC BY grant. Identify third-party materials, their permissions and attribution; do not contribute material you lack authority to license. See LICENSING.md.

## Scientific presentation standards
Use the shared article, figure, equation and simulator components. Each equation must define symbols, units and model limits; each schematic needs an accessible description and a caption distinguishing an idealization from evidence. Balance atoms, charge, electrons and surface sites in reaction steps. Register topic-specific source links only after verification, and keep independent review status explicit. Add numerical tests against independently calculated benchmarks and preserve existing route IDs. Include mobile and dark-mode checks. Keep specialized research cases separate from the general reaction modules.

## Rights and provenance
Before adding material, identify the actual rights holder, applicable license, any third-party source and any reserved scope. See RIGHTS.md. Do not remove historical copyright notices, imply institutional endorsement, or claim rights over scientific facts and ideas. Contributors should not submit material for which they lack the required rights.
