# Provider Depth Consumption Decision

## Characterize

- Work mode: `implementation-iteration` under D-GOV-01 through D-GOV-08.
- Current source-consumption baseline: 110 sections, 7 source-backed sections, 103 fallback-backed sections, 28 internal components, 14 internal text facts, 14 action labels, 0 internal asset classifications, and 75 internal-component semantic-unavailable findings.
- Provider instance/component recovery baseline: 35 recovered sections, 21 provider-blocked shallow instances, 54 still-unavailable provider-returned empty containers, and 0 unclassified findings.
- Archived provider-depth input baseline: 20/20 recovered nodes, 854 descendants, 180 text descendants, and 0 blockers.
- Archived family coverage: hero 3/3, feature 1/1, CTA 3/3, FAQ 3/3, repeated content 4/4, and other 6/6.

## Select

- Selected seam: source-adapter provider-depth evidence normalization plus design-understanding source-consumption metrics and decision helpers.
- Excluded seams: `packages/project-generator/**`, generated app output, screenshots, accepted baselines, visual thresholds, promotion readiness, and accepted baseline replacement.

## Contract

- Source-adapter evidence records file key, requested node id, recovered node id, family, recovery method, source mode, capture timestamp, artifact provenance, raw input locator metadata, metrics, and blockers.
- Missing or unusable provider-depth inputs produce first-class blockers: `provider-depth-artifact-missing`, `provider-depth-artifact-invalid`, `provider-access-required`, or `provider-depth-insufficient`.
- Design-understanding consumption keeps provider-depth semantic evidence separate from visual-region fallback evidence and generated output evidence.

## Compile

- Status: provider-depth contract helpers and tests are being compiled in package code.
- Token-backed commands remain user-run and secret-safe; no raw provider JSON is committed.

## Prove

- Verification is tracked in `VERIFICATION.md` after the final decision is selected.

## Before/After Metrics

- Before metrics are the baseline listed in Characterize.
- After metrics are intentionally unselected until Task 3 refreshes or evaluates source-consumption evidence.

## Family Readiness

- Family readiness is intentionally unselected until Task 3 evaluates provider-depth consumption evidence.

## Final Decision

- Decision: `unselected`
- Allowed final outcomes: `go-generator-slice`, `no-go-current-route`, or `provider-data-required`.

## Allowed Claims

- Provider-depth artifacts can be consumed by source-preparation/source-consumption evidence helpers.
- A later decision report can state whether Experiment 03 semantic source evidence materially improved, stayed blocked, or requires more provider data.

## Forbidden Claims

- Generated output changed.
- Raster fallback reduced.
- Visual mismatch improved.
- Stable mismatch reduction occurred.
- Generator promotion happened.
- Accepted baselines were replaced.
- Experiment 03 broadly passed.
- The global generator improved.

## Architecture Drift Checks

- `packages/project-generator/**` must remain unchanged.
- Generated app output must remain unchanged.
- Screenshots, accepted baselines, visual thresholds, visual diff reports, and accepted evidence must remain unchanged.
- Raw `/tmp/exp03-component-definitions.json` and `/tmp/exp03-direct-section-depth.json` must not be committed.
- Provider secrets must not appear in diffs, reports, or evidence files.
