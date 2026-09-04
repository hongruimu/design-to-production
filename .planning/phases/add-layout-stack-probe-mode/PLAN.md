---
phase_id: add-layout-stack-probe-mode
change_id: add-layout-stack-probe-mode
source_change: openspec/changes/add-layout-stack-probe-mode
handoff: .planning/phases/add-layout-stack-probe-mode/OPEN_SPEC_HANDOFF.md
generated_by: gsd-plan-phase-codex
review_status: ready
risk_class: high
requirements:
  - governed-probe-runner: Probe runner uses governed intervention modes
  - governed-probe-runner: Probe runner records visual and source evidence
  - first-governed-capability-discovery-probe-batch: First probe batch can consume Layout probe evidence
status: ready-for-execution
updated_at: 2026-09-04T09:55:00+08:00
---

# Plan: add-layout-stack-probe-mode

## OpenSpec Coverage

- **Goals:** implement one governed runner intervention mode, `layout-stack-probe`, and feed its visual/source evidence back to the active first probe batch.
- **Non-Goals:** do not modify `packages/project-generator/**`; do not select or promote Layout Stack; do not update accepted baselines; do not implement Responsive Constraints mode.
- **Success Criteria:** targeted tests prove the mode applies only inside isolated generated roots; unsupported modes remain fail-closed; `npm run probe:governed` produces report/source/visual evidence for the Layout manifest.
- **Guardrails:** Visual Diff Hard Gate is mandatory for candidate-ranking claims; source drift must be classified as expected layout drift or blocked.
- **Boundary:** implementation lives in `packages/delivery-runner/**` modules; root CLI changes only if required.
- **Source Change:** `openspec/changes/add-layout-stack-probe-mode`.

## Execution Plan

### 1. Characterize Layout Probe Input

- Inspect the active Layout manifest and prior unsupported-mode report.
- Ensure the Layout artifact has a real generated project copied from an isolated control generated project, not accepted evidence.
- Confirm the editable layout surface is `app/globals.css` inside `generatedProjectRoot`.

### 2. Add Intervention Contract Tests

- Add RED tests for successful `layout-stack-probe` source edit and expected source classification.
- Add RED tests for missing layout target and unsafe generated root/path behavior.
- Preserve unsupported-mode behavior for Responsive and undeclared modes.

### 3. Implement Focused Runner Module

- Add a focused `governed-probe-layout.ts` module.
- Dispatch `layout-stack-probe` from `governed-probe-runner.ts` without growing `index.ts`.
- Append or replace an idempotent probe-only layout block inside `app/globals.css`.
- Return changed file paths and source diff classification for report generation.

### 4. Run Layout Probe Evidence

- Prepare the Layout generated project under `artifacts/governed-probes/run-first-governed-capability-discovery-probe-batch/layout-stack/**` from the existing isolated control generated project.
- Run `npm run probe:governed -- --manifest artifacts/governed-probes/run-first-governed-capability-discovery-probe-batch/layout-stack/experiment-01-cruip-simple-light/layout-stack-probe-20260904/manifest.json`.
- If local server/browser execution is sandbox-blocked, request/record the exact command and permission requirement.

### 5. Close Evidence And Drift Checks

- Update `run-first-governed-capability-discovery-probe-batch` GSD report with the Layout probe result.
- Update OpenSpec tasks only when matching evidence exists.
- Run OpenSpec validation, delivery-runner tests, Agent Fabric doctor/generate checks, and `git diff --check`.
- Run handoff complete check/write only if Visual Diff Hard Gate evidence exists or record the exact blocker.

## Visual Diff Hard Gate

- Required: yes.
- Reason: this change intentionally creates an output-affecting Layout candidate probe artifact.
- Required evidence: generated project path, browser render evidence, target screenshot, generated screenshot, visual diff report, threshold, viewport, command, timestamp, result, source diff classification, and blockers.
- Unit tests and OpenSpec validation cannot replace this gate.

## Stop Conditions

- Stop if the only way to apply the probe is to edit `packages/project-generator/**` or accepted evidence.
- Stop if the generated project cannot be made real and renderable under the isolated artifact root.
- Stop if visual diff cannot run; report `effect-evidence-required` instead of candidate ranking.
- Stop if source drift is broad, typography-affecting, responsive-specific, semantic, or `unclassified`.

## Completion Criteria

- `layout-stack-probe` is supported by runner code and targeted tests.
- Active Layout manifest runs through `npm run probe:governed`.
- Probe report records expected layout source drift and visual diff evidence.
- Probe batch evidence is updated without selecting or promoting Layout unless ranking evidence justifies that separate decision.
