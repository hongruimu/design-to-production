---
phase_id: add-typography-stabilization-probe-mode
change_id: add-typography-stabilization-probe-mode
source_change: openspec/changes/add-typography-stabilization-probe-mode
handoff: .planning/phases/add-typography-stabilization-probe-mode/OPEN_SPEC_HANDOFF.md
generated_by: gsd-plan-phase-codex
review_status: ready
risk_class: high
requirements:
  - governed-probe-runner: Probe runner uses governed intervention modes
  - governed-probe-runner: Probe runner records visual and source evidence
  - first-governed-capability-discovery-probe-batch: First probe batch can consume Typography probe evidence
status: ready-for-execution
updated_at: 2026-09-04T09:35:00+08:00
---

# Plan: add-typography-stabilization-probe-mode

## OpenSpec Coverage

- **Goals:** implement one governed runner intervention mode, `typography-stabilization-probe`, and feed its visual/source evidence back to the active first probe batch.
- **Non-Goals:** do not modify `packages/project-generator/**`; do not select or promote Typography; do not update accepted baselines; do not implement Layout Stack or Responsive Constraints modes.
- **Success Criteria:** targeted tests prove the mode applies only inside isolated generated roots; unsupported modes remain fail-closed; `npm run probe:governed` produces report/source/visual evidence for the Typography manifest.
- **Guardrails:** Visual Diff Hard Gate is mandatory for candidate-ranking claims; source drift must be classified as expected typography drift or blocked.
- **Boundary:** implementation lives in `packages/delivery-runner/**` modules; root CLI changes only if required.
- **Requirements:** `governed-probe-runner` and `first-governed-capability-discovery-probe-batch` delta specs.
- **Source Change:** `openspec/changes/add-typography-stabilization-probe-mode`.

## Execution Plan

### 1. Characterize Typography Probe Input

- Inspect the active Typography manifest and prior unsupported-mode report.
- Ensure the Typography artifact has a real generated project copied from an isolated control generated project, not accepted evidence.
- Confirm the editable typography surface is `app/globals.css` inside `generatedProjectRoot`.

### 2. Add Intervention Contract Tests

- Add RED tests for successful `typography-stabilization-probe` source edit and expected source classification.
- Add RED tests for missing typography target and unsafe generated root/path behavior.
- Preserve the existing unsupported-mode test for Layout/Responsive modes.

### 3. Implement Focused Runner Module

- Add a focused `governed-probe-typography.ts` module.
- Dispatch `typography-stabilization-probe` from `governed-probe-runner.ts` without growing `index.ts`.
- Append or replace an idempotent probe-only typography block inside `app/globals.css`.
- Return changed file paths and source diff classification for report generation.

### 4. Run Typography Probe Evidence

- Prepare the Typography generated project under `artifacts/governed-probes/run-first-governed-capability-discovery-probe-batch/typography-stabilization/**` from the existing isolated control generated project.
- Run `npm run probe:governed -- --manifest artifacts/governed-probes/run-first-governed-capability-discovery-probe-batch/typography-stabilization/experiment-01-cruip-simple-light/typography-stabilization-probe-20260904/manifest.json`.
- If local server/browser execution is sandbox-blocked, request/record the exact command and permission requirement.

### 5. Close Evidence And Drift Checks

- Update `run-first-governed-capability-discovery-probe-batch` GSD report with the Typography probe result.
- Update OpenSpec tasks only when matching evidence exists.
- Run OpenSpec validation, delivery-runner tests, Agent Fabric doctor/generate checks, and `git diff --check`.
- Run handoff complete check/write only if Visual Diff Hard Gate evidence exists or record the exact blocker.

## Visual Diff Hard Gate

- Required: yes.
- Reason: this change intentionally creates an output-affecting Typography probe artifact.
- Required evidence: generated project path, browser render evidence, target screenshot, generated screenshot, visual diff report, threshold, viewport, command, timestamp, result, source diff classification, and blockers.
- Unit tests and OpenSpec validation cannot replace this gate.

## Stop Conditions

- Stop if the only way to apply the probe is to edit `packages/project-generator/**` or accepted evidence.
- Stop if the generated project cannot be made real and renderable under the isolated artifact root.
- Stop if visual diff cannot run; report `effect-evidence-required` instead of candidate ranking.
- Stop if source drift is broad, layout-affecting, or `unclassified`.

## Completion Criteria

- `typography-stabilization-probe` is supported by runner code and targeted tests.
- Active Typography manifest runs through `npm run probe:governed`.
- Probe report records expected typography source drift and visual diff evidence.
- Probe batch evidence is updated without selecting or promoting Typography unless ranking evidence justifies that separate decision.
