---
phase: create-font-metrics-deterministic-baseline-sync-candidate
plan: 01
type: execute
wave: 1
generated_by: codex-gsd-plan-phase
source_change: openspec/changes/create-font-metrics-deterministic-baseline-sync-candidate
handoff: .planning/phases/create-font-metrics-deterministic-baseline-sync-candidate/OPEN_SPEC_HANDOFF.md
risk_class: medium baseline-sync generator capability governance
review_status: reviewed
autonomous: true
requirements:
  - project-generator-font-metrics-fallback
user_setup: []
files_modified:
  - .planning/phases/create-font-metrics-deterministic-baseline-sync-candidate/font-metrics-deterministic-baseline-sync-candidate-decision.md
  - .planning/phases/create-font-metrics-deterministic-baseline-sync-candidate/VERIFICATION.md
  - .planning/phases/create-font-metrics-deterministic-baseline-sync-candidate/SUMMARY.md
  - openspec/changes/create-font-metrics-deterministic-baseline-sync-candidate/tasks.md
  - .planning/ROADMAP.md
must_haves:
  truths:
    - This is baseline-sync, not implementation-iteration, promotion-readiness, or discovery-probe.
    - Do not edit packages/** business code unless the change stops and splits.
    - Do not update accepted baseline, accepted screenshot, accepted generated-source, provider, or evidence artifacts.
    - A candidate-ready decision requires Font Metrics-only scope, deterministic exact dependencies, generated-source drift classification, and Visual Diff Hard Gate evidence.
    - Candidate evidence does not prove promotion, stable mismatch reduction, accepted baseline replacement, or global generator improvement.
  artifacts:
    - font-metrics-deterministic-baseline-sync-candidate-decision.md with candidate-ready/candidate-blocked/split-required decision
    - VERIFICATION.md with visual/source/dependency evidence and protected-scope checks
    - SUMMARY.md with next safe action and allowed/forbidden claims
---

<objective>
Create or classify a deterministic Font Metrics-only baseline-sync candidate so a later baseline-sync change can safely reconsider accepted baseline replacement without accepting unrelated generator drift.
</objective>

<execution_context>
@.codex/gsd-core/workflows/execute-plan.md
@.codex/gsd-core/templates/summary.md
</execution_context>

<context>
@.planning/PROJECT.md
@.planning/ROADMAP.md
@.planning/STATE.md
@.planning/phases/create-font-metrics-deterministic-baseline-sync-candidate/CONTEXT.md
@.planning/phases/create-font-metrics-deterministic-baseline-sync-candidate/OPEN_SPEC_HANDOFF.md
@openspec/changes/create-font-metrics-deterministic-baseline-sync-candidate/proposal.md
@openspec/changes/create-font-metrics-deterministic-baseline-sync-candidate/design.md
@openspec/changes/create-font-metrics-deterministic-baseline-sync-candidate/tasks.md
@openspec/changes/create-font-metrics-deterministic-baseline-sync-candidate/specs/project-generator-font-metrics-fallback/spec.md
@openspec/specs/project-generator-font-metrics-fallback/spec.md
@openspec/specs/generated-source-drift-normalization/spec.md
@openspec/specs/generator-capability-promotion-decision/spec.md
@docs/architecture/agent-workflow-generator-capability-work-mode-governance.md
@docs/architecture/project-generator-system-roadmap.md
@docs/architecture/project-generator-capability-system-adversarial-review.md
@.planning/phases/sync-font-metrics-baseline-after-dependency-determinism/font-metrics-baseline-sync-decision.md
@.planning/phases/sync-font-metrics-baseline-after-dependency-determinism/VERIFICATION.md
@.planning/phases/implement-font-metrics-fallback-capability/SUMMARY.md
@.planning/phases/implement-font-metrics-fallback-capability/VERIFICATION.md
@.planning/phases/implement-generated-runtime-dependency-determinism-policy/generated-runtime-dependency-determinism-report.md
@.planning/phases/implement-generated-runtime-dependency-determinism-policy/VERIFICATION.md
</context>

## OpenSpec Coverage

- Goals: produce or explicitly fail to produce a candidate that is both Font Metrics-scoped and dependency-deterministic.
- Non-Goals: no accepted baseline update, no promotion, no stable mismatch-reduction claim, no broad generator rewrite, and no unrelated capability acceptance.
- Success Criteria: candidate decision artifact records `candidate-ready`, `candidate-blocked`, or `split-required`; visual/source/dependency evidence supports that decision; validation and drift checks pass.
- Guardrails: Visual Diff Hard Gate is required for `candidate-ready`; passing visual diff cannot override source or dependency contamination.
- Boundary: candidate-scoped artifacts and GSD/OpenSpec evidence only; no `packages/**` business-code edit unless stopped and split.

## Work Mode Declaration

- Mode: `baseline-sync`.
- Why this mode: this phase prepares candidate evidence for a later accepted baseline update decision after a prior `split-investigation` baseline-sync result.
- Why other modes are excluded: this phase must not implement new default generator behavior, does not decide promotion readiness, and is not an exploratory discovery probe because Font Metrics is already the selected capability.
- Allowed actions: inspect prior candidates, produce/reuse candidate-scoped generated artifacts, classify source/dependency/visual evidence, record a candidate eligibility decision, and update planning artifacts.
- Forbidden actions: accepted artifact writes, package business-code changes without split, provider refresh without user command, promotion, stable mismatch-reduction claims, or global generator improvement claims.
- Output-affecting status: candidate artifacts may be output-affecting, but accepted/default behavior must not change.
- Visual Diff Hard Gate: required for `candidate-ready`; a blocked/split decision may cite missing or contaminated visual evidence as the blocker.

## Execution Plan

### Step 1 — Characterize Existing Evidence

- Read archived baseline-sync split decision and previous Font Metrics/dependency determinism evidence.
- Inventory old Font Metrics candidates and post-dependency deterministic candidates.
- Identify allowed Font Metrics-only generated-source drift and disallowed unrelated semantic drift.
- Record any unresolved `unclassified` source, dependency, or visual findings.

### Step 2 — Select Candidate Path

- Choose whether an existing candidate can be made eligible by evidence classification alone.
- If no existing candidate is clean, determine whether a candidate-scoped replay can be run without provider credentials or package code changes.
- Reject old candidates if they still contain broad dependency ranges.
- Reject current candidates if they include Responsive Constraints, Layout Stack, or unrelated semantic generated-source drift.

### Step 3 — Contract Candidate Evidence

- Write `font-metrics-deterministic-baseline-sync-candidate-decision.md` with candidate decision, evidence paths, source/dependency classification, visual evidence, protected-scope review, allowed claims, and forbidden claims.
- Keep baseline acceptance and promotion boundaries explicit.

### Step 4 — Compile Candidate Artifacts Or Blocker

- Produce candidate-scoped artifacts only if the candidate path is scope-clean and does not require a split.
- If clean candidate creation requires package changes or unsupported generator flagging, record `split-required` and the exact next change rather than changing business code inside this phase.
- Do not touch accepted baseline/evidence paths.

### Step 5 — Prove And Handoff

- Run OpenSpec validation, Agent Fabric doctor/generate checks, `git diff --check`, protected-scope checks, and handoff ready/complete checks.
- For `candidate-ready`, verify visual diff evidence includes generated project artifacts, browser render evidence, target/generated screenshots, visual diff or mismatch report, threshold, viewport, command, timestamp, and artifact paths.
- For `candidate-blocked` or `split-required`, verify the blocker is classified and the next safe action is concrete.

## Review Notes

- The likely safe result may be `split-required` if the current generator has no existing way to replay Font Metrics-only output after later capabilities were added.
- This phase should avoid becoming a broad mechanism for accepting current generator output as Font Metrics evidence.
- If candidate isolation requires a new code seam, that should be a separate implementation-iteration change with bounded scope.
