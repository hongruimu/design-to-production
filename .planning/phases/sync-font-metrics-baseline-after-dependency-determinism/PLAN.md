---
phase: sync-font-metrics-baseline-after-dependency-determinism
plan: 01
type: execute
wave: 1
generated_by: codex-gsd-plan-phase
source_change: openspec/changes/sync-font-metrics-baseline-after-dependency-determinism
handoff: .planning/phases/sync-font-metrics-baseline-after-dependency-determinism/OPEN_SPEC_HANDOFF.md
risk_class: medium baseline-sync generator capability governance
review_status: reviewed
autonomous: true
requirements:
  - project-generator-font-metrics-fallback
user_setup: []
files_modified:
  - .planning/phases/sync-font-metrics-baseline-after-dependency-determinism/font-metrics-baseline-sync-decision.md
  - .planning/phases/sync-font-metrics-baseline-after-dependency-determinism/VERIFICATION.md
  - .planning/phases/sync-font-metrics-baseline-after-dependency-determinism/SUMMARY.md
  - openspec/changes/sync-font-metrics-baseline-after-dependency-determinism/tasks.md
  - .planning/ROADMAP.md
must_haves:
  truths:
    - This is baseline-sync, not implementation-iteration, promotion-readiness, or discovery-probe.
    - Do not edit packages/** business code.
    - Do not update accepted artifacts unless the baseline-sync decision is accept and exact files are listed first.
    - Baseline-sync does not prove promotion, stable mismatch reduction, or global generator improvement.
    - If candidate generated-source drift includes non-Font-Metrics capability output, reject or split rather than accepting under Font Metrics authority.
  artifacts:
    - font-metrics-baseline-sync-decision.md with accept/reject/split decision
    - VERIFICATION.md with evidence and protected-scope checks
    - SUMMARY.md with next safe action and allowed/forbidden claims
---

<objective>
Decide whether Font Metrics accepted generated-source and visual baselines can be synced after dependency determinism without changing generator business code or collapsing baseline-sync into promotion.
</objective>

<execution_context>
@.codex/gsd-core/workflows/execute-plan.md
@.codex/gsd-core/templates/summary.md
</execution_context>

<context>
@.planning/PROJECT.md
@.planning/ROADMAP.md
@.planning/STATE.md
@.planning/phases/sync-font-metrics-baseline-after-dependency-determinism/CONTEXT.md
@.planning/phases/sync-font-metrics-baseline-after-dependency-determinism/OPEN_SPEC_HANDOFF.md
@openspec/changes/sync-font-metrics-baseline-after-dependency-determinism/proposal.md
@openspec/changes/sync-font-metrics-baseline-after-dependency-determinism/design.md
@openspec/changes/sync-font-metrics-baseline-after-dependency-determinism/tasks.md
@openspec/changes/sync-font-metrics-baseline-after-dependency-determinism/specs/project-generator-font-metrics-fallback/spec.md
@openspec/specs/project-generator-font-metrics-fallback/spec.md
@openspec/specs/generated-source-drift-normalization/spec.md
@openspec/specs/generator-capability-promotion-decision/spec.md
@docs/architecture/agent-workflow-generator-capability-work-mode-governance.md
@docs/architecture/project-generator-system-roadmap.md
@docs/architecture/project-generator-capability-system-adversarial-review.md
@.planning/phases/implement-font-metrics-fallback-capability/SUMMARY.md
@.planning/phases/implement-font-metrics-fallback-capability/VERIFICATION.md
@.planning/phases/implement-font-metrics-fallback-capability/visual-delta-capability-effect.md
@.planning/phases/prepare-font-metrics-baseline-sync-readiness/SUMMARY.md
@.planning/phases/resolve-font-metrics-runtime-dependency-baseline-drift/runtime-dependency-baseline-drift-decision.md
@.planning/phases/normalize-font-metrics-generated-runtime-dependencies/font-metrics-dependency-normalization-readiness.md
@.planning/phases/implement-generated-runtime-dependency-determinism-policy/generated-runtime-dependency-determinism-report.md
@.planning/phases/implement-generated-runtime-dependency-determinism-policy/VERIFICATION.md
</context>


## OpenSpec Coverage

- Goals: decide Font Metrics baseline-sync after dependency determinism with explicit accept/reject/split outcome.
- Non-Goals: no packages/** implementation, no provider refresh, no promotion, no stable mismatch-reduction claim, no baseline writes without accepted scope.
- Success Criteria: baseline-sync decision artifact exists, accepted write scope is explicit or empty, validation checks pass, and protected scopes are reviewed.
- Guardrails: Visual Diff Hard Gate is required for accepted visual baseline changes; existing visual evidence may support reject/split without accepted writes.
- Boundary: GSD/OpenSpec/evidence decision artifacts only unless the decision is accept and exact accepted artifact writes are listed first.

## Work Mode Declaration

- Mode: `baseline-sync`.
- Why this mode: the previous promotion decision selected Font Metrics as `baseline-sync-required`, and dependency determinism removed the previous direct manifest-range blocker.
- Why other modes are excluded: no `packages/**` code change is authorized, promotion remains separate, and no probe ranking is needed.
- Allowed actions: inspect accepted/candidate artifacts, classify source drift, decide accept/reject/split, update accepted artifacts only after explicit accept decision and exact file list.
- Forbidden actions: generator implementation, provider refresh without separate scope, promotion, stable mismatch-reduction claim, or baseline writes with unresolved non-Font-Metrics drift.
- Visual Diff Hard Gate: required only for accepted visual baseline changes; existing visual reports may support a reject/split decision.

## Execution Steps

1. Characterize accepted Experiment 01/02 baseline artifacts and available post-dependency-determinism candidates.
2. Inspect candidate generated-source comparator reports for Font Metrics-only vs broader capability/source drift.
3. Inspect dependency determinism and visual evidence for candidate runs.
4. Choose one baseline-sync decision: `accept`, `reject`, or `split-investigation`.
5. If `accept`, list exact accepted writes before running baseline update; if not, write no accepted artifacts.
6. Record decision, verification, summary, tasks, and roadmap status.
7. Run validation, protected-scope, and handoff completion checks.

## Verification Commands

- `npx agent-fabric handoff ready --target . --change sync-font-metrics-baseline-after-dependency-determinism --phase sync-font-metrics-baseline-after-dependency-determinism --check`
- `npx openspec validate sync-font-metrics-baseline-after-dependency-determinism --strict`
- `npx openspec validate --all --strict`
- `npx agent-fabric doctor --target .`
- `npx agent-fabric generate --target . --runtime all --check`
- `git diff --check`
- protected-scope diff check for `packages/**` and accepted artifacts
- `npx agent-fabric handoff complete --target . --change sync-font-metrics-baseline-after-dependency-determinism --phase sync-font-metrics-baseline-after-dependency-determinism --check`

## Completion Criteria

- Baseline-sync decision is complete and traceable.
- Accepted artifacts are unchanged unless the decision is `accept` with an exact write list.
- OpenSpec tasks are complete only with matching evidence.
- Handoff completion passes before reporting `ready-to-archive`.
