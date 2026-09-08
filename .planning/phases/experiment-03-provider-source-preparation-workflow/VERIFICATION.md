# Verification: experiment-03-provider-source-preparation-workflow

## Work Mode

- Mode: `not-applicable` for generator capability governance.
- Reason: this phase implements source preparation workflow behavior only; it does not modify `packages/project-generator/**`, generated output, accepted baselines, or capability promotion state.
- Output-affecting status: no generated page output changed.
- Visual Diff Hard Gate: not applicable for this source-preparation-only phase; required for later Experiment 03 generated output.

## Issue Analysis

Problem: Experiment 03 source contract was complete, but workflow execution stopped at `workflow-not-implemented`.
Problem Type: Workflow Gap + Evidence Gap.
Affected Gate: Source Completeness Gate, Workflow Routing Gate, Archive Gate.
Evidence Observed: `experiment.json` has no unresolved placeholders, but previous workflow had no provider-refresh or reuse-source source preparation behavior.
Decision: implement a source-preparation-only workflow that fails closed without credentials or source artifacts, and requires token-backed provider evidence before completion.
Verification Evidence: local no-token/status/reuse checks, user-run provider-refresh success, and post-provider reuse/status success recorded below.
Allowed Claims: Experiment 03 source preparation workflow exists and provider-backed source artifacts are prepared for the configured source contract.
Forbidden Claims: Experiment 03 generated output exists, visual diff passed, accepted baselines changed, generator capability improved, or stable mismatch was reduced.

## Commands

| Command | Status | Evidence |
| --- | --- | --- |
| `node --check run-experiment-03-workflow.mjs` | passed | Syntax check passed during implementation. |
| `npm run workflow:experiment-03` before provider artifacts | passed | Exit `1`, status `source-artifacts-required`; log `.planning/phases/experiment-03-provider-source-preparation-workflow/experiment-03-status.log`. |
| `npm run workflow:experiment-03:reuse-source` before provider artifacts | passed | Exit `1`, status `source-artifacts-required`; log `.planning/phases/experiment-03-provider-source-preparation-workflow/experiment-03-reuse-source.log`. |
| `npm run workflow:experiment-03:provider-refresh` without token | passed | Exit `1`, status `provider-credentials-required`; log `.planning/phases/experiment-03-provider-source-preparation-workflow/experiment-03-provider-refresh-no-token.log`. |
| `EXPERIMENT_03_RUN_ID=exp03-provider-source-user npm run workflow:experiment-03:provider-refresh` | passed | User-run token-backed command exit `0`, status `source-prepared`, blockers `[]`; copied log `.planning/phases/experiment-03-provider-source-preparation-workflow/experiment-03-provider-refresh-user.log`. |
| `npm run workflow:experiment-03:reuse-source` after provider artifacts | passed | Exit `0`, status `source-prepared`, `readyForSourceConsumption: true`; log `.planning/phases/experiment-03-provider-source-preparation-workflow/experiment-03-reuse-source-after-provider.log`. |
| `npm run workflow:experiment-03` after provider artifacts | passed | Exit `0`, status `source-prepared`, `readyForSourceConsumption: true`; log `.planning/phases/experiment-03-provider-source-preparation-workflow/experiment-03-status-after-provider.log`. |

## Source Preparation Report

- Report: `examples/experiment-03-synkra/artifacts/source-preparation-report.json`
- Status: `source-prepared`
- Provider attempted: `true`
- Blockers: `[]`
- Warnings: `[]`
- Page count: `7`
- Source node id count: `14`
- Visual target count: `7`
- Visual viewport target count: `14`
- Design-system source frame count: `5`
- Exported node asset count: `19`
- Failed exported asset count: `0`

## Current Gate Results

- Source Contract Gate: passed; no unresolved placeholders remain in `experiment.json`.
- Provider Source Gate: passed from user-run token-backed provider-refresh.
- Reuse Source Gate: passed after provider artifacts were written.
- Source Preparation Gate: passed for the configured Experiment 03 source contract.
- Visual Diff Hard Gate: not applicable for this source-preparation-only phase.
- Archive Gate: ready after OpenSpec/Fabric validations pass.

## Protected Scope Checks

- `packages/project-generator/**`: unchanged.
- Generated output: unchanged.
- Accepted baselines: unchanged.
- Source artifacts are provider evidence only; they are not accepted baselines.
