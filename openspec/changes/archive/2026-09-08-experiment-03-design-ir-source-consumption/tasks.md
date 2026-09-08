# Tasks: experiment-03-design-ir-source-consumption

## Change Guardrails

- [x] Source-of-truth ownership is unchanged or explicitly updated.
- [x] This change does not create a second interpretation of the same fact.
- [x] Forbidden behavior has tests, evidence gates, or explicit N/A reasons.
- [x] Affected templates, policies, docs, and current project replay were checked when relevant.
- [x] Completion claims are backed by fresh verification evidence.
- [x] Visual Diff Hard Gate is classified as not-applicable because this change does not generate browser output.
- [x] Issue analysis governance is applied because this change affects Design IR evidence sufficiency and workflow routing.

## Characterize

- [x] Read the archived source preparation change and Experiment 03 spec.
- [x] Validate `examples/experiment-03-synkra/artifacts/source-preparation-report.json` and referenced artifacts.
- [x] Inspect current `packages/design-understanding/**` Design IR creation behavior.
- [x] Identify which Design System evidence reports can be populated now and which must be `unclassified`.

## Select

- [x] Select the minimal source-consumption-only workflow slice.
- [x] Reject direct page generation and visual diff acceptance in this change.
- [x] Reject `packages/project-generator/**` changes in this change.
- [x] If package TypeScript changes are needed, select focused module files instead of expanding `index.ts`.

## Contract

- [x] Define Experiment 03 Design IR/source-consumption report schema.
- [x] Define Design System evidence report schemas for tokens, components, page templates, reuse audit, and `unclassified` findings.
- [x] Define fail-closed behavior for stale/missing source artifacts.
- [x] Define allowed and forbidden claims.

## Implementation

- [x] Add Experiment 03 source-consumption workflow behavior after source preparation is ready.
- [x] Generate or validate Experiment 03 Design IR artifacts for the seven configured routes.
- [x] Write Design System evidence reports to the paths declared in `experiment.json`.
- [x] Record explicit `unclassified` findings for incomplete token/component/template/responsive inference.
- [x] Keep `packages/project-generator/**`, generated output, and accepted baselines unchanged.

## Verification

- [x] Run `npm run workflow:experiment-03:reuse-source`.
- [x] Run the Experiment 03 Design IR/source-consumption command added by this change.
- [x] Verify source-consumption report covers all seven routes and 14 desktop/mobile source targets.
- [x] Verify Design System evidence reports exist and include statuses/blockers/unclassified findings.
- [x] Run `npx openspec validate experiment-03-design-ir-source-consumption --strict`.
- [x] Run `npx openspec validate --all --strict`.
- [x] Run `npx agent-fabric doctor --target .`.
- [x] Run `npx agent-fabric generate --target . --runtime all --check`.
- [x] Run `git diff --check`.
- [x] Verify no `packages/project-generator/**` files changed.
- [x] Verify no accepted baselines changed.

## Architecture Drift Check

- [x] Confirm Experiment 03 remains Design System + multi-page Design IR source consumption, not a generator capability change.
- [x] Confirm source/Design IR artifacts are not treated as accepted visual baselines.
- [x] Confirm generated output and Visual Diff Hard Gate are deferred to a later output-affecting change.
- [x] Confirm no workflow claim says Experiment 03 is visually accurate or generated successfully.
