---
generated_by: gsd-plan-phase-inline-codex
source_change: openspec/changes/evaluate-layout-stack-capability-readiness
handoff: .planning/phases/evaluate-layout-stack-capability-readiness/OPEN_SPEC_HANDOFF.md
review_status: ready-for-execution
risk_class: low
requirements:
  - openspec/changes/evaluate-layout-stack-capability-readiness/specs/generator-capability-selection-post-font-metrics/spec.md#layout-stack-readiness-is-evaluated-before-implementation-selection
---

# PLAN: evaluate-layout-stack-capability-readiness

## Phase Goal

Evaluate whether `Layout Stack` is ready to become the next `project-generator` implementation candidate, using existing roadmap, architecture, OpenSpec, probe, responsive, and generated-source drift evidence. This phase is evaluation-only and must not modify `packages/**`, generated outputs, screenshots, accepted evidence, or baselines.

## Source Contract

- OpenSpec change: `openspec/changes/evaluate-layout-stack-capability-readiness/`
- Handoff: `.planning/phases/evaluate-layout-stack-capability-readiness/OPEN_SPEC_HANDOFF.md`
- Context: `.planning/phases/evaluate-layout-stack-capability-readiness/CONTEXT.md`
- Architecture sources:
  - `docs/architecture/project-generator-system-roadmap.md`
  - `docs/architecture/project-generator-capability-system-adversarial-review.md`
  - `docs/architecture/project-generator.md`
- Modified spec delta: `openspec/changes/evaluate-layout-stack-capability-readiness/specs/generator-capability-selection-post-font-metrics/spec.md`

## Execution Plan

## OpenSpec Coverage

- Proposal: `openspec/changes/evaluate-layout-stack-capability-readiness/proposal.md`
- Design: `openspec/changes/evaluate-layout-stack-capability-readiness/design.md`
- Tasks: `openspec/changes/evaluate-layout-stack-capability-readiness/tasks.md`
- Delta spec requirement: `Layout Stack readiness is evaluated before implementation selection`
- Coverage mapping: this plan covers evidence characterization, attribution and `unclassified` handling, alternatives comparison, bounded readiness outcome, claim boundaries, and verification/drift checks.
- Goals: covered by steps 1-4, which decide whether Layout Stack is ready, compare required alternatives, choose a bounded outcome, and preserve claim boundaries.
- Non-Goals: covered by the phase goal, Visual Diff Hard Gate section, and Forbidden Claims section; no Layout Stack implementation, package edits, generated output changes, baseline changes, promotion, or mismatch-reduction claims are allowed.
- Success Criteria: covered by expected outputs `READINESS_DECISION.md`, `VERIFICATION.md`, `SUMMARY.md`, completed OpenSpec tasks, and handoff completion check.
- Guardrails: covered by step 5 and completion criteria; OpenSpec tasks must only be marked complete after evidence exists, and future visual/promotion/baseline gates remain intact.
- Boundary: planning and GSD phase artifacts only; protected scopes are `packages/**`, generated project artifacts, screenshots, accepted evidence, and visual baselines.

### 1. Evidence Characterization

Read the current architecture roadmap and relevant archived OpenSpec changes. Summarize the available evidence for Layout Stack and the evidence that could instead explain residual mismatch through Responsive Constraints, Typography, Asset and Vector Handling, Token and Theme Emission, source/design-understanding/Design IR gaps, verification scaling, or generated-source drift.

Expected output: `READINESS_DECISION.md` section `Evidence Characterization`.

### 2. Attribution And Unclassified Review

Classify each included finding by earliest responsible stage, thirteen-layer problem-space category, candidate capability, confidence, evidence, reason, impact, and status. Any high-impact unknown must remain `unclassified` and must state whether it blocks selection, lowers confidence, is scoped out as non-generator-owned, or requires follow-up.

Expected output: `READINESS_DECISION.md` section `Attribution Records` and `Unclassified Findings`.

### 3. Candidate Comparison

Compare Layout Stack against the required alternatives:

- Responsive Constraints follow-up
- Typography stabilization
- Asset and Vector Handling
- Token and Theme Emission
- Source ingest, design-understanding, or Design IR gaps
- Verification scaling gaps
- Generated-source drift explanations

Expected output: `READINESS_DECISION.md` section `Candidate Comparison`.

### 4. Readiness Decision

Choose exactly one bounded outcome:

- `select-layout-stack-for-implementation`
- `defer-layout-stack`
- `reject-layout-stack`
- `more-evidence-required`
- `split-upstream-downstream`

If selected, define the follow-up implementation contract: required Design IR facts, deterministic generator seam, fallback/degraded behavior, visual evidence requirements, generated-source drift expectations, and kill criteria. If not selected, define the next safe requirement and evidence needed to revisit Layout Stack.

Expected output: `READINESS_DECISION.md` section `Readiness Outcome`.

### 5. Claim And Drift Verification

Verify that the phase preserves forbidden claims and does not bypass future gates. Mark OpenSpec tasks complete only after evidence exists. Run the required validation commands and record output summaries in `VERIFICATION.md`.

Expected outputs:

- `VERIFICATION.md`
- updated `openspec/changes/evaluate-layout-stack-capability-readiness/tasks.md`
- `SUMMARY.md`

## Completion Criteria

- `READINESS_DECISION.md` exists and contains a bounded readiness outcome.
- `VERIFICATION.md` records validation command results.
- `SUMMARY.md` records allowed claims, forbidden claims, and next safe delivery point.
- OpenSpec tasks are marked complete only after matching evidence exists.
- `agent-fabric handoff complete --target . --change evaluate-layout-stack-capability-readiness --phase evaluate-layout-stack-capability-readiness --check` passes.

## Visual Diff Hard Gate

Not applicable for this phase because it is non-output and cannot change generated page output. This phase may consume prior visual evidence for readiness reasoning, but it cannot satisfy Visual Diff Hard Gate evidence for a future Layout Stack implementation.

## Forbidden Claims

- Do not claim Layout Stack is implemented.
- Do not claim stable mismatch reduction.
- Do not claim capability promotion.
- Do not claim accepted baseline replacement.
- Do not claim global generator improvement.
