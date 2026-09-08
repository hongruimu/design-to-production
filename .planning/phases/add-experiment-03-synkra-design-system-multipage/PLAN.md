---
phase_id: add-experiment-03-synkra-design-system-multipage
change_id: add-experiment-03-synkra-design-system-multipage
source_change: openspec/changes/add-experiment-03-synkra-design-system-multipage
handoff: .planning/phases/add-experiment-03-synkra-design-system-multipage/OPEN_SPEC_HANDOFF.md
generated_by: gsd-plan-phase-codex
review_status: ready
risk_class: medium
work_mode: not-applicable
requirements:
  - experiment-03-synkra-design-system-multipage: placeholder source contract and multi-page/design-system evidence gates
status: ready-for-execution
updated_at: 2026-09-07T00:00:00+08:00
---

# Plan: add-experiment-03-synkra-design-system-multipage

## OpenSpec Coverage

- **Goal:** initialize Experiment 03 Synkra as a Design System + multi-page challenge with explicit TODO provider fields.
- **Non-Goals:** no Figma fetch, no generated output, no accepted baseline, no generator behavior changes, no mismatch-improvement or promotion claims.
- **Success Criteria:** example definition and README exist, npm workflow entrypoints fail closed while Synkra source fields are placeholders, and validation checks pass.
- **Boundary:** root workflow script, root package scripts, `examples/experiment-03-synkra/**`, OpenSpec/GSD artifacts.
- **Guardrails:** do not guess Figma URL/fileKey/nodeId/page ids; keep future Visual Diff Hard Gate mandatory for generated Experiment 03 output.

## Execution Plan

### 1. Characterize Existing Patterns

- Read Experiment 01/02 specs, example metadata, and workflow scripts.
- Identify source placeholder fields and future operator-token boundary.

### 2. Contract Experiment 03 Inputs

- Add `examples/experiment-03-synkra/experiment.json` with `TODO_USER_PROVIDED` fields.
- Document expected Synkra page, route, viewport, design-system, and acceptance gates.

### 3. Add Workflow Entry Surface

- Add `run-experiment-03-workflow.mjs` as a fail-closed preflight/orchestration placeholder.
- Add npm scripts for normal, provider-refresh, and reuse-source modes.
- Ensure placeholder state reports structured missing fields instead of fetching or generating.

### 4. Prove Safe Prework

- Run the Experiment 03 workflow and verify it fails closed with `source-details-required`.
- Run OpenSpec, Agent Fabric, and whitespace checks.
- Verify no `packages/**`, generated output, or accepted evidence changed.

### 5. Complete Handoff

- Mark OpenSpec tasks complete only after matching evidence exists.
- Write `VERIFICATION.md` and `SUMMARY.md`.
- Run handoff complete check/write.

## Stop Conditions

- Stop if implementation requires `packages/**` business-code changes.
- Stop if source provider fetch is required before user supplies Synkra fields/token command output.
- Stop if any step would claim Experiment 03 visual quality, accepted baseline, or generator improvement.
