---
phase_id: add-font-metrics-baseline-sync-drift-decision-path
change_id: add-font-metrics-baseline-sync-drift-decision-path
source_change: openspec/changes/add-font-metrics-baseline-sync-drift-decision-path
handoff: .planning/phases/add-font-metrics-baseline-sync-drift-decision-path/OPEN_SPEC_HANDOFF.md
generated_by: gsd-plan-phase-codex
review_status: ready
risk_class: medium
work_mode: implementation-iteration
requirements:
  - project-generator-font-metrics-fallback: Font Metrics baseline-sync drift decisions are explicit and scoped
  - generated-source-drift-normalization: Baseline-sync drift decisions are fail-closed and scoped
status: ready-for-execution
updated_at: 2026-09-07T00:00:00+08:00
---

# Plan: add-font-metrics-baseline-sync-drift-decision-path

## OpenSpec Coverage

- **Goal:** implement a fail-closed explicit generated-source drift decision path for Font Metrics baseline-sync candidates.
- **Non-Goals:** no accepted baseline updates, no default generator behavior changes, no `packages/project-generator/**` edits, no promotion, no stable mismatch-reduction claim, no global semantic drift weakening.
- **Success Criteria:** candidate evaluation can consume a scoped drift decision only when it matches experiment/run/profile/roots/paths/evidence; invalid or unrelated drift remains blocking; validation and protected-scope checks pass.
- **Boundary:** implementation should be in focused `packages/delivery-runner/**` modules; keep `index.ts` free of new decision logic.
- **Guardrails:** fail closed for missing/invalid decisions, keep unrelated semantic drift blocking, do not mutate accepted artifacts, do not edit `packages/project-generator/**`, and preserve Visual Diff Hard Gate as a later baseline-sync requirement.

## Work Mode Declaration

- Mode: `implementation-iteration`.
- Why this mode: this phase implements a bounded evaluator/decision seam needed before a later baseline-sync acceptance change.
- Why other modes are excluded: `baseline-sync` would mutate accepted artifacts; `promotion-readiness` would evaluate promotion state; `discovery-probe` would create/rank candidates. None is this phase.
- Allowed actions: add focused decision parser/validator modules, wire candidate evaluation/update eligibility to consume validated decisions, add tests, and record execution evidence.
- Forbidden actions: accepted artifact mutation, provider refresh, default generator output changes, broad semantic drift policy changes, promotion or stable mismatch-reduction claims.
- Output-affecting status: no.
- Visual Diff Hard Gate: not applicable for this implementation, but visual evidence must remain a required input for output-affecting expected capability drift decisions.

## Execution Plan

### 1. Characterize Current Seam

- Inspect candidate comparison generation and baseline update eligibility flow.
- Confirm where `GeneratedSourceDriftDecision` is read from reports.
- Review prior replay candidate evidence and blocked update reports.

### 2. Contract Decision Shape

- Add a focused module for baseline-sync drift decision parsing and validation.
- Bind decision to experiment id, run id, generation profile, accepted root, candidate root, changed paths, evidence, owner, allowed claims, and forbidden claims.
- Keep fail-closed behavior for missing/invalid decisions and uncovered drift.

### 3. Wire Narrowly

- Allow candidate comparison/evaluation to consume a validated Font Metrics baseline-sync decision only for the matching candidate.
- Do not change default generated-source comparator classification globally.
- Do not change `packages/project-generator/**`.

### 4. Test Failure And Success Paths

- Missing decision remains blocking.
- Wrong run/profile/root remains blocking.
- Uncovered path remains blocking.
- Unrelated semantic drift remains blocking.
- Valid scoped Font Metrics expected drift becomes non-blocking only with visual/dependency evidence references.

### 5. Prove And Handoff

- Run focused tests for delivery-runner.
- Run OpenSpec validation, Agent Fabric doctor/generate checks, `git diff --check`, and protected-scope checks.
- Record verification evidence and handoff completion only with no accepted artifact or generated output changes.

## Stop Conditions

- Stop if implementation requires accepted artifact mutation or provider refresh.
- Stop if the only path is to globally make `semantic-output-drift` non-blocking.
- Stop if generated output or `packages/project-generator/**` changes are required.
- Stop if visual evidence cannot be kept mandatory for output-affecting expected drift.
