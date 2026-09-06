---
phase: resolve-font-metrics-runtime-dependency-baseline-drift
plan: 01
type: execute
wave: 1
generated_by: codex-gsd-plan-phase
source_change: openspec/changes/resolve-font-metrics-runtime-dependency-baseline-drift
handoff: .planning/phases/resolve-font-metrics-runtime-dependency-baseline-drift/OPEN_SPEC_HANDOFF.md
risk_class: promotion-readiness dependency/runtime drift governance
review_status: planned
depends_on:
  - openspec/changes/archive/2026-09-06-prepare-font-metrics-baseline-sync-readiness
  - openspec/changes/archive/2026-09-05-implement-generated-source-comparator-dependency-determinism
  - openspec/changes/archive/2026-09-05-tighten-format-only-drift-classification
files_modified:
  - .planning/phases/resolve-font-metrics-runtime-dependency-baseline-drift/runtime-dependency-baseline-drift-decision.md
  - .planning/phases/resolve-font-metrics-runtime-dependency-baseline-drift/VERIFICATION.md
  - .planning/phases/resolve-font-metrics-runtime-dependency-baseline-drift/SUMMARY.md
  - .planning/ROADMAP.md
  - docs/architecture/project-generator-system-roadmap.md
  - openspec/changes/resolve-font-metrics-runtime-dependency-baseline-drift/tasks.md
autonomous: true
requirements:
  - residual-mismatch-baseline-readiness
user_setup: []
must_haves:
  truths:
    - Work mode is promotion-readiness.
    - This phase is decision-only and non-mutating.
    - This phase must not edit packages/**, generated output, accepted baselines, screenshots, provider artifacts, or experiment evidence.
    - The decision must not claim Font Metrics promotion, stable mismatch reduction, accepted baseline replacement, output behavior change, or global generator improvement.
  artifacts:
    - openspec/changes/resolve-font-metrics-runtime-dependency-baseline-drift/tasks.md
    - openspec/changes/resolve-font-metrics-runtime-dependency-baseline-drift/specs/residual-mismatch-baseline-readiness/spec.md
    - .planning/phases/resolve-font-metrics-runtime-dependency-baseline-drift/runtime-dependency-baseline-drift-decision.md
    - .planning/phases/resolve-font-metrics-runtime-dependency-baseline-drift/VERIFICATION.md
    - .planning/phases/resolve-font-metrics-runtime-dependency-baseline-drift/SUMMARY.md
  key_links:
    - .planning/phases/resolve-font-metrics-runtime-dependency-baseline-drift/OPEN_SPEC_HANDOFF.md links this phase to the OpenSpec change.
    - docs/architecture/project-generator-system-roadmap.md identifies this as the next safe OpenSpec candidate before Font Metrics baseline replacement or promotion.
---

<objective>
Resolve the Font Metrics Experiment 01 dependency/runtime baseline drift blocker by classifying the `@next/font` to `@fontsource/inter` migration and associated lockfile drift, then record the next safe action without mutating generated output or baselines.
</objective>

<execution_context>
@.codex/gsd-core/workflows/execute-plan.md
@.codex/gsd-core/templates/summary.md
</execution_context>

<context>
@.planning/PROJECT.md
@.planning/ROADMAP.md
@.planning/STATE.md
@.planning/phases/resolve-font-metrics-runtime-dependency-baseline-drift/CONTEXT.md
@.planning/phases/resolve-font-metrics-runtime-dependency-baseline-drift/OPEN_SPEC_HANDOFF.md
@openspec/changes/resolve-font-metrics-runtime-dependency-baseline-drift/proposal.md
@openspec/changes/resolve-font-metrics-runtime-dependency-baseline-drift/design.md
@openspec/changes/resolve-font-metrics-runtime-dependency-baseline-drift/tasks.md
@openspec/changes/resolve-font-metrics-runtime-dependency-baseline-drift/specs/residual-mismatch-baseline-readiness/spec.md
@openspec/specs/residual-mismatch-baseline-readiness/spec.md
@openspec/specs/generator-capability-work-mode-governance/spec.md
@docs/architecture/project-generator-system-roadmap.md
@docs/architecture/project-generator.md
@docs/architecture/agent-workflow-generator-capability-work-mode-governance.md
@.planning/phases/prepare-font-metrics-baseline-sync-readiness/font-metrics-baseline-sync-readiness-report.md
@.planning/phases/prepare-font-metrics-baseline-sync-readiness/comparator-reports/experiment-01-cruip-simple-light.conservative.json
@.planning/phases/prepare-font-metrics-baseline-sync-readiness/comparator-reports/experiment-02-generalization-challenge.conservative.json
@.planning/phases/implement-font-metrics-fallback-capability/SUMMARY.md
@.planning/phases/implement-font-metrics-fallback-capability/VERIFICATION.md
@.planning/phases/implement-font-metrics-fallback-capability/visual-delta-capability-effect.md
@.planning/phases/implement-generated-source-comparator-dependency-determinism/generated-source-comparator-characterization.md
</context>

## OpenSpec Coverage

- Goals: classify dependency/runtime drift, record owner-stage attribution, choose one allowed outcome, update roadmap/docs with the next safe action, and preserve claim boundaries.
- Non-Goals: no `packages/**`, no generated output edits, no accepted baseline replacement, no screenshot/provider/evidence mutation, no Font Metrics promotion, no stable mismatch-reduction claim.
- Success Criteria: decision report records manifest diff, lockfile drift, comparator evidence, issue-analysis governance, adversarial objections, final decision, follow-up path, allowed/forbidden claims, verification evidence, and clean scope check.
- Guardrails: `promotion-readiness` work mode; Visual Diff Hard Gate is not-applicable only because no output changes or mismatch-improvement claims occur.
- Boundary: planning/evidence/docs only.

## Execution Steps

1. Inventory archived Font Metrics readiness, comparator reports, implementation evidence, and dependency policy.
2. Extract Experiment 01 package manifest and lockfile drift, distinguishing intentional root dependency migration from transitive lockfile/runtime version drift.
3. Apply issue-analysis governance to classify affected gates, owner stage, root cause, `unclassified` status, and claim boundaries.
4. Decide among `authorized-dependency-migration`, `dependency-normalization-required`, `implementation-adjustment-required`, or `needs-more-evidence`.
5. Produce `runtime-dependency-baseline-drift-decision.md`, `VERIFICATION.md`, and `SUMMARY.md`.
6. Update `.planning/ROADMAP.md` and `docs/architecture/project-generator-system-roadmap.md` with the decision and next safe action.
7. Mark OpenSpec tasks complete only after evidence exists and validation passes.

## Visual Diff Hard Gate

- Required: not-applicable
- Reason: this phase is promotion-readiness and must not change generated output, screenshots, accepted baselines, provider artifacts, or experiment evidence.
- Guard: if execution requires output-affecting changes or mismatch-improvement claims, stop and split a mode-specific implementation or baseline-sync change with fresh visual diff evidence.

## Verification Commands

- `npx agent-fabric handoff ready --target . --change resolve-font-metrics-runtime-dependency-baseline-drift --phase resolve-font-metrics-runtime-dependency-baseline-drift --check`
- `.codex/gsd-core/bin/gsd-tools.cjs query init.execute-phase resolve-font-metrics-runtime-dependency-baseline-drift`
- `npx openspec validate resolve-font-metrics-runtime-dependency-baseline-drift --strict`
- `npx openspec validate --all --strict`
- `npx agent-fabric doctor --target .`
- `npx agent-fabric generate --target . --runtime all --check`
- `git diff --check`
- `(git diff --name-only; git ls-files --others --exclude-standard) | rg '^(packages/|examples/.*/evidence/accepted/|examples/.*/generated/|examples/.*/artifacts/candidates/.*/generated/|examples/.*/artifacts/candidates/.*/artifacts/screenshots/|examples/.*/artifacts/candidates/.*/artifacts/diff/|examples/.*/source/)' || true`
- `npx agent-fabric handoff complete --target . --change resolve-font-metrics-runtime-dependency-baseline-drift --phase resolve-font-metrics-runtime-dependency-baseline-drift --check`
- `npx agent-fabric handoff complete --target . --change resolve-font-metrics-runtime-dependency-baseline-drift --phase resolve-font-metrics-runtime-dependency-baseline-drift --write`

## Completion Criteria

- OpenSpec tasks are checked with matching evidence.
- The dependency/runtime decision is explicit and bounded.
- Next safe action is mode-specific.
- No protected output, baseline, package, or evidence scope changed.
- Handoff completion passes; next safe delivery point is `ready-to-archive`.
