---
phase: investigate-generated-source-drift-normalization
plan: 01
type: execute
wave: 1
generated_by: codex-gsd-plan-phase
source_change: openspec/changes/investigate-generated-source-drift-normalization
handoff: .planning/phases/investigate-generated-source-drift-normalization/OPEN_SPEC_HANDOFF.md
risk_class: planning-only evidence investigation
review_status: reviewed
depends_on: []
files_modified:
  - .planning/phases/investigate-generated-source-drift-normalization/generated-source-drift-normalization-report.md
  - .planning/phases/investigate-generated-source-drift-normalization/VERIFICATION.md
  - .planning/phases/investigate-generated-source-drift-normalization/SUMMARY.md
  - openspec/changes/investigate-generated-source-drift-normalization/tasks.md
  - docs/architecture/project-generator-system-roadmap.md
autonomous: true
requirements:
  - generated-source-drift-normalization
  - residual-mismatch-baseline-readiness
user_setup: []
must_haves:
  truths:
    - This phase is a planning/evidence investigation and must not modify packages/** business code or examples/** generated artifacts, screenshots, accepted baselines, or experiment evidence.
    - Generated-source readiness, visual safety, visual delta, capability effect, baseline replacement, and promotion claims must stay separate.
    - Metadata/path drift and dependency lock drift are not automatically acceptable; they need deterministic, non-rendering evidence before normalization or acceptance.
    - Semantic unrelated drift and unclassified drift block baseline replacement and output capability selection until explained, split, or scoped into a future implementation change.
  artifacts:
    - openspec/changes/investigate-generated-source-drift-normalization/proposal.md
    - openspec/changes/investigate-generated-source-drift-normalization/design.md
    - openspec/changes/investigate-generated-source-drift-normalization/tasks.md
    - openspec/changes/investigate-generated-source-drift-normalization/specs/generated-source-drift-normalization/spec.md
    - openspec/changes/investigate-generated-source-drift-normalization/specs/residual-mismatch-baseline-readiness/spec.md
    - .planning/phases/investigate-generated-source-drift-normalization/generated-source-drift-normalization-report.md
    - .planning/phases/investigate-generated-source-drift-normalization/VERIFICATION.md
    - .planning/phases/investigate-generated-source-drift-normalization/SUMMARY.md
  key_links:
    - .planning/phases/investigate-generated-source-drift-normalization/OPEN_SPEC_HANDOFF.md links this plan to openspec/changes/investigate-generated-source-drift-normalization/tasks.md.
    - .planning/phases/assess-residual-mismatch-baseline-readiness/residual-readiness-report.md is the source decision that requested this investigation.
    - docs/architecture/project-generator-system-roadmap.md owns the durable generator evolution queue.
---

<objective>
Classify Experiment 01/02 Font Metrics generated-source drift, define normalization and baseline-sync decisions, and decide whether output capability selection can safely resume.
</objective>

<execution_context>
@.codex/gsd-core/workflows/execute-plan.md
@.codex/gsd-core/templates/summary.md
</execution_context>

<context>
@.planning/PROJECT.md
@.planning/ROADMAP.md
@.planning/STATE.md
@.planning/phases/investigate-generated-source-drift-normalization/CONTEXT.md
@.planning/phases/investigate-generated-source-drift-normalization/OPEN_SPEC_HANDOFF.md
@openspec/changes/investigate-generated-source-drift-normalization/proposal.md
@openspec/changes/investigate-generated-source-drift-normalization/design.md
@openspec/changes/investigate-generated-source-drift-normalization/tasks.md
@openspec/changes/investigate-generated-source-drift-normalization/specs/generated-source-drift-normalization/spec.md
@openspec/changes/investigate-generated-source-drift-normalization/specs/residual-mismatch-baseline-readiness/spec.md
@docs/architecture/project-generator-system-roadmap.md
@docs/architecture/project-generator-capability-system-adversarial-review.md
@docs/architecture/project-generator.md
@docs/architecture/verification-loop.md
@.planning/phases/assess-residual-mismatch-baseline-readiness/residual-readiness-report.md
</context>

## OpenSpec Coverage

- Goals: inventory generated-source drift, classify drift by semantic risk, define per-class policy outcomes, decide baseline-sync readiness, and identify the next safe action.
- Boundary: write only GSD phase artifacts, OpenSpec task checkboxes, and roadmap wording if needed; do not modify `packages/**`, `examples/**`, generated outputs, screenshots, accepted baselines, or experiment evidence.
- Non-Goals: no `packages/**` business code, no generated output changes, no baseline replacement, no screenshot or evidence mutation, no output capability implementation or promotion claim.
- Success Criteria: report records drift inventory, taxonomy, decision policy, baseline-sync outcome, owner routing, issue analysis, allowed claims, forbidden claims, and follow-up routing; OpenSpec validation and Agent Fabric checks pass.
- Guardrails: preserve the five-step loop, keep `unclassified` visible, record Visual Diff Hard Gate as not-applicable only because this phase cannot alter generated page output, and verify `packages/**` plus `examples/**` remain untouched.

## Execution Steps

1. Characterize accepted and Font Metrics candidate generated-source roots for Experiment 01 and Experiment 02 using existing manifests and read-only diff commands.
2. Record changed, added, removed, and excluded files, with explicit `.next` and `node_modules` exclusion rationale.
3. Classify each drift item as `metadata-path-drift`, `dependency-lock-drift`, `expected-capability-drift`, `semantic-unrelated-drift`, or `unclassified`.
4. Map high-impact drift to owner stage and thirteen-layer project-generator problem-space category when possible.
5. Decide per-class policy: `ignore`, `normalize`, `accept`, `reject`, or `split-investigation`.
6. Produce `.planning/phases/investigate-generated-source-drift-normalization/generated-source-drift-normalization-report.md` with evidence, adversarial objections, baseline-sync decision, capability-selection decision, and claim boundaries.
7. Update `docs/architecture/project-generator-system-roadmap.md` only if the investigation changes durable queue wording or next safe requirement.
8. Record `VERIFICATION.md` and `SUMMARY.md`, then mark OpenSpec tasks complete only after evidence and checks pass.

## Visual Diff Hard Gate

- Required: not-applicable
- Reason: this phase is planning/evidence-only and must not alter generated page output, `packages/**`, generated artifacts, screenshots, accepted baselines, or experiment evidence.
- Guard: if execution requires output-affecting changes, stop and split a new implementation change with fresh browser screenshot and visual diff evidence.

## Verification Commands

- `node --experimental-strip-types ../agent-fabric/src/cli.ts handoff ready --target . --change investigate-generated-source-drift-normalization --phase investigate-generated-source-drift-normalization --check`
- `.codex/gsd-core/bin/gsd-tools.cjs query init.execute-phase investigate-generated-source-drift-normalization`
- `openspec validate investigate-generated-source-drift-normalization --strict`
- `node --experimental-strip-types ../agent-fabric/src/cli.ts doctor --target .`
- `node --experimental-strip-types ../agent-fabric/src/cli.ts generate --target . --runtime all --check`
- `git diff --check`
- `git status --short -- packages examples`
- `node --experimental-strip-types ../agent-fabric/src/cli.ts handoff complete --target . --change investigate-generated-source-drift-normalization --phase investigate-generated-source-drift-normalization --check`
- `node --experimental-strip-types ../agent-fabric/src/cli.ts handoff complete --target . --change investigate-generated-source-drift-normalization --phase investigate-generated-source-drift-normalization --write`

## Completion Criteria

- OpenSpec tasks are all checked.
- GSD report, verification, and summary artifacts exist.
- Baseline-sync decision is explicit.
- Output capability selection is either unblocked with exact preconditions or remains blocked with the next safe follow-up.
- No business code, generated evidence, screenshots, or baselines changed.
- Handoff completion check and write pass; next safe delivery point is `ready-to-archive`.
