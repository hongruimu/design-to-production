---
phase_id: sync-font-metrics-baseline-with-explicit-drift-decision
change_id: sync-font-metrics-baseline-with-explicit-drift-decision
source_change: openspec/changes/sync-font-metrics-baseline-with-explicit-drift-decision
handoff: .planning/phases/sync-font-metrics-baseline-with-explicit-drift-decision/OPEN_SPEC_HANDOFF.md
generated_by: gsd-plan-phase-codex
review_status: ready
risk_class: high
work_mode: baseline-sync
requirements:
  - project-generator-font-metrics-fallback: Font Metrics baseline-sync consumes explicit drift decisions
  - generated-source-drift-normalization: Baseline-sync acceptance requires applied scoped drift decision evidence
status: ready-for-execution
updated_at: 2026-09-07T00:00:00+08:00
---

# Plan: sync-font-metrics-baseline-with-explicit-drift-decision

## OpenSpec Coverage

- **Goal:** execute a governed Font Metrics baseline-sync decision using explicit drift decision evidence and official update gates.
- **Non-Goals:** no `packages/**` business code edits, no default generator behavior changes, no provider refresh without user-run token commands, no Font Metrics promotion, no stable mismatch-reduction claim, and no global generator improvement claim.
- **Success Criteria:** each evaluated candidate exits as `accept`, `reject`, or `split-investigation`; accepted artifacts are updated only if Visual Diff, dependency determinism, generated-source drift decision, official update eligibility, exact scope, and protected-scope gates pass.
- **Boundary:** work is limited to baseline-sync artifacts, evidence, accepted baselines if accepted, OpenSpec/GSD records, and validation outputs.
- **Guardrails:** Visual Diff Hard Gate is required before any accepted visual/source baseline replacement; generated-source drift decisions are not promotion proof; missing/invalid evidence fails closed.

## Work Mode Declaration

- Mode: `baseline-sync`.
- Why this mode: the active question is whether deterministic Font Metrics replay candidates can replace accepted baselines through official gates.
- Why other modes are excluded: `implementation-iteration` would change code; `promotion-readiness` would decide capability promotion; `discovery-probe` would explore candidates. This phase is scoped to accepted baseline replacement only.
- Allowed actions: inspect/cite replay evidence, create or cite scoped drift decision artifacts, run official baseline update/evaluation commands, update accepted artifacts only after an explicit passing decision, record evidence and summary.
- Forbidden actions: edit `packages/**`, modify default generator behavior, manually copy accepted artifacts outside official update commands, refresh provider/token evidence without user command results, promote Font Metrics, claim stable mismatch reduction, or weaken global semantic drift.
- Required evidence gates: candidate provenance, deterministic dependency evidence, explicit generated-source drift decision, Visual Diff Hard Gate evidence, official update eligibility, exact accepted artifact manifest diff, protected-scope review, OpenSpec validation, Agent Fabric doctor/generate, architecture drift review.
- Output-affecting status: potentially yes for accepted baseline artifacts only if gates pass; no generated business code output logic changes are allowed.
- Visual Diff Hard Gate: required.
- Stop/split conditions: missing provider/user-only evidence, invalid drift decision, stale/missing/failing visual evidence, dependency nondeterminism, unrelated semantic drift, high-impact `unclassified`, official update ineligible, or need for `packages/**` changes.

## Execution Plan

### 1. Characterize Candidate Inputs

- Read prior replay and decision-path GSD summaries and verification files.
- Locate deterministic Font Metrics replay candidate roots and reports for Experiment 01 and Experiment 02.
- Identify accepted baseline manifests, generated-source roots, visual reports, dependency reports, and comparator reports.
- Determine whether a user-only provider/token command is required before proceeding.

### 2. Build Or Cite Drift Decisions

- For each selected replay candidate, create or cite `generated-source-baseline-sync-drift-decision.json`.
- Bind decisions to experiment id, run id, `font-metrics-baseline-candidate`, accepted root, candidate root, changed paths, owner, and evidence references.
- Reject or split candidates with unrelated semantic drift, high-impact `unclassified`, missing visual/dependency evidence, or invalid decision scope.

### 3. Run Official Baseline-Sync Path

- Run official baseline update/evaluation command(s) for selected candidates.
- Verify candidate evaluation consumes the explicit decision seam and reports accurate update eligibility.
- If all gates pass, update only the exact accepted artifact scope through the official command.
- If any gate fails, leave accepted artifacts unchanged and record `reject` or `split-investigation`.

### 4. Prove Effects And Scope

- Record Visual Diff Hard Gate evidence: generated project artifacts, browser render evidence, target/generated screenshots, visual diff or mismatch report, threshold, viewport, command, timestamp, and result.
- Record dependency determinism evidence and generated-source comparator/decision evidence.
- Record exact accepted artifact diff, or prove no accepted artifacts changed for non-accept outcomes.
- Confirm no `packages/**` files changed.

### 5. Complete Handoff

- Update OpenSpec tasks only after matching evidence exists.
- Write `VERIFICATION.md` with command-result table and gate outcomes.
- Write `SUMMARY.md` with decision outcome, changed artifact scope, allowed claims, forbidden claims, and next action.
- Run OpenSpec validation, Agent Fabric doctor/generate checks, `git diff --check`, and handoff completion checks.

## Stop Conditions

- Stop and provide exact user command if credentials, Figma token, provider refresh, or network-only evidence is required.
- Stop and split if code changes under `packages/**` are required.
- Stop and split if candidate evidence is contaminated by non-Font-Metrics capability drift.
- Stop if Visual Diff Hard Gate cannot be satisfied before accepted artifact replacement.
