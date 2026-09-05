---
phase: add-region-level-residual-attribution-evidence
plan: 01
type: execute
wave: 1
generated_by: codex-gsd-plan-phase
source_change: openspec/changes/add-region-level-residual-attribution-evidence
handoff: .planning/phases/add-region-level-residual-attribution-evidence/OPEN_SPEC_HANDOFF.md
risk_class: medium verification evidence tooling
review_status: reviewed
depends_on:
  - attribute-residual-mismatch-after-responsive-constraints
files_modified:
  - packages/verification-loop/src/region-residual-attribution.ts
  - packages/verification-loop/src/types.ts
  - packages/verification-loop/src/index.ts
  - packages/verification-loop/test/region-residual-attribution.test.ts
  - openspec/changes/add-region-level-residual-attribution-evidence/tasks.md
  - .planning/phases/add-region-level-residual-attribution-evidence/REGION_RESIDUAL_ATTRIBUTION.md
  - .planning/phases/add-region-level-residual-attribution-evidence/region-residual-attribution-report.json
  - .planning/phases/add-region-level-residual-attribution-evidence/VERIFICATION.md
  - .planning/phases/add-region-level-residual-attribution-evidence/SUMMARY.md
autonomous: true
requirements:
  - visual-refinement-loop-contract
user_setup: []
must_haves:
  truths:
    - This phase creates derived attribution evidence from existing visual artifacts only.
    - It must not change generated output, accepted screenshots, accepted baselines, accepted evidence, or generator behavior.
    - Candidate capability labels are evidence hints only; they are not selection, implementation, promotion, or stable mismatch-reduction proof.
    - Missing, stale, ambiguous, or unaligned bounds must be recorded as unclassified rather than guessed.
  artifacts:
    - focused verification-loop region residual attribution module
    - focused tests for region mapping, scaling, component attribution, and unclassified behavior
    - derived phase attribution report
    - GSD verification and summary artifacts
  key_links:
    - .planning/phases/add-region-level-residual-attribution-evidence/OPEN_SPEC_HANDOFF.md links this plan to OpenSpec tasks.
    - .planning/phases/attribute-residual-mismatch-after-responsive-constraints/POST_RESPONSIVE_ATTRIBUTION.md is the source evidence gap.
    - docs/architecture/project-generator-system-roadmap.md owns future generator capability sequencing.
---

<objective>
Implement deterministic region/component residual attribution evidence from existing visual artifacts so future generator capability selection can use section-level evidence without mutating generated output or weakening visual gates.
</objective>

<execution_context>
@.codex/gsd-core/workflows/execute-plan.md
@.codex/gsd-core/templates/summary.md
</execution_context>

<context>
@.planning/PROJECT.md
@.planning/ROADMAP.md
@.planning/STATE.md
@.planning/phases/add-region-level-residual-attribution-evidence/CONTEXT.md
@.planning/phases/add-region-level-residual-attribution-evidence/OPEN_SPEC_HANDOFF.md
@.planning/phases/attribute-residual-mismatch-after-responsive-constraints/POST_RESPONSIVE_ATTRIBUTION.md
@openspec/changes/add-region-level-residual-attribution-evidence/proposal.md
@openspec/changes/add-region-level-residual-attribution-evidence/design.md
@openspec/changes/add-region-level-residual-attribution-evidence/tasks.md
@openspec/changes/add-region-level-residual-attribution-evidence/specs/visual-refinement-loop-contract/spec.md
@docs/architecture/project-generator-system-roadmap.md
@docs/architecture/project-generator-capability-system-adversarial-review.md
@docs/architecture/project-generator.md
@docs/architecture/design-ir.md
@docs/architecture/verification-loop.md
@packages/verification-loop/src/visual-comparison.ts
@packages/verification-loop/src/types.ts
@packages/verification-loop/test/visual-comparison-evidence.test.ts
</context>

## OpenSpec Coverage

- Goals: produce deterministic section/component residual attribution from existing target/generated screenshot evidence, visual report metadata, and Design IR bounds.
- Non-Goals: no generated output mutation, no accepted screenshot or baseline mutation, no generator capability implementation, no capability selection, no promotion, and no mismatch-reduction claim.
- Success Criteria: report records inputs, regions, components where bounds exist, unclassified records for missing/ambiguous inputs, candidate hints as evidence-only labels, and full claim boundaries.
- Guardrails: fail closed to `unclassified`; preserve full-page visual report compatibility; do not use derived attribution as Visual Diff Hard Gate evidence for future output-affecting changes.
- Boundary: implementation belongs in `packages/verification-loop/**`; phase report artifacts belong under `.planning/phases/add-region-level-residual-attribution-evidence/**`.

## Execution Plan

### 1. Characterize Inputs And Bounds

Inventory the existing Experiment 02 visual report, target screenshot, generated screenshot, diff image, Design IR, viewport, render scale, threshold, command, timestamp, and artifact identity.

Expected output: `REGION_RESIDUAL_ATTRIBUTION.md` records source inputs and current bounds support.

### 2. Define Attribution Contract

Add typed report structures for region, component, unclassified, candidate hints, input identity, confidence, and summary without altering existing visual report contracts.

Expected output: focused type additions in `packages/verification-loop/src/types.ts`.

### 3. Implement Deterministic Analyzer

Add `packages/verification-loop/src/region-residual-attribution.ts` to read PNG screenshots, consume verification report metadata, map logical bounds through render scale, count mismatched pixels per clipped region/component, and record unresolved ownership as `unclassified`.

Expected output: exported analyzer function and writer helper; `index.ts` only re-exports the new module/types.

### 4. Prove With Focused Tests

Use TDD for region mapping, render scale, component attribution, and missing bounds fail-closed behavior. Preserve existing package behavior.

Expected output: `packages/verification-loop/test/region-residual-attribution.test.ts` plus passing targeted package tests.

### 5. Produce Phase Evidence And Complete Handoff

Generate a derived attribution report from existing Experiment 02 artifacts under this phase path, update OpenSpec tasks, write `VERIFICATION.md` and `SUMMARY.md`, run validation gates, and complete Agent Fabric handoff when checks pass.

Expected outputs: phase report JSON, markdown interpretation, completed OpenSpec tasks, verification records, and handoff complete state.

## Visual Diff Hard Gate

- Required: no.
- Reason: this change reads existing visual artifacts and writes derived attribution reports only; generated page source/screenshots/accepted baselines are unchanged.
- Constraint: future output-affecting generator changes still require fresh browser render and visual diff evidence; this report may inform candidate selection but cannot satisfy that future gate.

## Forbidden Claims

- Do not claim generated output changed or improved.
- Do not claim stable mismatch reduction.
- Do not claim a generator capability was selected, implemented, promoted, or globally improved.
- Do not claim accepted baseline replacement.
- Do not use this derived report as Visual Diff Hard Gate proof for future output-affecting changes.
