---
phase: evaluate-generator-capabilities-promotion-readiness
plan: 01
type: execute
wave: 1
generated_by: codex-gsd-plan-phase
source_change: openspec/changes/evaluate-generator-capabilities-promotion-readiness
handoff: .planning/phases/evaluate-generator-capabilities-promotion-readiness/OPEN_SPEC_HANDOFF.md
risk_class: medium planning-only generator capability governance
review_status: reviewed
autonomous: true
requirements:
  - generator-capability-selection
user_setup: []
files_modified:
  - .planning/phases/evaluate-generator-capabilities-promotion-readiness/CAPABILITY_PROMOTION_READINESS.md
  - .planning/phases/evaluate-generator-capabilities-promotion-readiness/VERIFICATION.md
  - .planning/phases/evaluate-generator-capabilities-promotion-readiness/SUMMARY.md
  - openspec/changes/evaluate-generator-capabilities-promotion-readiness/tasks.md
  - .planning/ROADMAP.md
must_haves:
  truths:
    - This is a planning-only readiness evaluation, not a generator implementation.
    - Do not edit packages/** business code, generated output, accepted baselines, accepted screenshots, or evidence manifests.
    - Visual safety is not equivalent to visual improvement, promotion, baseline replacement, or global generator improvement.
    - Each capability must receive one primary decision: promote, defer, kill, needs-holdout, or needs-baseline-sync.
    - Decisions must be traceable to archived evidence, not recency or preference.
  artifacts:
    - CAPABILITY_PROMOTION_READINESS.md with readiness matrix for Font Metrics, Responsive Constraints, and Layout Stack
    - ROADMAP update with evaluation outcome and next safe direction
    - VERIFICATION.md with OpenSpec, Agent Fabric, runtime drift, and no-business-code checks
    - SUMMARY.md with allowed/forbidden claims
---

<objective>
Evaluate promotion readiness for implemented-but-not-promoted generator capabilities and determine the next safe action for each without changing business code or accepted evidence.
</objective>

<execution_context>
@.codex/gsd-core/workflows/execute-plan.md
@.codex/gsd-core/templates/summary.md
</execution_context>

<context>
@.planning/PROJECT.md
@.planning/ROADMAP.md
@.planning/STATE.md
@.planning/phases/evaluate-generator-capabilities-promotion-readiness/CONTEXT.md
@.planning/phases/evaluate-generator-capabilities-promotion-readiness/OPEN_SPEC_HANDOFF.md
@openspec/changes/evaluate-generator-capabilities-promotion-readiness/proposal.md
@openspec/changes/evaluate-generator-capabilities-promotion-readiness/design.md
@openspec/changes/evaluate-generator-capabilities-promotion-readiness/tasks.md
@openspec/changes/evaluate-generator-capabilities-promotion-readiness/specs/generator-capability-selection/spec.md
@openspec/specs/generator-capability-selection/spec.md
@openspec/specs/project-generator-font-metrics-fallback/spec.md
@openspec/specs/project-generator-responsive-constraints/spec.md
@openspec/specs/project-generator-layout-stack/spec.md
@docs/architecture/project-generator.md
@docs/architecture/project-generator-system-roadmap.md
@docs/architecture/project-generator-capability-system-adversarial-review.md
@.planning/phases/implement-font-metrics-fallback-capability/SUMMARY.md
@.planning/phases/implement-font-metrics-fallback-capability/VERIFICATION.md
@.planning/phases/implement-font-metrics-fallback-capability/visual-delta-capability-effect.md
@.planning/phases/implement-responsive-constraints-generator-capability/SUMMARY.md
@.planning/phases/implement-responsive-constraints-generator-capability/VERIFICATION.md
@.planning/phases/implement-layout-stack-repeated-section-composition/SUMMARY.md
@.planning/phases/implement-layout-stack-repeated-section-composition/VERIFICATION.md
@.planning/phases/implement-layout-stack-repeated-section-composition/LAYOUT_STACK_IMPLEMENTATION.md
</context>

## OpenSpec Coverage

- Goals: evaluate promotion readiness for Font Metrics, Responsive Constraints, and Layout Stack using archived evidence and a uniform gate matrix.
- Non-Goals: no business code, no generated output mutation, no accepted evidence mutation, no promotion or stable mismatch claim.
- Success Criteria: each capability receives one constrained decision, missing evidence is explicit, ROADMAP reflects next safe direction, and no `packages/**` files change.
- Guardrails: Visual Diff Hard Gate is not applicable only because generated output does not change; archived visual evidence remains decision input; promotion and baseline replacement claims remain forbidden.
- Boundary: planning/spec/architecture/roadmap artifacts only; protected scopes include `packages/**`, generated output, accepted baselines, accepted screenshots, and evidence manifests.

## Execution Plan

### 1. Characterize Archived Evidence

Inventory implementation, visual safety, visual delta, capability effect, generated-source drift, baseline-sync, holdout/cross-experiment, and architecture drift evidence for each capability from archived OpenSpec/GSD artifacts.

### 2. Apply Readiness Rubric

Score each capability against the agreed readiness gates and assign one primary decision from `promote`, `defer`, `kill`, `needs-holdout`, or `needs-baseline-sync` using earliest-blocking-next-action semantics.

### 3. Write Decision Artifact

Create `CAPABILITY_PROMOTION_READINESS.md` with the gate matrix, evidence paths, missing/blocked evidence, decision rationale, allowed claims, forbidden claims, and next safe action.

### 4. Update Roadmap Direction

Update `.planning/ROADMAP.md` to record the readiness evaluation phase and the next safe system direction without selecting a new output capability or changing implementation code.

### 5. Verify And Complete Handoff

Run OpenSpec validation, Agent Fabric ready/complete checks, generated runtime drift checks, no-business-code diff checks, and write `VERIFICATION.md` / `SUMMARY.md` before handoff completion.

## Visual Diff Hard Gate

- Required: no.
- Reason: this change is planning-only and must not change generated HTML, CSS, assets, layout, typography, components, or rendering.
- Required handling: archived visual evidence is consumed as input, but no new visual diff is required unless the scope changes to output-affecting work.
