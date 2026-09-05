# Tasks: add-region-level-residual-attribution-evidence

## Change Guardrails

- [x] Source-of-truth ownership is unchanged or explicitly updated.
- [x] This change does not create a second interpretation of the same fact.
- [x] Forbidden behavior has a test, or an explicit N/A reason is recorded.
- [x] Affected templates, policies, docs, and current project replay were checked when relevant.
- [x] Completion claims are backed by fresh verification evidence.
- [x] Visual diff hard gate is classified as not-applicable with a reason.
- [x] Issue analysis governance is applied because this addresses evidence sufficiency and capability selection gates.

## Characterize

- [x] Inventory existing visual artifact inputs needed for region attribution: target screenshot, generated screenshot, visual diff report, Design IR, bounds source, viewport, render scale, threshold, command, timestamp, and artifact identity.
- [x] Determine whether current Design IR supports section-level and component-level bounds mapping.
- [x] Record missing or ambiguous bounds as `unclassified` inputs rather than assuming capability ownership.

## Select

- [x] Confirm the smallest implementation slice is derived report generation from existing artifacts, not generated-output mutation.
- [x] Decide whether the first slice belongs in `packages/verification-loop/**`, `packages/delivery-runner/**`, or a split between visual analysis and workflow projection.
- [x] Reject direct Layout Stack or generator capability implementation in this change.

## Contract

- [x] Define the region/component residual attribution report schema.
- [x] Define confidence, candidate hint, and `unclassified` semantics.
- [x] Preserve compatibility with existing full-page visual reports and thresholds.

## Implementation

- [x] Add focused evidence tooling modules without expanding package `index.ts` unnecessarily.
- [x] Generate derived attribution reports only under candidate/phase artifact paths.
- [x] Do not modify generated project source, generated screenshots, accepted screenshots, accepted evidence, or accepted baselines.

## Verification

- [x] Add or update focused tests for region mapping, scale handling, missing bounds, and `unclassified` behavior.
- [x] Run the relevant package tests for the touched package.
- [x] Run `npx openspec validate add-region-level-residual-attribution-evidence --strict`.
- [x] Run `npx agent-fabric doctor --target .`.
- [x] Run `npx agent-fabric generate --target . --runtime all --check`.
- [x] Run `git diff --check`.

## Architecture Drift Check

- [x] Confirm the evidence report feeds capability selection without selecting, implementing, promoting, or replacing baselines.
- [x] Confirm OpenSpec facts, GSD artifacts, roadmap state, and Agent Fabric generated runtime files remain synchronized.
- [x] Confirm this change remains non-output and cannot satisfy any future generator implementation Visual Diff Hard Gate by itself.
