# Slice 4 Workflow Entrypoint And Handoff Evidence

## Completed Scope

- Added `runExperiment01RegressionBaseline(...)` to read an existing visual refinement evaluation and evaluate it against the Experiment 01 baseline manifest.
- Added top-level script `run-experiment-01-regression-baseline.mjs`.
- Registered root npm script `baseline:experiment-01`.
- The script prints machine-readable baseline result JSON.
- The script exits `0` when accepted evidence passes and exits non-zero when regression gates fail.
- The default command evaluates the latest committed Experiment 01 visual refinement evaluation.
- Passing output includes the Experiment 02 readiness handoff and does not create an Experiment 02 change automatically.

## Verification

- `npm run baseline:experiment-01`
  - Result: passed against current accepted evidence.
- `cd packages/delivery-runner && npm test -- test/visual-refinement-baseline.test.ts`
  - Result: passed, 11/11 tests.
- `cd packages/delivery-runner && npm test`
  - Result: passed, 41/41 tests.
- `openspec validate stabilize-experiment-01-regression-baseline --strict`
  - Result: passed.
- `./node_modules/.bin/agent-fabric verify --target .`
  - Result: passed.
