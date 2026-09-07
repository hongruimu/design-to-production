---
phase_id: sync-font-metrics-baseline-from-replay-candidates
change_id: sync-font-metrics-baseline-from-replay-candidates
source_change: openspec/changes/sync-font-metrics-baseline-from-replay-candidates
handoff: .planning/phases/sync-font-metrics-baseline-from-replay-candidates/OPEN_SPEC_HANDOFF.md
generated_by: gsd-plan-phase-codex
review_status: ready
risk_class: medium
work_mode: baseline-sync
requirements:
  - project-generator-font-metrics-fallback: Font Metrics baseline-sync uses deterministic replay candidates
status: ready-for-execution
updated_at: 2026-09-07T00:00:00+08:00
---

# Plan: sync-font-metrics-baseline-from-replay-candidates

## OpenSpec Coverage

- **Goal:** evaluate `font-metrics-replay-exp01-v3` and `font-metrics-replay-exp02-v2` as deterministic Font Metrics-only baseline-sync candidates.
- **Non-Goals:** no `packages/**` edits, no default generator behavior change, no promotion, no stable mismatch-reduction claim, and no global generator improvement claim.
- **Success Criteria:** produce an explicit `accept`, `reject`, or `split-investigation` baseline-sync decision with candidate provenance, visual evidence, source drift classification, dependency determinism status, accepted artifact scope, allowed claims, and forbidden claims.
- **Guardrails:** accepted artifact writes are allowed only after exact source-to-target manifest is recorded and all baseline-sync gates pass.
- **Boundary:** OpenSpec/GSD planning and scoped accepted artifact synchronization only; package implementation is protected.

## Work Mode Declaration

- Mode: `baseline-sync`.
- Why this mode: this phase decides whether Font Metrics-only replay candidates can replace accepted baselines.
- Why other modes are excluded: implementation-iteration would change generator code, promotion-readiness would evaluate promotion rather than baseline replacement, and discovery-probe would rank new candidates rather than evaluate already-produced replay candidates.
- Allowed actions: inspect replay candidates, classify generated-source drift, verify visual and dependency evidence, write a baseline-sync decision, and update accepted artifacts only if explicitly accepted.
- Forbidden actions: package code edits, default generator behavior changes, provider refresh without user-run evidence, promotion, stable mismatch-reduction claims, global improvement claims, or accepted writes with blocking drift.
- Visual Diff Hard Gate: required before accepted visual artifact mutation.

## Execution Plan

### 1. Characterize Candidate And Accepted Evidence

- Inventory Experiment 01 and Experiment 02 replay candidate artifacts.
- Inventory current accepted generated-source, reports, manifests, screenshots, and visual baselines.
- Confirm candidates were produced with `generationProfile=font-metrics-baseline-candidate`.
- Record visual mismatch results and evidence paths.

### 2. Classify Source And Dependency Drift

- Compare candidate generated package manifests and lockfiles with accepted generated source.
- Compare source files that could be affected by Font Metrics.
- Classify drift as Font Metrics expected, metadata/path-only, dependency-deterministic, semantic unrelated, or high-impact `unclassified`.
- Block accepted writes if drift is semantic unrelated, dependency-nondeterministic, missing, or high-impact `unclassified`.

### 3. Decide Baseline-Sync Outcome

- Choose exactly one decision: `accept`, `reject`, or `split-investigation`.
- For `accept`, list exact source-to-target artifact copy manifest before copying.
- For `reject` or `split-investigation`, leave accepted artifacts unchanged and record concrete blocker plus next safe action.

### 4. Apply Scoped Accepted Artifact Sync If Accepted

- Do not edit `packages/**`.
- Do not refresh provider source artifacts.
- If accepted, copy only files listed in the accepted manifest.
- If not accepted, update only GSD/OpenSpec planning evidence and roadmap state.

### 5. Prove And Handoff

- Run OpenSpec validation, Agent Fabric doctor/generate checks, `git diff --check`, and protected-scope checks.
- Verify visual diff evidence remains recorded for any accepted visual baseline changes.
- Run handoff ready and complete checks only after the decision and required evidence are recorded.

## Stop Conditions

- Stop if replay evidence is missing or stale and requires user-only token/provider commands.
- Stop if source drift includes non-Font-Metrics semantic changes.
- Stop if dependency drift is not deterministic.
- Stop if accepted artifact scope cannot be enumerated exactly.
- Stop if work requires package code changes or broader baseline synchronization.
