# Tasks: add-experiment-03-synkra-design-system-multipage

## Change Guardrails

- [x] Source-of-truth ownership is unchanged or explicitly updated.
- [x] This change does not create a second interpretation of the same fact.
- [x] Forbidden behavior has tests, evidence gates, or explicit N/A reasons.
- [x] Affected templates, policies, docs, and current project replay were checked when relevant.
- [x] Completion claims are backed by fresh verification evidence.
- [x] Visual Diff Hard Gate is classified as not-applicable for initialization/prework; future Experiment 03 generated output requires it.
- [x] Issue analysis governance is applied because this change changes workflow routing from Font Metrics long-tail work to Experiment 03.

## Characterize

- [x] Read Experiment 01/02 specs, examples, scripts, and evidence conventions.
- [x] Read architecture docs for Design IR, project-generator, delivery-runner, and verification-loop.
- [x] Identify all Synkra provider fields that must stay placeholder until the user provides them.
- [x] Identify which parts of Experiment 03 are prework versus future output-affecting implementation.

## Select

- [x] Select the minimal Experiment 03 onboarding scope.
- [x] Reject guessing Figma URL/fileKey/nodeId/page ids.
- [x] Reject implementing generator changes during prework.
- [x] Reject accepted baseline creation without source and visual evidence.

## Contract

- [x] Define Experiment 03 source placeholder contract.
- [x] Define Design System + multi-page acceptance gates.
- [x] Define future user-token command boundary.
- [x] Define allowed and forbidden claims.
- [x] Add OpenSpec delta spec for Experiment 03.

## Implementation

- [x] Add Experiment 03 placeholder example structure if needed.
- [x] Add or plan workflow entrypoint/scripts if needed.
- [x] Keep `packages/project-generator/**` unchanged unless split into a separate generator capability change.
- [x] Keep generated output and accepted baseline artifacts unchanged during initialization.

## Verification

- [x] Run `npx openspec validate add-experiment-03-synkra-design-system-multipage --strict`.
- [x] Run `npx openspec validate --all --strict`.
- [x] Run `npx agent-fabric doctor --target .`.
- [x] Run `npx agent-fabric generate --target . --runtime all --check`.
- [x] Run `git diff --check`.
- [x] Verify no `packages/**` business code changed.
- [x] Verify no accepted evidence or generated output changed.

## Architecture Drift Check

- [x] Confirm the result aligns with the three-experiment roadmap: Experiment 01 Simple Light, Experiment 02 Landwind, Experiment 03 Synkra.
- [x] Confirm the result preserves Design System + multi-page as Experiment 03's primary purpose.
- [x] Confirm no generator capability, baseline replacement, or mismatch-improvement claim is made.
- [x] Confirm next work is concrete and mode-specific.
