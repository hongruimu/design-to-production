---
phase_id: add-responsive-constraints-probe-mode
change_id: add-responsive-constraints-probe-mode
source_change: openspec/changes/add-responsive-constraints-probe-mode
handoff: .planning/phases/add-responsive-constraints-probe-mode/OPEN_SPEC_HANDOFF.md
generated_by: gsd-plan-phase-codex
review_status: ready
risk_class: high
requirements:
  - governed-probe-runner: Probe runner uses governed intervention modes
  - governed-probe-runner: Probe runner records visual and source evidence
  - first-governed-capability-discovery-probe-batch: First probe batch can consume Responsive probe evidence
status: ready-for-execution
updated_at: 2026-09-04T11:20:00+08:00
---

# Plan: add-responsive-constraints-probe-mode

## OpenSpec Coverage

- **Goals:** implement one governed runner intervention mode, `responsive-constraints-probe`, and feed its visual/source evidence back to the active first probe batch.
- **Non-Goals:** do not modify `packages/project-generator/**`; do not select or promote Responsive Constraints; do not update accepted baselines; do not change Typography or Layout probe behavior.
- **Success Criteria:** targeted tests prove the mode applies only inside isolated generated roots; unsupported modes remain fail-closed; `npm run probe:governed` produces report/source/visual evidence for the Responsive manifest.
- **Guardrails:** Visual Diff Hard Gate is mandatory for candidate-ranking claims; source drift must be classified as expected responsive drift or blocked.
- **Boundary:** implementation lives in `packages/delivery-runner/**` modules; root CLI changes only if required.
- **Source Change:** `openspec/changes/add-responsive-constraints-probe-mode`.

## Execution Plan

### 1. Characterize Responsive Probe Input

- Inspect the active Responsive manifest and prior `unsupported-intervention-mode` report.
- Ensure the Responsive artifact has a real generated project copied from the accepted Experiment 02 generated app or another isolated control generated project, not accepted evidence paths.
- Confirm the editable responsive surface is `app/globals.css` inside `generatedProjectRoot`, unless inspection proves a safer generated source target.
- Record that viewport is `390x844` and baseline is `examples/experiment-02-generalization-challenge/evidence/accepted/visual/mobile.png`.

### 2. Add Intervention Contract Tests

- Add RED tests for successful `responsive-constraints-probe` source edit and expected source classification.
- Add RED tests for missing responsive target and unsafe generated root/path behavior.
- Preserve unsupported-mode behavior for undeclared modes and avoid regressing Typography/Layout modes.

### 3. Implement Focused Runner Module

- Add a focused `governed-probe-responsive.ts` module.
- Dispatch `responsive-constraints-probe` from `governed-probe-runner.ts` without growing `index.ts`.
- Append or replace an idempotent probe-only responsive CSS block inside the selected generated source target.
- Return changed file paths and source diff classification for report generation.

### 4. Run Responsive Probe Evidence

- Prepare the Responsive generated project under `artifacts/governed-probes/run-first-governed-capability-discovery-probe-batch/responsive-constraints/**` from an isolated generated Experiment 02 app source.
- Run `npm run probe:governed -- --manifest artifacts/governed-probes/run-first-governed-capability-discovery-probe-batch/responsive-constraints/experiment-02-generalization-challenge/responsive-constraints-probe-20260904/manifest.json`.
- If local server/browser execution is sandbox-blocked, request/record the exact command and permission requirement.

### 5. Close Evidence And Drift Checks

- Update `run-first-governed-capability-discovery-probe-batch` GSD report with the Responsive probe result.
- Update OpenSpec tasks only when matching evidence exists.
- Run OpenSpec validation, delivery-runner tests, Agent Fabric doctor/generate checks, and `git diff --check`.
- Run handoff complete check/write only if Visual Diff Hard Gate evidence exists or record the exact blocker.

## Visual Diff Hard Gate

- Required: yes.
- Reason: this change intentionally creates an output-affecting Responsive candidate probe artifact.
- Required evidence: generated project path, browser render evidence, target screenshot, generated screenshot, visual diff report, threshold, viewport, command, timestamp, result, source diff classification, and blockers.
- Unit tests and OpenSpec validation cannot replace this gate.

## Stop Conditions

- Stop if the only way to apply the probe is to edit `packages/project-generator/**` or accepted evidence.
- Stop if the generated project cannot be made real and renderable under the isolated artifact root.
- Stop if visual diff cannot run; report `effect-evidence-required` instead of candidate ranking.
- Stop if source drift is broad, typography-affecting, layout-stack-affecting, asset-related, semantic, dependency-related, or `unclassified`.
- Stop if one viewport is insufficient to support any requested ranking claim; record the multi-viewport limitation rather than overclaiming.

## Completion Criteria

- `responsive-constraints-probe` is supported by runner code and targeted tests.
- Active Responsive manifest runs through `npm run probe:governed`.
- Probe report records expected responsive source drift and visual diff evidence.
- Probe batch evidence is updated without selecting or promoting Responsive unless a separate ranking decision justifies that claim.
