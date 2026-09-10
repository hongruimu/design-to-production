---
phase: experiment-03-multipage-generation-visual-evidence
source_change: openspec/changes/experiment-03-multipage-generation-visual-evidence
handoff: .planning/phases/experiment-03-multipage-generation-visual-evidence/OPEN_SPEC_HANDOFF.md
generated_by: gsd-plan-phase-codex-inline-fallback
review_status: reviewed
risk_class: high
work_mode: implementation-iteration
requirements:
  - experiment-03-synkra-design-system-multipage: multi-page generated output evidence with Visual Diff Hard Gate
status: ready-for-execution
updated_at: 2026-09-08T00:00:00+08:00
---

# Plan: experiment-03-multipage-generation-visual-evidence

## Planning Note

- GSD typed planner/checker agents are not installed in this Codex runtime, so this PLAN was produced through the documented Codex inline fallback.
- OpenSpec owns durable requirements; this PLAN only defines execution order, evidence capture, and stop conditions.
- This is a high-risk output-affecting change. Do not execute implementation until `agent-fabric handoff ready --check` passes.

## Work Mode Declaration

- **Mode:** `implementation-iteration`.
- **Why:** the change may modify generation/workflow behavior to produce Experiment 03 multi-page generated output, but it must not promote a capability or replace accepted baselines.
- **Excluded modes:** `promotion-readiness` is excluded because this change implements/evidences output rather than evaluating archived evidence; `baseline-sync` is excluded because accepted baselines must not change; `discovery-probe` is excluded because this is not candidate ranking.
- **Allowed actions:** bounded Experiment 03 generation workflow, scoped project-generator/delivery-runner/verification-loop changes as needed, generated project artifacts, screenshots, visual diffs, generated-source drift classification, and GSD verification evidence.
- **Forbidden actions/claims:** no accepted baseline replacement, no stable mismatch reduction claim, no generator promotion, no global generator improvement, no hand-edited generated business page completion path, no Visual Diff Hard Gate bypass.
- **Visual Diff Hard Gate:** required for every configured Experiment 03 page/viewport target before handoff completion.

## OpenSpec Coverage

### Goals

- Generate runnable Synkra multi-page output from archived Experiment 03 source preparation and Design IR source-consumption evidence.
- Cover all configured routes and all desktop/mobile visual targets from `examples/experiment-03-synkra/experiment.json`.
- Record generated project artifacts, build result, browser render evidence, target screenshots, generated screenshots, visual diff/mismatch reports, thresholds, viewports, commands, timestamps, and results.
- Record generated-source drift classification and Design System/reuse evidence separately from visual mismatch.

### Non-Goals

- Do not update accepted baselines.
- Do not claim stable mismatch reduction, generator promotion, global generator improvement, or final Experiment 03 acceptance.
- Do not perform a broad layout compiler rewrite inside this change; split if needed.
- Do not use hand-edited generated business code as the completion mechanism.

### Success Criteria

- `npm run workflow:experiment-03:reuse-source` passes.
- `npm run workflow:experiment-03:consume-source` passes.
- A generation/evidence command exists and emits scoped generated project artifacts plus an evidence report.
- All 7 routes and 14 page/viewport visual targets have required Visual Diff Hard Gate evidence.
- Handoff completion passes only after visual evidence is present and non-blocking.
- OpenSpec validation, Agent Fabric doctor/generate checks, and whitespace checks pass.

### Guardrails

- Visual Diff Hard Gate is required and cannot be replaced by unit tests, generated-runtime checks, source-consumption reports, or follow-up notes.
- Missing, stale, skipped, unavailable, deferred, above-threshold, or high-impact `unclassified` visual evidence blocks completion.
- Generated artifacts remain scoped to ignored Experiment 03 artifact/generated paths.
- Accepted baselines remain unchanged.
- Output completion, visual safety, baseline replacement, stable mismatch reduction, and generator promotion remain separate claims.

### Boundary

- Primary likely files: `run-experiment-03-workflow.mjs`, `packages/delivery-runner/**`, `packages/project-generator/**`, `packages/verification-loop/**`, `examples/experiment-03-synkra/**` ignored artifacts, OpenSpec/GSD evidence.
- Package TypeScript changes must use focused module files instead of expanding `index.ts` when new behavior is needed.
- Preserve Experiment 01/02 workflow compatibility.

## Issue Analysis Block

Problem: Experiment 03 has source and Design IR evidence but no generated multi-page output or visual evidence.
Problem Type: Evidence Gap + Output Gate + Workflow Routing Gate.
Affected Gate: Visual Diff Hard Gate, Archive Gate, Generated Source Drift Gate, Baseline Sync Gate, Promotion Gate.
Evidence Observed: archived source preparation and source-consumption changes exist; Experiment 03 spec requires future generated output to include Visual Diff Hard Gate evidence for every page/viewport.
First-Principles Impact: design-to-production cannot evaluate generation quality without generated browser output compared to source targets.
Root Cause: Experiment 03 was deliberately split into source preparation, Design IR consumption, then output generation/evidence.
Adversarial Objections: requiring all 14 visual targets may be heavy; current generator may not support Synkra multi-page output; passing thresholds may be unrealistic on first generated attempt.
Decision: implement the smallest full-matrix evidence loop, fail closed on missing or above-threshold evidence, and split broad generator capability rewrites or baseline decisions.
Minimal Fix: add a scoped Experiment 03 generation/evidence workflow that records all required evidence or blockers.
Durable Fix: use the generated evidence to inform later capability selection, mismatch attribution, baseline-sync, or promotion changes without collapsing those claims into this implementation change.
Verification Evidence: source reuse, Design IR consumption, generated project artifacts, build/browser evidence, screenshot and visual diff matrix, source drift classification, OpenSpec/Fabric checks.
Allowed Claims: bounded Experiment 03 generated-output evidence exists when all required gates pass.
Forbidden Claims: stable mismatch reduction, accepted baseline replacement, generator promotion, global generator improvement, or final Experiment 03 acceptance.

## Execution Plan

### 1. Characterize Inputs And Current Seams

- Re-run `workflow:experiment-03:reuse-source` and `workflow:experiment-03:consume-source` to verify current local inputs.
- Inventory route/viewport targets from `experiment.json` and source-consumption report.
- Inspect existing delivery-runner, project-generator, and verification-loop APIs for reusable generation, build, browser screenshot, and visual diff behavior.
- Record unsupported Design IR or generation facts as `unclassified` before implementation decisions.

### 2. Select The Minimum Output Slice

- Select whether the first slice can reuse existing project-generator output directly or needs a bounded multi-page adapter seam.
- If `packages/project-generator/**` changes are required, isolate them into focused files and preserve fallback behavior.
- Reject baseline update, promotion readiness, and stable mismatch-reduction work from this change.
- Define split points for broad layout compiler work or missing visual target support.

### 3. Contract Evidence And Failure Modes

- Define the Experiment 03 generated-output report schema.
- Define per-target visual evidence records: page id, route, viewport, target screenshot, generated screenshot, diff/mismatch report, threshold, command, timestamp, result.
- Define generated-source manifest and drift classification outputs.
- Define fail-closed behavior for missing source/Design IR artifacts, build failures, render failures, screenshot failures, visual diff failures, above-threshold mismatch, and blocking unclassified drift.

### 4. Implement Bounded Workflow

- Add or extend the Experiment 03 generation command after source reuse and source consumption are valid.
- Generate a runnable multi-page project into a scoped Experiment 03 output path.
- Build and run the generated project with deterministic dependencies.
- Capture screenshots for every configured route/viewport.
- Resolve provider-backed target screenshots and run visual comparison for each configured target.
- Write generated-output, visual matrix, Design System/reuse, and drift evidence reports.

### 5. Prove The Hard Gates

- Run source reuse and source-consumption commands.
- Run the new multi-page generation/evidence command.
- Verify every configured route/viewport has required visual evidence and non-blocking results.
- Verify no accepted baselines changed.
- Verify no stable mismatch reduction, promotion, or final acceptance claims are made.
- Run OpenSpec validation, Agent Fabric doctor/generate checks, `git diff --check`, and handoff complete only after Visual Diff Hard Gate passes.

## Stop Conditions

- Stop if provider credentials or user-only commands are required; provide exact commands for the user to run.
- Stop if source preparation or Design IR source-consumption evidence is missing or stale.
- Stop if generated output cannot build or render without a broad generator rewrite.
- Stop if any required page/viewport lacks visual evidence, has stale/missing artifacts, or exceeds threshold.
- Stop and split if accepted baselines, promotion, stable mismatch reduction, or broad compiler architecture changes become necessary.
