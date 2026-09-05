---
generated_by: gsd-plan-phase-inline-codex
source_change: openspec/changes/attribute-residual-mismatch-after-responsive-constraints
handoff: .planning/phases/attribute-residual-mismatch-after-responsive-constraints/OPEN_SPEC_HANDOFF.md
review_status: ready-for-execution
risk_class: low
requirements:
  - openspec/changes/attribute-residual-mismatch-after-responsive-constraints/specs/residual-mismatch-baseline-readiness/spec.md#post-responsive-residual-mismatch-is-attributed-before-next-capability-selection
---

# PLAN: attribute-residual-mismatch-after-responsive-constraints

## Phase Goal

Attribute residual mismatch after the current Responsive Constraints implementation and generated-source comparator tightening, then decide whether evidence is sufficient to select Layout Stack or another output-affecting `project-generator` capability. This phase is non-output: it must not edit `packages/**`, generated project artifacts, accepted evidence, screenshots, or baselines.

## Source Contract

- OpenSpec change: `openspec/changes/attribute-residual-mismatch-after-responsive-constraints/`
- Handoff: `.planning/phases/attribute-residual-mismatch-after-responsive-constraints/OPEN_SPEC_HANDOFF.md`
- Context: `.planning/phases/attribute-residual-mismatch-after-responsive-constraints/CONTEXT.md`
- Prior decision: `.planning/phases/evaluate-layout-stack-capability-readiness/READINESS_DECISION.md`
- Architecture sources:
  - `docs/architecture/project-generator-system-roadmap.md`
  - `docs/architecture/project-generator-capability-system-adversarial-review.md`
  - `docs/architecture/project-generator.md`
- Modified spec delta: `openspec/changes/attribute-residual-mismatch-after-responsive-constraints/specs/residual-mismatch-baseline-readiness/spec.md`

## OpenSpec Coverage

- Proposal: `openspec/changes/attribute-residual-mismatch-after-responsive-constraints/proposal.md`
- Design: `openspec/changes/attribute-residual-mismatch-after-responsive-constraints/design.md`
- Tasks: `openspec/changes/attribute-residual-mismatch-after-responsive-constraints/tasks.md`
- Delta spec requirement: `Post-Responsive residual mismatch is attributed before next capability selection`
- Coverage mapping: this plan covers evidence inventory, missing/stale evidence, region/category attribution, non-generator ownership, candidate impact comparison, bounded next-safe-action decision, claim boundaries, and verification/drift checks.
- Goals: covered by steps 1-4, which produce post-Responsive attribution, classify findings, compare candidate impacts, and choose one next-safe-action state.
- Non-Goals: covered by the phase goal, Visual Diff Hard Gate section, and Forbidden Claims section; no package edits, generated output changes, screenshots/baselines changes, promotion, or mismatch-reduction claims are allowed.
- Success Criteria: covered by expected outputs `POST_RESPONSIVE_ATTRIBUTION.md`, `VERIFICATION.md`, `SUMMARY.md`, completed OpenSpec tasks, and handoff completion check.
- Guardrails: covered by step 5; OpenSpec tasks are marked complete only after evidence exists, and future visual/promotion/baseline gates remain intact.
- Boundary: planning and GSD phase artifacts only; protected scopes are `packages/**`, generated project artifacts, screenshots, accepted evidence, and visual baselines.

## Execution Plan

### 1. Evidence Inventory

Inventory current post-Responsive evidence from Responsive Constraints implementation, accepted Experiment 01/02 evidence, candidate artifacts, visual diff reports, responsive reports, generated-source comparator output, baseline comparison status, viewport, threshold, command, timestamp, and artifact sources.

Expected output: `POST_RESPONSIVE_ATTRIBUTION.md` section `Evidence Inventory`.

### 2. Missing Evidence And Region Granularity

Record missing, stale, inaccessible, or aggregate-only evidence. Determine which residual findings can be analyzed at region/category level and which remain aggregate-only or unclassified.

Expected output: `POST_RESPONSIVE_ATTRIBUTION.md` section `Evidence Gaps And Granularity`.

### 3. Residual Attribution

Classify each residual visual mismatch, responsive issue, source drift item, or evidence gap by owner stage, thirteen-layer category when generator-owned, candidate capability, confidence, evidence path, reason, impact, and blocking status. Preserve non-generator ownership and `unclassified` blockers.

Expected output: `POST_RESPONSIVE_ATTRIBUTION.md` sections `Attribution Records` and `Unclassified Findings`.

### 4. Candidate Impact And Next Safe Action

Compare impact across Layout Stack, Responsive Constraints follow-up, Typography, Asset and Vector Handling, Token and Theme Emission, source/Design IR, verification scaling, and generated-source drift explanations. Choose exactly one next safe action: `ready-to-select-output-capability`, `no-selection`, `split-investigation`, `more-evidence-required`, or `non-generator-follow-up-required`.

Expected output: `POST_RESPONSIVE_ATTRIBUTION.md` sections `Candidate Impact` and `Next Safe Action`.

### 5. Claim And Drift Verification

Run required checks, record verification output, update OpenSpec tasks only after evidence exists, and verify no output/baseline/package changes were made.

Expected outputs:

- `VERIFICATION.md`
- `SUMMARY.md`
- updated `openspec/changes/attribute-residual-mismatch-after-responsive-constraints/tasks.md`

## Completion Criteria

- `POST_RESPONSIVE_ATTRIBUTION.md` exists and records a bounded next safe action.
- `VERIFICATION.md` records validation command results.
- `SUMMARY.md` records allowed claims, forbidden claims, and next safe delivery point.
- OpenSpec tasks are complete only after matching evidence exists.
- `agent-fabric handoff complete --target . --change attribute-residual-mismatch-after-responsive-constraints --phase attribute-residual-mismatch-after-responsive-constraints --check` passes.

## Visual Diff Hard Gate

Not applicable for this phase because it is non-output and cannot change generated page output. Existing visual reports may be consumed as attribution evidence, but this phase cannot satisfy Visual Diff Hard Gate evidence for a future generator implementation.

## Forbidden Claims

- Do not claim any generator capability is implemented.
- Do not claim stable mismatch reduction.
- Do not claim capability promotion.
- Do not claim accepted baseline replacement.
- Do not claim global generator improvement.
