# Tasks: add-typography-stabilization-probe-mode

## Change Guardrails

- [x] Confirm this change is a probe intervention mode only and does not modify `packages/project-generator/**` default behavior.
- [x] Confirm accepted evidence, accepted generated source, baseline manifests, and promoted specs remain untouched.
- [x] Confirm the active probe batch consumes the result as candidate-ranking evidence only.
- [x] Confirm Visual Diff Hard Gate is required before any Typography ranking claim.
- [x] Apply issue-analysis governance to unsupported intervention mode, source drift attribution, and evidence sufficiency.

## Characterize

- [x] Inspect the Typography candidate manifest and current `unsupported-intervention-mode` report from `run-first-governed-capability-discovery-probe-batch`.
- [x] Identify the generated typography source file that can be modified inside the isolated generated project root.
- [x] Record kill criteria for missing source file, unsafe path, non-typography drift, dependency failure, or missing visual diff.

## Select

- [x] Select the smallest deterministic typography-only intervention.
- [x] Reject broad layout, asset, responsive, or component-structure edits for this change.
- [x] Confirm Layout Stack and Responsive Constraints modes remain unsupported.

## Contract

- [x] Update runner contract for `typography-stabilization-probe`.
- [x] Define report fields for applied intervention, changed files, source diff classification, allowed claims, and forbidden claims.
- [x] Validate OpenSpec with `openspec validate add-typography-stabilization-probe-mode --strict`.

## Implementation

- [x] Add focused delivery-runner module(s) for typography intervention dispatch; do not grow `index.ts`.
- [x] Add tests for successful typography intervention, unsafe/missing typography target, and unsupported mode preservation.
- [x] Implement deterministic typography-only source edit inside the generated project root.
- [x] Ensure probe reports classify successful source drift as expected typography capability drift.

## Verification

- [x] Run targeted governed probe runner tests.
- [x] Run full delivery-runner tests if implementation touches shared runner behavior.
- [x] Run `npm run probe:governed -- --manifest artifacts/governed-probes/run-first-governed-capability-discovery-probe-batch/typography-stabilization/experiment-01-cruip-simple-light/typography-stabilization-probe-20260904/manifest.json`.
- [x] Record generated project artifact, browser render evidence, target screenshot, generated screenshot, visual diff report, threshold, viewport, command, timestamp, result, and blockers.
- [x] Update `run-first-governed-capability-discovery-probe-batch` GSD evidence with the Typography probe result.
- [x] Run `openspec validate add-typography-stabilization-probe-mode --strict`.
- [x] Run `agent-fabric doctor --target .`.
- [x] Run `agent-fabric generate --target . --runtime all --check`.
- [x] Run `git diff --check`.

## Architecture Drift Check

- [x] Confirm `docs/architecture/project-generator.md`, `docs/architecture/project-generator-system-roadmap.md`, governed probe specs, and active probe batch docs agree that this is probe evidence only.
- [x] Confirm no capability selection, baseline replacement, or promotion claim is introduced.
- [x] Confirm any remaining visual or source blocker is recorded rather than bypassed.
