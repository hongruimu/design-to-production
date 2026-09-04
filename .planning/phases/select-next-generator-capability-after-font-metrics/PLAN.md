---
phase: select-next-generator-capability-after-font-metrics
plan: 01
type: execute
wave: 1
generated_by: codex-gsd-plan-phase
source_change: openspec/changes/select-next-generator-capability-after-font-metrics
handoff: .planning/phases/select-next-generator-capability-after-font-metrics/OPEN_SPEC_HANDOFF.md
risk_class: planning-only generator capability selection
review_status: reviewed
depends_on: []
files_modified:
  - .planning/phases/select-next-generator-capability-after-font-metrics/selection-report.md
  - .planning/phases/select-next-generator-capability-after-font-metrics/VERIFICATION.md
  - .planning/phases/select-next-generator-capability-after-font-metrics/SUMMARY.md
  - docs/architecture/project-generator-system-roadmap.md
  - openspec/changes/select-next-generator-capability-after-font-metrics/tasks.md
autonomous: true
requirements:
  - generator-capability-selection-post-font-metrics
  - generator-capability-selection
user_setup: []
must_haves:
  truths:
    - This phase is planning-only and must not modify packages/** business code or generated experiment evidence.
    - Font Metrics and Fallback is implemented but not promoted to stable generator behavior.
    - Visual safety, visual delta, capability effect, baseline sync, promotion, and allowed/forbidden claims must remain distinct.
    - Layout Stack is a candidate, not the default answer; it must compete against alternatives using evidence-backed scoring.
  artifacts:
    - openspec/changes/select-next-generator-capability-after-font-metrics/proposal.md
    - openspec/changes/select-next-generator-capability-after-font-metrics/design.md
    - openspec/changes/select-next-generator-capability-after-font-metrics/tasks.md
    - openspec/changes/select-next-generator-capability-after-font-metrics/specs/generator-capability-selection-post-font-metrics/spec.md
    - openspec/changes/select-next-generator-capability-after-font-metrics/specs/generator-capability-selection/spec.md
    - .planning/phases/select-next-generator-capability-after-font-metrics/selection-report.md
    - .planning/phases/select-next-generator-capability-after-font-metrics/VERIFICATION.md
    - .planning/phases/select-next-generator-capability-after-font-metrics/SUMMARY.md
  key_links:
    - .planning/phases/select-next-generator-capability-after-font-metrics/OPEN_SPEC_HANDOFF.md links this plan to openspec/changes/select-next-generator-capability-after-font-metrics/tasks.md.
    - docs/architecture/project-generator-system-roadmap.md carries the durable system roadmap.
    - docs/architecture/project-generator-capability-system-adversarial-review.md carries the approved candidate scoring and adversarial review method.
---

<objective>
Produce a post-Font Metrics next-capability selection decision for `project-generator`, or explicitly return `no-selection`, without changing business code or generated output.
</objective>

<execution_context>
@.codex/gsd-core/workflows/execute-plan.md
@.codex/gsd-core/templates/summary.md
</execution_context>

<context>
@.planning/PROJECT.md
@.planning/ROADMAP.md
@.planning/STATE.md
@.planning/phases/select-next-generator-capability-after-font-metrics/CONTEXT.md
@.planning/phases/select-next-generator-capability-after-font-metrics/OPEN_SPEC_HANDOFF.md
@openspec/changes/select-next-generator-capability-after-font-metrics/proposal.md
@openspec/changes/select-next-generator-capability-after-font-metrics/design.md
@openspec/changes/select-next-generator-capability-after-font-metrics/tasks.md
@openspec/changes/select-next-generator-capability-after-font-metrics/specs/generator-capability-selection-post-font-metrics/spec.md
@openspec/changes/select-next-generator-capability-after-font-metrics/specs/generator-capability-selection/spec.md
@docs/architecture/project-generator-system-roadmap.md
@docs/architecture/project-generator-capability-system-adversarial-review.md
@docs/architecture/project-generator.md
@.planning/phases/implement-font-metrics-fallback-capability/SUMMARY.md
@.planning/phases/implement-font-metrics-fallback-capability/VERIFICATION.md
@.planning/phases/implement-font-metrics-fallback-capability/visual-delta-capability-effect.md
</context>

## OpenSpec Coverage

- Goals: reconcile Font Metrics post-state, attribute residual mismatch, score next candidates, record selected/deferred/no-selection decision, and update roadmap wording.
- Non-Goals: no `packages/**` business code, no generated output changes, no baseline replacement, no visual-improvement or promotion claim.
- Success Criteria: selection report records prior capability state, residual attribution, scorecard, decision, follow-up contract, and claim boundaries; roadmap agrees with the decision; validation and drift checks pass.
- Guardrails: preserve thirteen-layer problem-space attribution, `unclassified` visibility, Visual Diff Hard Gate as follow-up requirement for any output-affecting implementation, and OpenSpec/GSD/Fabric ownership boundaries.
- Boundary: OpenSpec change artifacts, GSD phase artifacts, and roadmap documentation only.

## Execution Decomposition

- [x] Characterize Font Metrics post-state, baseline-sync status, visual deltas, and remaining evidence limitations.
- [x] Attribute residual mismatch and generation gaps to owner stage, problem-space category, candidate capability, confidence, evidence, impact, and status.
- [x] Score next candidates: Layout Stack, Responsive Constraints, Asset and Vector Handling, Token and Theme Emission, and Typography stabilization.
- [x] Record a selected/deferred/no-selection decision with rejected alternatives, follow-up Design IR facts, generator seam expectations, fallback behavior, visual evidence requirements, kill criteria, allowed claims, and forbidden claims.
- [x] Update `docs/architecture/project-generator-system-roadmap.md` to reflect the post-Font Metrics next-step decision.
- [x] Mark OpenSpec tasks complete only after verification evidence exists.
- [x] Write GSD `VERIFICATION.md` and `SUMMARY.md` with command evidence and claim boundaries.

## Issue Analysis Guardrail

For any non-trivial issue found while executing this phase, record:

```text
Problem:
Problem Type:
Affected Gate:
Evidence Observed:
First-Principles Impact:
Root Cause:
Adversarial Objections:
Decision:
Minimal Fix:
Durable Fix:
Verification Evidence:
Allowed Claims:
Forbidden Claims:
```

## Verification

## Visual Diff Hard Gate

- Required: not-applicable
- Reason: this phase is planning-only and cannot alter generated page output; it does not modify `packages/**`, generated artifacts, screenshots, accepted baselines, or experiment evidence.

Before declaring this phase complete:

- [x] openspec validate select-next-generator-capability-after-font-metrics --strict
- [x] node --experimental-strip-types ../agent-fabric/src/cli.ts doctor --target .
- [x] node --experimental-strip-types ../agent-fabric/src/cli.ts generate --target . --runtime all --check
- [x] git diff --check
- [x] git status --short -- packages examples confirms no business-code, generated evidence, screenshot, or baseline files changed.

## Success Criteria

- Font Metrics remains explicitly `implementation-complete-not-promoted` unless evidence changes the claim boundary.
- Candidate scoring is evidence-backed and does not default to Layout Stack by intuition.
- Decision output is follow-up-ready and blocks unsafe implementation when evidence is insufficient.
- Visual Diff Hard Gate is not applicable to this planning-only change but required for any selected output-affecting follow-up.
</success_criteria>

<output>
After completion, create `.planning/phases/select-next-generator-capability-after-font-metrics/selection-report.md`, `.planning/phases/select-next-generator-capability-after-font-metrics/VERIFICATION.md`, and `.planning/phases/select-next-generator-capability-after-font-metrics/SUMMARY.md`.
</output>
