# Design: add-typography-stabilization-probe-mode

## Overview

Add exactly one deterministic candidate intervention mode to the governed probe runner: `typography-stabilization-probe`. This is a probe-only execution seam. It creates isolated candidate evidence for the active probe batch and must not alter default `project-generator` behavior.

## Boundary

- Write scope: `packages/delivery-runner/**`, root probe runner script only if needed, OpenSpec/GSD artifacts.
- Protected scope: `packages/project-generator/**`, accepted evidence, accepted generated source, baseline manifests, promoted specs.
- Artifact scope: `artifacts/governed-probes/run-first-governed-capability-discovery-probe-batch/typography-stabilization/**`.

## Intervention Strategy

The first implementation should use the smallest deterministic typography-only source intervention available in the generated project:

1. Locate a generated global stylesheet or equivalent typography surface inside `generatedProjectRoot`.
2. Append or update a clearly scoped probe block that affects typography rendering only, such as font smoothing, text rendering, or line-height stabilization.
3. Refuse to run if the expected generated source file is missing, outside the generated root, or would require non-typography edits.
4. Record changed files and source diff classification as `expected-capability-drift`.

This intervention is intentionally not a production generator capability. It is an isolated candidate probe used to determine whether Typography deserves implementation work.

## Report Semantics

- `intervention.applied`: `true` only when the typography source change was made inside `generatedProjectRoot`.
- `sourceDiffClassification.status`: `expected-capability-drift` for successful typography-only source changes.
- `allowedClaims`: candidate probe evidence collected, Typography candidate can be considered in ranking if visual evidence exists.
- `forbiddenClaims`: capability selected, implementation complete, default generator behavior improved, stable mismatch reduction, baseline replacement, promotion.

## Verification Strategy

- Add targeted tests before implementation.
- Verify unsupported Layout/Responsive modes still fail closed.
- Verify the typography probe refuses unsafe paths and missing typography targets.
- Run `npm run probe:governed` against the Typography candidate manifest from the active probe batch.
- If local server/browser execution is blocked by sandbox permissions, report the exact command for the user or request the necessary local execution permission.

## Risks

- **Risk:** A broad CSS change creates unrelated semantic drift.
  - **Mitigation:** keep the source edit scoped and classify only typography drift; block if broader files must change.
- **Risk:** Probe success is mistaken for implementation success.
  - **Mitigation:** report allowed/forbidden claims and keep probe evidence separate from accepted baselines and default generator output.
- **Risk:** Visual evidence is skipped because unit tests pass.
  - **Mitigation:** keep Visual Diff Hard Gate mandatory for any candidate-ranking claim.
