# Slice 1 Baseline Manifest Evidence

## Completed Scope

- Added `VisualRefinementBaselineManifest` contract in `packages/delivery-runner`.
- Added `experiment01RegressionBaselineManifest` with the accepted Experiment 01 token-backed gates.
- Exported the manifest from the delivery-runner package entrypoint.
- Added tests covering accepted baseline gate values and artifact policy expectations.
- Added project documentation for the Experiment 01 regression baseline, artifact policy, baseline update protocol, and Experiment 02 handoff.

## Verification

- `cd packages/delivery-runner && npm test -- test/visual-refinement-baseline.test.ts`
  - Result: passed, 2/2 tests.
- `cd packages/delivery-runner && npm test`
  - Result: passed, 32/32 tests.
- `openspec validate stabilize-experiment-01-regression-baseline --strict`
  - Result: passed.
- `./node_modules/.bin/agent-fabric verify --target .`
  - Result: passed.
