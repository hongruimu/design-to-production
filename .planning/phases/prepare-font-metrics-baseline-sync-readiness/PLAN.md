---
phase: prepare-font-metrics-baseline-sync-readiness
plan: 01
type: execute
wave: 1
generated_by: codex-gsd-plan-phase
source_change: openspec/changes/prepare-font-metrics-baseline-sync-readiness
handoff: .planning/phases/prepare-font-metrics-baseline-sync-readiness/OPEN_SPEC_HANDOFF.md
risk_class: promotion-readiness evidence governance
review_status: planned
depends_on:
  - openspec/changes/archive/2026-09-06-evaluate-generator-capabilities-promotion-readiness
  - openspec/changes/archive/2026-09-05-implement-generated-source-comparator-dependency-determinism
  - openspec/changes/archive/2026-09-05-tighten-format-only-drift-classification
files_modified:
  - .planning/phases/prepare-font-metrics-baseline-sync-readiness/font-metrics-baseline-sync-readiness-report.md
  - .planning/phases/prepare-font-metrics-baseline-sync-readiness/VERIFICATION.md
  - .planning/phases/prepare-font-metrics-baseline-sync-readiness/SUMMARY.md
  - .planning/ROADMAP.md
  - docs/architecture/project-generator-system-roadmap.md
autonomous: true
requirements:
  - residual-mismatch-baseline-readiness
user_setup: []
must_haves:
  truths:
    - Work mode is promotion-readiness.
    - This phase must not edit packages/**, generated output, accepted baselines, screenshots, provider artifacts, or experiment evidence.
    - Readiness may produce ready-for-baseline-sync, blocked-by-drift, or needs-more-evidence only.
    - Readiness does not promote Font Metrics, replace accepted baselines, prove stable mismatch reduction, or prove global generator improvement.
  artifacts:
    - openspec/changes/prepare-font-metrics-baseline-sync-readiness/tasks.md
    - openspec/changes/prepare-font-metrics-baseline-sync-readiness/specs/residual-mismatch-baseline-readiness/spec.md
    - .planning/phases/prepare-font-metrics-baseline-sync-readiness/font-metrics-baseline-sync-readiness-report.md
    - .planning/phases/prepare-font-metrics-baseline-sync-readiness/VERIFICATION.md
    - .planning/phases/prepare-font-metrics-baseline-sync-readiness/SUMMARY.md
  key_links:
    - .planning/phases/prepare-font-metrics-baseline-sync-readiness/OPEN_SPEC_HANDOFF.md links this phase to the OpenSpec change.
    - docs/architecture/agent-workflow-generator-capability-work-mode-governance.md defines promotion-readiness mode boundaries.
---

<objective>
Evaluate whether the implemented Font Metrics and Fallback capability has enough non-mutating evidence to authorize a future baseline-sync change, without editing business code or accepted baseline artifacts.
</objective>

<execution_context>
@.codex/gsd-core/workflows/execute-plan.md
@.codex/gsd-core/templates/summary.md
</execution_context>

<context>
@.planning/PROJECT.md
@.planning/ROADMAP.md
@.planning/STATE.md
@.planning/phases/prepare-font-metrics-baseline-sync-readiness/CONTEXT.md
@.planning/phases/prepare-font-metrics-baseline-sync-readiness/OPEN_SPEC_HANDOFF.md
@openspec/changes/prepare-font-metrics-baseline-sync-readiness/proposal.md
@openspec/changes/prepare-font-metrics-baseline-sync-readiness/design.md
@openspec/changes/prepare-font-metrics-baseline-sync-readiness/tasks.md
@openspec/changes/prepare-font-metrics-baseline-sync-readiness/specs/residual-mismatch-baseline-readiness/spec.md
@openspec/specs/project-generator-font-metrics-fallback/spec.md
@openspec/specs/residual-mismatch-baseline-readiness/spec.md
@openspec/specs/generator-capability-selection/spec.md
@openspec/specs/generator-capability-work-mode-governance/spec.md
@docs/architecture/project-generator-system-roadmap.md
@docs/architecture/project-generator.md
@docs/architecture/agent-workflow-generator-capability-work-mode-governance.md
@.planning/phases/implement-font-metrics-fallback-capability/SUMMARY.md
@.planning/phases/implement-font-metrics-fallback-capability/VERIFICATION.md
@.planning/phases/evaluate-generator-capabilities-promotion-readiness/SUMMARY.md
@.planning/phases/evaluate-generator-capabilities-promotion-readiness/VERIFICATION.md
@.planning/phases/implement-generated-source-comparator-dependency-determinism/SUMMARY.md
@.planning/phases/tighten-format-only-drift-classification/SUMMARY.md
</context>

## OpenSpec Coverage

- Goals: evaluate Font Metrics baseline-sync readiness, reconcile archived evidence with current comparator semantics, and produce one next safe action.
- Non-Goals: no `packages/**`, no accepted baseline mutation, no provider artifact refresh, no generated output changes, no promotion, no stable mismatch-reduction claim.
- Success Criteria: evidence inventory, generated-source/dependency review, visual evidence review, readiness decision, roadmap/docs update, verification evidence, and clean scope check.
- Guardrails: work mode `promotion-readiness`; separate readiness from `baseline-sync`; record missing evidence as blocker or confidence limit.
- Boundary: planning/evidence/docs only.

## Execution Decomposition

- [x] Inventory archived Font Metrics implementation and readiness evidence.
- [x] Inspect available generated-source/comparator evidence and classify whether current local artifacts are sufficient.
- [x] Review visual safety, visual delta, and capability-effect evidence without generating changed output.
- [x] Write `font-metrics-baseline-sync-readiness-report.md` with decision `ready-for-baseline-sync`, `blocked-by-drift`, or `needs-more-evidence`.
- [x] Update roadmap and architecture docs with the decision and next safe action.
- [x] Complete OpenSpec task checkboxes and record verification evidence.

## Work Mode Guardrail

```text
mode: promotion-readiness
allowed actions: read archived evidence, inspect current non-mutating comparator reports, write planning/readiness docs
forbidden actions: edit packages/**, mutate accepted baselines, refresh provider artifacts, change generated output, promote Font Metrics
required evidence gates: implementation evidence, visual safety/delta/effect review, generated-source drift review, dependency determinism review, architecture drift check
allowed claims: readiness evaluated and next safe action identified
forbidden claims: baseline replacement, promotion, stable mismatch reduction, output behavior change, global generator improvement
```

## Verification

Before declaring this phase complete:

- [x] `npx openspec validate prepare-font-metrics-baseline-sync-readiness --strict`
- [x] `npx openspec validate --all --strict`
- [x] `npx agent-fabric doctor --target .`
- [x] `npx agent-fabric generate --target . --runtime all --check`
- [x] `git diff --check`
- [x] Scope check: no `packages/**`, generated output, accepted baseline, screenshot, provider artifact, or experiment evidence file changed.
