# Tasks: experiment-03-provider-source-preparation-workflow

## Change Guardrails

- [x] Source-of-truth ownership is unchanged or explicitly updated.
- [x] This change does not create a second interpretation of the same fact.
- [x] Forbidden behavior has tests, evidence gates, or explicit N/A reasons.
- [x] Affected templates, policies, docs, and current project replay were checked when relevant.
- [x] Completion claims are backed by fresh verification evidence.
- [x] Visual Diff Hard Gate is classified as not-applicable because this change is source-preparation-only and does not change generated browser output.
- [x] Issue analysis governance is applied because this change affects workflow routing and Experiment 03 source evidence sufficiency.

## Characterize

- [x] Read archived Experiment 03 prework change and main Experiment 03 spec.
- [x] Read `examples/experiment-03-synkra/experiment.json` and verify source/page/viewport/visual target consistency.
- [x] Read existing Experiment 01/02 workflow patterns and Figma source artifact conventions.
- [x] Identify whether existing source-adapter APIs can prepare multi-node Experiment 03 artifacts without package changes.

## Select

- [x] Select the smallest source-preparation-only implementation path.
- [x] Reject direct page generation and visual diff acceptance in this change.
- [x] Reject accepted baseline writes in this change.
- [x] If package TypeScript changes are needed, select focused module files instead of expanding `index.ts`.

## Contract

- [x] Define provider-refresh behavior for Experiment 03.
- [x] Define reuse-source validation behavior for Experiment 03.
- [x] Define source preparation report schema and artifact paths.
- [x] Define credential handling and token redaction behavior.
- [x] Define allowed and forbidden claims.

## Implementation

- [x] Update `run-experiment-03-workflow.mjs` to consume the completed Experiment 03 source contract.
- [x] Implement provider-refresh source preparation or a safe call into existing source-adapter/delivery APIs.
- [x] Implement reuse-source validation for existing Experiment 03 source artifacts.
- [x] Write source preparation reports and command evidence under Experiment 03 artifact paths.
- [x] Preserve root command compatibility for `workflow:experiment-03`, `workflow:experiment-03:provider-refresh`, and `workflow:experiment-03:reuse-source`.
- [x] Keep `packages/project-generator/**`, generated output, and accepted baselines unchanged.

## Verification

- [x] Run `npm run workflow:experiment-03`.
- [x] Run `npm run workflow:experiment-03:reuse-source`.
- [x] Provide the exact `FIGMA_ACCESS_TOKEN` command for the user to run for `npm run workflow:experiment-03:provider-refresh` if credentials are required.
- [x] Inspect token-backed provider-refresh output supplied by the user and record result in GSD verification artifacts.
- [x] Run `npx openspec validate experiment-03-provider-source-preparation-workflow --strict`.
- [x] Run `npx openspec validate --all --strict`.
- [x] Run `npx agent-fabric doctor --target .`.
- [x] Run `npx agent-fabric generate --target . --runtime all --check`.
- [x] Run `git diff --check`.
- [x] Verify no `packages/project-generator/**` files changed.
- [x] Verify no accepted baselines changed.

## Architecture Drift Check

- [x] Confirm Experiment 03 remains Design System + multi-page source preparation, not a generator capability change.
- [x] Confirm source artifacts are not treated as accepted visual baselines.
- [x] Confirm generated output and Visual Diff Hard Gate are deferred to a later output-affecting change.
- [x] Confirm no workflow claim says Experiment 03 is visually accurate or generated successfully.
