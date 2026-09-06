---
phase: decide-generator-capability-promotion-after-dependency-determinism
plan: 01
type: execute
wave: 1
generated_by: codex-gsd-plan-phase
source_change: openspec/changes/decide-generator-capability-promotion-after-dependency-determinism
handoff: .planning/phases/decide-generator-capability-promotion-after-dependency-determinism/OPEN_SPEC_HANDOFF.md
risk_class: medium planning-only generator capability governance
review_status: reviewed
autonomous: true
requirements:
  - generator-capability-promotion-decision
user_setup: []
files_modified:
  - .planning/phases/decide-generator-capability-promotion-after-dependency-determinism/capability-promotion-decision.md
  - .planning/phases/decide-generator-capability-promotion-after-dependency-determinism/VERIFICATION.md
  - .planning/phases/decide-generator-capability-promotion-after-dependency-determinism/SUMMARY.md
  - openspec/changes/decide-generator-capability-promotion-after-dependency-determinism/tasks.md
  - .planning/ROADMAP.md
must_haves:
  truths:
    - This is a promotion-readiness decision change, not a generator implementation.
    - Do not edit packages/** business code, generated output, accepted baselines, accepted screenshots, provider artifacts, or experiment evidence.
    - Each implemented capability must receive exactly one lifecycle decision.
    - Visual safety, visual delta, capability effect, baseline-sync readiness, holdout evidence, and promotion are separate gates.
    - The result must select one concrete next lifecycle action rather than another generic evaluation loop.
  artifacts:
    - capability-promotion-decision.md with per-capability decision matrix
    - VERIFICATION.md with validation, scope, and no-business-code checks
    - SUMMARY.md with next safe state and allowed/forbidden claims
    - tasks.md updated only where matching evidence exists
---

<objective>
Decide the lifecycle state for Font Metrics, Responsive Constraints, and Layout Stack after dependency determinism, producing one concrete next action without changing generator business code or accepted evidence.
</objective>

<execution_context>
@.codex/gsd-core/workflows/execute-plan.md
@.codex/gsd-core/templates/summary.md
</execution_context>

<context>
@.planning/PROJECT.md
@.planning/ROADMAP.md
@.planning/STATE.md
@.planning/phases/decide-generator-capability-promotion-after-dependency-determinism/CONTEXT.md
@.planning/phases/decide-generator-capability-promotion-after-dependency-determinism/OPEN_SPEC_HANDOFF.md
@openspec/changes/decide-generator-capability-promotion-after-dependency-determinism/proposal.md
@openspec/changes/decide-generator-capability-promotion-after-dependency-determinism/design.md
@openspec/changes/decide-generator-capability-promotion-after-dependency-determinism/tasks.md
@openspec/changes/decide-generator-capability-promotion-after-dependency-determinism/specs/generator-capability-promotion-decision/spec.md
@docs/architecture/project-generator-system-roadmap.md
@docs/architecture/project-generator-capability-system-adversarial-review.md
@docs/architecture/project-generator.md
@openspec/specs/generator-capability-selection/spec.md
@openspec/specs/generator-capability-work-mode-governance/spec.md
@openspec/specs/generated-source-drift-normalization/spec.md
@openspec/specs/project-generator-font-metrics-fallback/spec.md
@openspec/specs/project-generator-responsive-constraints/spec.md
@openspec/specs/project-generator-layout-stack/spec.md
@.planning/phases/implement-font-metrics-fallback-capability/SUMMARY.md
@.planning/phases/implement-font-metrics-fallback-capability/VERIFICATION.md
@.planning/phases/implement-font-metrics-fallback-capability/visual-delta-capability-effect.md
@.planning/phases/prepare-font-metrics-baseline-sync-readiness/SUMMARY.md
@.planning/phases/resolve-font-metrics-runtime-dependency-baseline-drift/runtime-dependency-baseline-drift-decision.md
@.planning/phases/normalize-font-metrics-generated-runtime-dependencies/font-metrics-dependency-normalization-readiness.md
@.planning/phases/implement-generated-runtime-dependency-determinism-policy/SUMMARY.md
@.planning/phases/implement-generated-runtime-dependency-determinism-policy/VERIFICATION.md
@.planning/phases/implement-responsive-constraints-generator-capability/SUMMARY.md
@.planning/phases/implement-responsive-constraints-generator-capability/VERIFICATION.md
@.planning/phases/implement-layout-stack-repeated-section-composition/SUMMARY.md
@.planning/phases/implement-layout-stack-repeated-section-composition/VERIFICATION.md
@.planning/phases/implement-layout-stack-repeated-section-composition/layout-stack-region-delta.json
</context>

## OpenSpec Coverage

- Goals: make direct lifecycle decisions for Font Metrics, Responsive Constraints, and Layout Stack after dependency determinism.
- Non-Goals: no generator implementation, no baseline replacement, no accepted screenshot/provider/evidence mutation, no stable mismatch-reduction claim.
- Success Criteria: each capability receives one allowed decision; rejected decision states are explained; one concrete next change is selected; OpenSpec and Agent Fabric checks pass; no `packages/**` files change.
- Guardrails: Visual Diff Hard Gate is not applicable only because generated output does not change; existing visual evidence is reviewed as decision input; promotion and baseline replacement remain forbidden unless gates pass.
- Boundary: planning/spec/GSD artifacts only; protected scopes include `packages/**`, generated output, accepted baselines, accepted screenshots, provider artifacts, and experiment evidence.

## Execution Steps

1. Characterize archived evidence for Font Metrics, Responsive Constraints, Layout Stack, generated-source drift, dependency determinism, and baseline-sync blockers.
2. Build a per-capability gate matrix covering implementation seam, visual safety, delta/effect, generated-source drift, dependency determinism, baseline-sync, holdout/cross-experiment, architecture drift, and `unclassified` findings.
3. Assign exactly one lifecycle decision for each capability and record rejected alternatives.
4. Select one concrete next change from the resulting decisions; avoid generic evaluation language.
5. Record `capability-promotion-decision.md`, `VERIFICATION.md`, `SUMMARY.md`, update tasks, and update ROADMAP state if needed.
6. Run OpenSpec validation, Agent Fabric doctor/generate checks, diff checks, protected-scope checks, and handoff completion checks.

## Visual Diff Hard Gate

- Required: not-applicable for this change because generated output must not change.
- Existing visual evidence is decision input only.
- If any execution path modifies generated output or makes a mismatch-improvement claim, stop and split into an output-affecting change with fresh Visual Diff Hard Gate evidence.

## Verification Commands

- `npx agent-fabric handoff ready --target . --change decide-generator-capability-promotion-after-dependency-determinism --phase decide-generator-capability-promotion-after-dependency-determinism --check`
- `npx openspec validate decide-generator-capability-promotion-after-dependency-determinism --strict`
- `npx openspec validate --all --strict`
- `npx agent-fabric doctor --target .`
- `npx agent-fabric generate --target . --runtime all --check`
- `git diff --check`
- protected-scope check for `packages/**`, accepted baselines/screenshots/provider artifacts, and experiment evidence
- `npx agent-fabric handoff complete --target . --change decide-generator-capability-promotion-after-dependency-determinism --phase decide-generator-capability-promotion-after-dependency-determinism --check`

## Completion Criteria

- The decision matrix is complete and traceable.
- Each capability has one lifecycle decision.
- One concrete next change is selected.
- No protected implementation or evidence scope changes.
- Handoff completion passes before reporting `ready-to-archive`.
