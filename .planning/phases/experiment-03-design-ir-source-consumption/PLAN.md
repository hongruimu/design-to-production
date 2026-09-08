---
phase_id: experiment-03-design-ir-source-consumption
change_id: experiment-03-design-ir-source-consumption
source_change: openspec/changes/experiment-03-design-ir-source-consumption
handoff: .planning/phases/experiment-03-design-ir-source-consumption/OPEN_SPEC_HANDOFF.md
generated_by: gsd-plan-phase-codex-inline-fallback
review_status: ready
risk_class: medium
work_mode: not-applicable
requirements:
  - experiment-03-synkra-design-system-multipage: Design IR source-consumption and Design System evidence
status: ready-for-execution
updated_at: 2026-09-08T00:00:00+08:00
---

# Plan: experiment-03-design-ir-source-consumption

## Planning Note

- GSD typed planner/checker agents are not installed in this Codex runtime, so this PLAN was produced through the documented Codex inline fallback.
- OpenSpec owns durable requirements; this PLAN only defines execution and evidence steps.

## OpenSpec Coverage

- **Goal:** consume prepared Synkra provider source artifacts into Experiment 03 Design IR/source-consumption evidence.
- **Non-Goals:** no generated pages, no browser visual diff, no accepted baselines, no `packages/project-generator/**` changes, no mismatch-improvement or generator-promotion claims.
- **Success Criteria:** source-consumption evidence covers all 7 routes and 14 desktop/mobile source targets; Design System evidence reports exist; incomplete inference is recorded as `unclassified`; validation and Fabric checks pass.
- **Boundary:** `run-experiment-03-workflow.mjs`, `packages/design-understanding/**` if needed, `examples/experiment-03-synkra/**` artifacts, OpenSpec/GSD evidence.
- **Guardrails:** Design IR/evidence artifacts are not accepted visual baselines; generator and Visual Diff Hard Gate remain deferred.

## Issue Analysis Block

Problem: Experiment 03 has provider source artifacts, but no Design IR/source-consumption evidence layer.
Problem Type: Evidence Gap + Workflow Gap.
Affected Gate: Design IR Gate, Design System Evidence Gate, Workflow Routing Gate, Archive Gate.
Evidence Observed: source preparation report is `source-prepared` with 7 pages, 14 visual viewport targets, 5 design-system source frames, and 19 exported node assets.
First-Principles Impact: generation cannot be meaningfully evaluated until source facts are normalized into Design IR and ambiguity is preserved.
Root Cause: provider source preparation was intentionally split from Design IR inference.
Adversarial Objections: current design-understanding may not fully infer tokens/components/templates; source-consumption reports could overclaim if they treat placeholders as complete extraction.
Decision: implement a bounded source-consumption/evidence workflow that records coverage and `unclassified` findings rather than claiming full extraction.
Minimal Fix: add workflow behavior to read source preparation report, write route/frame Design IR evidence and Design System evidence reports.
Durable Fix: leave generation and visual acceptance to later output-affecting changes.
Verification Evidence: command logs, source-consumption report, Design System reports, OpenSpec/Fabric checks.
Allowed Claims: Experiment 03 Design IR source-consumption evidence exists when reports pass.
Forbidden Claims: generated output success, visual diff pass, accepted baseline replacement, stable mismatch reduction, generator promotion.

## Execution Plan

### 1. Characterize Current Inputs

- Validate `examples/experiment-03-synkra/artifacts/source-preparation-report.json` through `workflow:experiment-03:reuse-source`.
- Inspect existing `packages/design-understanding` Design IR behavior and determine whether this slice can avoid package API changes.
- Inventory expected evidence report paths from `experiment.json`.

### 2. Contract Source-Consumption Evidence

- Define source-consumption report fields: routes, source frames, responsive targets, source report path, artifacts, blockers, coverage, allowed/forbidden claims.
- Define Design System evidence reports: tokens, components, page templates, reuse audit, `unclassified` findings.
- Keep claims scoped to readiness/evidence, not visual quality.

### 3. Implement Workflow Seam

- Add an Experiment 03 source-consumption entrypoint or mode to `run-experiment-03-workflow.mjs`.
- Generate source-consumption and Design System evidence artifacts under `examples/experiment-03-synkra/artifacts/`.
- Preserve fail-closed behavior if source preparation report or referenced artifacts are missing/stale.

### 4. Prove Evidence And Guardrails

- Run source reuse and source-consumption commands.
- Verify reports cover 7 routes, 14 desktop/mobile targets, 5 design-system source frames, and explicit unclassified findings.
- Verify no `packages/project-generator/**`, generated output, or accepted baselines changed.

### 5. Complete Handoff

- Mark OpenSpec tasks complete only after matching evidence exists.
- Write `VERIFICATION.md` and `SUMMARY.md`.
- Run OpenSpec validation, Agent Fabric doctor/generate checks, `git diff --check`, and handoff complete check/write.

## Stop Conditions

- Stop and split if implementation needs `packages/project-generator/**` changes.
- Stop and split if generated browser output or visual diff is required.
- Stop and split if accepted baselines need updates.
- Stop and report blockers if source artifacts are missing or stale.
