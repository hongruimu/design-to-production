# Task 6.4 Provider-refresh Evidence

Date: 2026-08-28

Status: implementation and real provider verification complete.

## Implementation Verification

- `node --test --experimental-strip-types packages/delivery-runner/test/visual-refinement-experiment.test.ts packages/delivery-runner/test/experiment-candidate-update-eligibility.test.ts`
  - Result: 12 tests passed.
  - Verified Experiment 01 visual-refinement evaluation preserves the workflow evidence identity.
  - Verified internally consistent provider-refresh source drift remains update-eligible.
- `npm --prefix packages/delivery-runner test`
  - Result: 190 tests passed.
- Provider-refresh command tests verify missing credentials fail before network access, preparation does not persist the runtime token, provider failures do not fabricate evidence, and successful runs remain isolated candidates without automatic acceptance.

## Provider Access Diagnosis

- The first real attempts returned `403 Forbidden` because the supplied token had expired.
- Fresh token probes for both `/v1/files/{file_key}/nodes` endpoints returned complete Figma node data on 2026-08-28.
- No token value, authorization header, or token-bearing field was persisted in candidate evidence.

## Real Provider Runs

### Experiment 01

- Command: `EXPERIMENT_01_RUN_ID=verify-6.4-exp01-user-v3 npm run workflow:experiment-01:provider-refresh`
- Process exit code: `1` because the ordinary candidate comparison intentionally reports accepted source/generated-source identity drift.
- Workflow result: passed build, browser render, screenshot, visual diff, and terminal evaluation.
- Candidate root: `examples/experiment-01-cruip-simple-light/artifacts/candidates/verify-6.4-exp01-user-v3`
- Run manifest mode: `provider-refresh`.
- Provider source artifacts: node tree, baseline PNG, SVG, and 14 exported node assets.
- Run manifest artifact count: `27`.
- Candidate comparison: `failed` at the accepted `source` identity comparison, with generated-source drift also recorded.
- Update eligibility: `eligible`; all required report identities agree with the refreshed provider source.
- Visual mismatch ratio: `0.008882187661577817`, within the `0.01` product gate.

### Experiment 02

- Command: `EXPERIMENT_02_RUN_ID=verify-6.4-exp02-user-v2 npm run workflow:experiment-02:provider-refresh`
- Process exit code: `1` because the ordinary candidate comparison intentionally reports accepted source/generated-source identity drift.
- Workflow result: passed build, browser render, desktop/mobile screenshot capture, responsive evidence, visual diff, maintainability, and terminal evaluation.
- Candidate root: `examples/experiment-02-generalization-challenge/artifacts/candidates/verify-6.4-exp02-user-v2`
- Run manifest mode: `provider-refresh`.
- Provider source artifacts: node tree, baseline PNG, SVG, and exported node assets.
- Run manifest artifact count: `59`.
- Candidate comparison: `failed` at the accepted `source` identity comparison, with generated-source drift also recorded.
- Update eligibility: `eligible`; all required report identities agree with the refreshed provider source.

## Safety Checks

- Both runs wrote source and downstream evidence only beneath their ignored candidate roots.
- Neither run automatically updated or accepted a baseline.
- Secret-marker scans found no Figma token or authorization header in either candidate root.
- `git status --short -- examples/experiment-01-cruip-simple-light/evidence/accepted examples/experiment-02-generalization-challenge/evidence/accepted`
  - Result: no accepted-evidence changes.

The non-zero workflow exits represent expected comparison drift against the currently accepted baseline, not provider-fetch or workflow execution failures. Explicit baseline update remains a separate operator action.
