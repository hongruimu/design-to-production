# Summary: experiment-03-provider-source-preparation-workflow

## Outcome

- Status: ready-to-archive
- Work mode: `not-applicable` for generator capability governance
- Decision: Experiment 03 provider source preparation workflow is implemented and provider-backed source artifacts are prepared
- Provider/source fetch: completed by user-run token-backed command
- Generated output: none
- Accepted artifact writes: none
- `packages/project-generator/**` business-code changes: none

## Completed

- Updated `run-experiment-03-workflow.mjs` from placeholder-only preflight to a source-preparation workflow.
- Added contract validation for Experiment 03 page coverage, source node coverage, viewport target coverage, numeric visual thresholds, and unresolved placeholders.
- Added provider-refresh behavior that requires `FIGMA_ACCESS_TOKEN`, fetches Figma selected node metadata, renders configured source nodes at a configurable scale, and writes a source-preparation report when it succeeds.
- Added reuse/status behavior that validates local source-preparation reports and referenced artifact hashes without calling Figma.
- Verified the user-run provider-refresh output succeeded with `status: source-prepared`, `readyForSourceConsumption: true`, and no blockers.
- Verified post-provider `workflow:experiment-03` and `workflow:experiment-03:reuse-source` both pass.

## Evidence

- Source preparation report: `examples/experiment-03-synkra/artifacts/source-preparation-report.json`
- Provider refresh log: `.planning/phases/experiment-03-provider-source-preparation-workflow/experiment-03-provider-refresh-user.log`
- Reuse validation log: `.planning/phases/experiment-03-provider-source-preparation-workflow/experiment-03-reuse-source-after-provider.log`
- Status validation log: `.planning/phases/experiment-03-provider-source-preparation-workflow/experiment-03-status-after-provider.log`

## Allowed Claims

- Experiment 03 source-preparation workflow exists.
- Experiment 03 provider-backed source artifacts are prepared for the configured source contract.
- Existing source artifacts can be validated without a Figma token through `workflow:experiment-03:reuse-source`.

## Forbidden Claims

- Experiment 03 generated output exists or is visually accurate.
- Experiment 03 Visual Diff Hard Gate passed.
- Accepted baselines exist or were replaced.
- Design System extraction is complete.
- Any generator capability improved, reached stable mismatch reduction, or was promoted.

## Next Safe Action

Archive this change, then create a separate Experiment 03 source-consumption or Design IR generation change. That next change may consume the prepared source artifacts but still must not claim visual acceptance until generated browser screenshots and visual diffs exist.
