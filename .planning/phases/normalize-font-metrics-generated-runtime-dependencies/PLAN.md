---
phase: normalize-font-metrics-generated-runtime-dependencies
plan: 01
type: execute
wave: 1
generated_by: codex-gsd-plan-phase
source_change: openspec/changes/normalize-font-metrics-generated-runtime-dependencies
handoff: .planning/phases/normalize-font-metrics-generated-runtime-dependencies/OPEN_SPEC_HANDOFF.md
risk_class: promotion-readiness dependency-normalization preflight
review_status: planned
depends_on:
  - openspec/changes/archive/2026-09-06-resolve-font-metrics-runtime-dependency-baseline-drift
  - openspec/changes/archive/2026-09-06-prepare-font-metrics-baseline-sync-readiness
  - openspec/changes/archive/2026-09-05-implement-generated-source-comparator-dependency-determinism
files_modified:
  - .planning/phases/normalize-font-metrics-generated-runtime-dependencies/font-metrics-dependency-normalization-readiness.md
  - .planning/phases/normalize-font-metrics-generated-runtime-dependencies/VERIFICATION.md
  - .planning/phases/normalize-font-metrics-generated-runtime-dependencies/SUMMARY.md
  - .planning/ROADMAP.md
  - docs/architecture/project-generator-system-roadmap.md
  - openspec/changes/normalize-font-metrics-generated-runtime-dependencies/tasks.md
autonomous: true
requirements:
  - residual-mismatch-baseline-readiness
user_setup: []
must_haves:
  truths:
    - Work mode is promotion-readiness.
    - This phase is a non-mutating dependency-normalization preflight.
    - This phase must not edit packages/**, generated output, accepted baselines, screenshots, provider artifacts, or experiment evidence.
    - This phase must not claim Font Metrics promotion, accepted baseline replacement, stable mismatch reduction, output behavior change, or global generator improvement.
  artifacts:
    - openspec/changes/normalize-font-metrics-generated-runtime-dependencies/tasks.md
    - openspec/changes/normalize-font-metrics-generated-runtime-dependencies/specs/residual-mismatch-baseline-readiness/spec.md
    - .planning/phases/normalize-font-metrics-generated-runtime-dependencies/font-metrics-dependency-normalization-readiness.md
    - .planning/phases/normalize-font-metrics-generated-runtime-dependencies/VERIFICATION.md
    - .planning/phases/normalize-font-metrics-generated-runtime-dependencies/SUMMARY.md
  key_links:
    - .planning/phases/normalize-font-metrics-generated-runtime-dependencies/OPEN_SPEC_HANDOFF.md links this phase to the OpenSpec change.
    - docs/architecture/project-generator-system-roadmap.md names dependency normalization as the next safe action before Font Metrics baseline replacement or promotion.
---

<objective>
Evaluate whether existing Font Metrics dependency evidence can isolate the authorized `@fontsource/inter` root manifest migration from unrelated Experiment 01 lockfile/runtime dependency drift, and record the next safe baseline-sync action without mutating generated output or baselines.
</objective>

<execution_context>
@.codex/gsd-core/workflows/execute-plan.md
@.codex/gsd-core/templates/summary.md
</execution_context>

<context>
@.planning/PROJECT.md
@.planning/ROADMAP.md
@.planning/STATE.md
@.planning/phases/normalize-font-metrics-generated-runtime-dependencies/CONTEXT.md
@.planning/phases/normalize-font-metrics-generated-runtime-dependencies/OPEN_SPEC_HANDOFF.md
@openspec/changes/normalize-font-metrics-generated-runtime-dependencies/proposal.md
@openspec/changes/normalize-font-metrics-generated-runtime-dependencies/design.md
@openspec/changes/normalize-font-metrics-generated-runtime-dependencies/tasks.md
@openspec/changes/normalize-font-metrics-generated-runtime-dependencies/specs/residual-mismatch-baseline-readiness/spec.md
@openspec/specs/residual-mismatch-baseline-readiness/spec.md
@openspec/specs/generator-capability-work-mode-governance/spec.md
@docs/architecture/project-generator-system-roadmap.md
@docs/architecture/agent-workflow-generator-capability-work-mode-governance.md
@.planning/phases/resolve-font-metrics-runtime-dependency-baseline-drift/runtime-dependency-baseline-drift-decision.md
@.planning/phases/prepare-font-metrics-baseline-sync-readiness/font-metrics-baseline-sync-readiness-report.md
@.planning/phases/prepare-font-metrics-baseline-sync-readiness/comparator-reports/experiment-01-cruip-simple-light.conservative.json
@.planning/phases/prepare-font-metrics-baseline-sync-readiness/comparator-reports/experiment-02-generalization-challenge.conservative.json
@.planning/phases/implement-generated-source-comparator-dependency-determinism/generated-source-comparator-characterization.md
</context>

## OpenSpec Coverage

- Goals: classify dependency-normalization readiness, isolate root migration from lockfile drift, record one outcome, and define next safe baseline-sync action.
- Non-Goals: no `packages/**`, no generated output changes, no accepted baseline updates, no screenshot/provider/evidence mutation, no Font Metrics promotion, no stable mismatch-reduction claim.
- Success Criteria: readiness report records manifest maps, lockfile changed entries, dependency normalization analysis, owner attribution, final decision, next safe action, and claim boundaries.
- Guardrails: `promotion-readiness` work mode; Visual Diff Hard Gate is not-applicable only because no output changes or mismatch-improvement claims occur.
- Boundary: planning/evidence/docs only.

## Execution Steps

1. Inventory archived runtime dependency decision, prior readiness report, comparator outputs, and dependency policy.
2. Extract accepted and candidate package manifest dependency maps.
3. Extract Experiment 01 lockfile changed package entries and classify authorized root migration versus unrelated transitive drift.
4. Evaluate `ready-for-baseline-sync-preflight`, `dependency-normalization-blocked`, `implementation-adjustment-required`, and `needs-more-evidence`.
5. Produce `font-metrics-dependency-normalization-readiness.md`, `VERIFICATION.md`, and `SUMMARY.md`.
6. Update `.planning/ROADMAP.md` and `docs/architecture/project-generator-system-roadmap.md` with the readiness outcome and next safe action.
7. Mark OpenSpec tasks complete only after evidence exists and validation passes.

## Visual Diff Hard Gate

- Required: not-applicable
- Reason: this phase is promotion-readiness and must not change generated output, screenshots, accepted baselines, provider artifacts, or experiment evidence.
- Guard: if execution requires output-affecting changes or mismatch-improvement claims, stop and split a mode-specific implementation or baseline-sync change with fresh visual diff evidence.

## Verification Commands

- `npx agent-fabric handoff ready --target . --change normalize-font-metrics-generated-runtime-dependencies --phase normalize-font-metrics-generated-runtime-dependencies --check`
- `.codex/gsd-core/bin/gsd-tools.cjs query init.execute-phase normalize-font-metrics-generated-runtime-dependencies`
- `npx openspec validate normalize-font-metrics-generated-runtime-dependencies --strict`
- `npx openspec validate --all --strict`
- `npx agent-fabric doctor --target .`
- `npx agent-fabric generate --target . --runtime all --check`
- `git diff --check`
- `(git diff --name-only; git ls-files --others --exclude-standard) | rg '^(packages/|examples/.*/evidence/accepted/|examples/.*/generated/|examples/.*/artifacts/candidates/.*/generated/|examples/.*/artifacts/candidates/.*/artifacts/screenshots/|examples/.*/artifacts/candidates/.*/artifacts/diff/|examples/.*/source/)' || true`
- `npx agent-fabric handoff complete --target . --change normalize-font-metrics-generated-runtime-dependencies --phase normalize-font-metrics-generated-runtime-dependencies --check`
- `npx agent-fabric handoff complete --target . --change normalize-font-metrics-generated-runtime-dependencies --phase normalize-font-metrics-generated-runtime-dependencies --write`

## Completion Criteria

- OpenSpec tasks are checked with matching evidence.
- The dependency-normalization readiness outcome is explicit and bounded.
- Next safe action is mode-specific.
- No protected output, baseline, package, or evidence scope changed.
- Handoff completion passes; next safe delivery point is `ready-to-archive`.
