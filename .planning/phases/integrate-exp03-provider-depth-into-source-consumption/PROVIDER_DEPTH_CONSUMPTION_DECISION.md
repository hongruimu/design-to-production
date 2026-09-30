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

- Status: provider-depth contract helpers and source-consumption decision helpers are implemented in package code.
- Token-backed commands remain user-run and secret-safe; no raw provider JSON is committed.

## Prove

- `npm run workflow:experiment-03:consume-source` refreshed the deterministic source-consumption report without generating pages.
- `examples/experiment-03-synkra/artifacts/design-ir/provider-depth-consumption-decision.json` records the machine-readable decision.
- Full command evidence and protected-scope checks are recorded in `VERIFICATION.md`.

## Before/After Metrics

- Before: 110 total sections, 7 source-backed, 103 fallback-backed, 14 text DOM facts, 28 component-recognition facts, 14 action facts, 0 asset classifications, 21 provider-blocked findings, 54 still-unavailable findings, 0 unsupported, 0 unrecoverable, and 0 unclassified provider-depth findings.
- After provider-depth helper consumption: 20 provider-depth-backed sections, 27 source-backed sections, 83 fallback-backed sections, 854 recovered descendants, 180 text descendants, 194 text DOM facts, 244 component-recognition facts, 34 action facts, 4 asset classifications, 1 provider-blocked finding, 34 still-unavailable findings, 0 unsupported, 0 unrecoverable, and 0 unclassified provider-depth findings.
- Interpretation: the after metrics describe source-consumption evidence readiness for downstream planning only; they do not claim generated output changes, visual mismatch improvement, or raster fallback retirement.

## Family Readiness

- Header: not covered by archived provider-depth evidence.
- Footer: not covered by archived provider-depth evidence.
- Hero: ready; 3 provider-depth-backed sections, 258 recovered descendants, 61 text descendants, 3 action facts, 51 component facts, and 1 asset fact.
- Feature: ready; 1 provider-depth-backed section, 103 recovered descendants, 32 text descendants, 1 action fact, 23 component facts, and 3 asset facts.
- CTA: ready; 3 provider-depth-backed sections, 102 recovered descendants, 21 text descendants, 3 action facts, and 16 component facts.
- FAQ: ready; 3 provider-depth-backed sections, 153 recovered descendants, 27 text descendants, 3 action facts, and 36 component facts.
- Repeated content: ready; 4 provider-depth-backed sections, 61 recovered descendants, 12 text descendants, 4 action facts, and 24 component facts.
- Other: ready but not selected as a bounded semantic family candidate.

## Final Decision

- Decision: `go-generator-slice`
- Bounded downstream slice candidate: `hero`
- Rationale: archived provider-depth evidence is available, deterministic, secret-free, and sufficient for source-consumption helpers to identify Hero as a bounded family with provider-depth-backed child, text, component, layout-depth, provenance, and confidence evidence. Header and Footer are not selected because the archived provider-depth set does not cover those families.
- Required next gate: any downstream Hero generator slice must run its own Visual Diff Hard Gate and source-drift classification before making output, mismatch, promotion, baseline, or global-improvement claims.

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
