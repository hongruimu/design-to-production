# Slice 2 Workflow Entrypoint Evidence

> Historical slice evidence. The blocker recorded below was resolved by the final token-backed run on 2026-08-27. See `final-acceptance.md` for the accepted state.

## Completed Scope

- Added Experiment 02 workflow support in `packages/delivery-runner/src/experiment-02-generalization.ts`.
- Added root workflow entrypoint `run-experiment-02-workflow.mjs`.
- Added `npm run workflow:experiment-02` as the operator-facing command.
- Added delivery-runner tests covering placeholder blocking, missing-token non-acceptance, token-ready `figma-api` preflight, Experiment 02 path isolation, and npm script registration.
- Added Figma URL/file key/node id consistency validation.
- Added desktop/mobile responsive target planning and a responsive report contract with horizontal-overflow evidence.
- Updated the token-backed workflow to capture configured responsive screenshots while the generated preview server is running.
- Added adaptive Figma baseline render scaling for long frames and recorded the chosen scale in source metadata.
- Added bounded retry handling for transient Figma image-render 5xx responses while leaving non-5xx failures immediate.
- Updated the browser capture path to reuse the provider baseline scale for pixel-compatible visual comparison.
- Wrote current placeholder evaluation evidence to `examples/experiment-02-generalization-challenge/artifacts/generalization/evaluation.json`.

## Current Behavior

- Invalid or placeholder source registration returns `status: blocked` and cannot run source ingest.
- Selected source without `FIGMA_ACCESS_TOKEN` returns `sourceMode: missing-token` and blocks final acceptance.
- Complete source registration with token is eligible to run the existing `runLocalDeliveryWorkflow` path with `source.mode: figma-api` even while viewport confirmation remains an explicit final-acceptance blocker.
- Experiment 02 artifact and generated-project paths are isolated under `examples/experiment-02-generalization-challenge/` and do not point at Experiment 01.
- Responsive evidence is written to `artifacts/responsive/report.json`; the desktop target remains the primary Figma visual baseline and the mobile target records runtime screenshot and horizontal-overflow status.
- The selected Landwind frame is `1440x5344`; its primary PNG baseline now requests render scale `0.5` instead of the failing default-scale export.

## Verification

- `node --test --experimental-strip-types packages/delivery-runner/test/experiment-02-generalization.test.ts`
  - Result: passed; 10 tests passed.
- `npm --prefix packages/delivery-runner test`
  - Result: passed; 53 tests passed.
- `npm --prefix packages/source-adapters test`
  - Result: passed; 11 tests passed.
- `node --experimental-strip-types ./run-experiment-02-workflow.mjs`
  - Result: expected blocked exit because the selected source requires an operator-provided token and viewport confirmation.
  - Evidence: `examples/experiment-02-generalization-challenge/artifacts/generalization/evaluation.json`.
- `npm run baseline:experiment-01`
  - Result: passed; Experiment 01 baseline remains intact.
- `openspec validate add-experiment-02-generalization-challenge --strict`
  - Result: passed.
- `./node_modules/.bin/agent-fabric verify --target .`
  - Result: passed.

## Blocker At Slice Completion

The operator must run the workflow with a local Figma token before first-pass source ingest, generated output, desktop diff, responsive screenshots, comparison, and taxonomy evidence can be accepted.

## Resolution

The operator completed the token-backed workflow. The final evidence records `sourceMode: figma-api`, successful build and browser rendering, desktop and mobile screenshots, `42 / 42` exported assets, a `0.009114063539587491` desktop mismatch ratio, no blockers, and a `stop-and-archive` decision. This section remains as historical evidence of the workflow-entrypoint stage.
