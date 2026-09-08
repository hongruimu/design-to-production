---
phase_id: experiment-03-provider-source-preparation-workflow
change_id: experiment-03-provider-source-preparation-workflow
source_change: openspec/changes/experiment-03-provider-source-preparation-workflow
handoff: .planning/phases/experiment-03-provider-source-preparation-workflow/OPEN_SPEC_HANDOFF.md
generated_by: gsd-plan-phase-codex-inline-fallback
review_status: ready
risk_class: medium
work_mode: not-applicable
requirements:
  - experiment-03-synkra-design-system-multipage: provider source preparation workflow behavior
status: ready-for-execution
updated_at: 2026-09-08T00:00:00+08:00
---

# Plan: experiment-03-provider-source-preparation-workflow

## Planning Note

- GSD typed planner/checker agents are not installed in this Codex runtime, so this PLAN was produced through the documented Codex inline fallback.
- The plan preserves OpenSpec ownership: requirements remain in `openspec/changes/experiment-03-provider-source-preparation-workflow/**`; this file only defines execution and evidence steps.

## OpenSpec Coverage

- **Goal:** make Experiment 03 source preparation executable by consuming `examples/experiment-03-synkra/experiment.json`, preparing or validating provider-backed Figma source artifacts, and recording source evidence.
- **Non-Goals:** no generated pages, no Design IR generation, no `packages/project-generator/**` changes, no accepted baselines, no visual-diff acceptance, no mismatch-improvement claim.
- **Success Criteria:** workflow status moves beyond placeholder-only `workflow-not-implemented`; provider-refresh is credential-safe and artifact-producing when the user runs it with a token; reuse-source validates local artifacts fail-closed; evidence and OpenSpec/Fabric checks pass.
- **Boundary:** `run-experiment-03-workflow.mjs`, `examples/experiment-03-synkra/**`, root npm scripts if needed, OpenSpec/GSD evidence. Package TypeScript changes are allowed only if required and must be split into focused modules, not expanded into `index.ts`.
- **Guardrails:** source artifacts are not accepted baselines; Figma tokens must not be persisted; generated output and Visual Diff Hard Gate remain deferred to a later output-affecting change.

## Issue Analysis Block

Problem: Experiment 03 source contract is complete, but workflow execution still reports `workflow-not-implemented`.
Problem Type: Workflow Gap + Evidence Gap.
Affected Gate: Source Completeness Gate, Workflow Routing Gate, Archive Gate.
Evidence Observed: `npm run workflow:experiment-03` returns `workflow-not-implemented` with `missingFields: []`.
First-Principles Impact: downstream Design IR/generation work needs reproducible source artifacts before any generated-output claim can be meaningful.
Root Cause: Experiment 03 has contract data but no source-preparation implementation seam yet.
Adversarial Objections: source preparation may be confused with accepted visual baseline; multi-node Figma render may fail or be too large; token-backed proof cannot be run by the agent without credentials.
Decision: implement source-preparation-only workflow with fail-closed credential/artifact handling and explicit claim boundaries.
Minimal Fix: update Experiment 03 workflow to validate contract, prepare provider artifacts with token, validate reuse artifacts without token, and emit source-preparation report.
Durable Fix: keep later Design IR/generation/visual diff as separate OpenSpec changes.
Verification Evidence: local no-token/reuse checks plus user-run provider-refresh logs when required.
Allowed Claims: Experiment 03 source preparation workflow exists and validates/materializes source artifacts when evidence exists.
Forbidden Claims: generated page success, low visual mismatch, accepted baseline replacement, stable mismatch reduction, generator promotion.

## Execution Plan

### 1. Characterize Existing Source Flow

- Read current Experiment 03 contract and existing Experiment 01/02 source artifact conventions.
- Inspect `packages/source-adapters` public API and current workflow scripts for reusable Figma source preparation behavior.
- Record any existing API limitation before changing package code.

### 2. Implement Contract Validation

- Update `run-experiment-03-workflow.mjs` to validate the completed source contract beyond placeholder detection: duplicate node ids, page/visual target coverage, threshold types, and source node coverage.
- Keep status output machine-readable and credential-safe.
- Preserve `workflow:experiment-03`, `workflow:experiment-03:provider-refresh`, and `workflow:experiment-03:reuse-source` script compatibility.

### 3. Implement Provider Source Preparation

- Add provider-refresh behavior that requires `FIGMA_ACCESS_TOKEN` and fetches configured Experiment 03 source metadata/render artifacts.
- If existing source-adapter APIs are enough, call them; if not, add focused helper modules instead of putting additional TypeScript into package `index.ts`.
- Write artifacts only under `examples/experiment-03-synkra/source/` and `examples/experiment-03-synkra/artifacts/`.
- Never write accepted baselines or generated project output.

### 4. Implement Reuse-Source Validation

- Validate required local source artifacts against `fileKey`, root node, `source.nodeIds`, page frame mapping, dimensions, and hashes when available.
- Fail closed with concrete missing/mismatched artifact blockers.
- Record `unclassified` provider/source findings if evidence is insufficient.

### 5. Prove And Complete

- Run `npm run workflow:experiment-03` and `npm run workflow:experiment-03:reuse-source` locally.
- If provider credentials are required, provide the exact `FIGMA_ACCESS_TOKEN` command for the user to run, then inspect the user-provided log/result.
- Run OpenSpec validation, Agent Fabric doctor/generate, `git diff --check`, and protected-scope checks.
- Update `VERIFICATION.md`, `SUMMARY.md`, OpenSpec tasks, and handoff completion only after evidence exists.

## Stop Conditions

- Stop and ask for user-run command output if `FIGMA_ACCESS_TOKEN` is required.
- Stop and split if page generation, Design IR extraction, accepted baseline writes, or `packages/project-generator/**` changes become necessary.
- Stop and split if provider-source preparation requires a reusable source-adapter API redesign beyond a small focused helper.
- Stop if any artifact would include the Figma token or other secret.
