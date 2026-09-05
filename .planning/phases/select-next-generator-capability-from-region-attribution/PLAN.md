---
phase: select-next-generator-capability-from-region-attribution
plan: 01
type: execute
wave: 1
generated_by: codex-gsd-plan-phase
source_change: openspec/changes/select-next-generator-capability-from-region-attribution
handoff: .planning/phases/select-next-generator-capability-from-region-attribution/OPEN_SPEC_HANDOFF.md
risk_class: medium capability-selection governance
review_status: reviewed
depends_on:
  - add-region-level-residual-attribution-evidence
files_modified:
  - .planning/phases/select-next-generator-capability-from-region-attribution/CAPABILITY_SELECTION_DECISION.md
  - .planning/phases/select-next-generator-capability-from-region-attribution/VERIFICATION.md
  - .planning/phases/select-next-generator-capability-from-region-attribution/SUMMARY.md
  - openspec/changes/select-next-generator-capability-from-region-attribution/tasks.md
autonomous: true
requirements:
  - generator-capability-selection
user_setup: []
must_haves:
  truths:
    - This phase produces a governed capability-selection decision only.
    - It must not modify business code, generated output, accepted evidence, accepted baselines, screenshots, or probe outputs.
    - Region attribution candidate hints are evidence inputs only; they are not capability implementation, promotion, stable mismatch-reduction proof, or baseline replacement proof.
    - Any selected capability is only a next implementation candidate and still requires a future output-affecting change with Visual Diff Hard Gate evidence.
  artifacts:
    - .planning/phases/select-next-generator-capability-from-region-attribution/CAPABILITY_SELECTION_DECISION.md
    - .planning/phases/select-next-generator-capability-from-region-attribution/VERIFICATION.md
    - .planning/phases/select-next-generator-capability-from-region-attribution/SUMMARY.md
    - completed openspec/changes/select-next-generator-capability-from-region-attribution/tasks.md
  key_links:
    - .planning/phases/add-region-level-residual-attribution-evidence/REGION_RESIDUAL_ATTRIBUTION.md is the primary evidence input.
    - .planning/phases/add-region-level-residual-attribution-evidence/region-residual-attribution-report.json is the machine-readable attribution input.
    - docs/architecture/project-generator-capability-system-adversarial-review.md defines the weighted scoring model.
    - openspec/changes/select-next-generator-capability-from-region-attribution/tasks.md owns the execution checklist.
---

<objective>
Score post-region-attribution generator capability candidates and produce one bounded next-safe decision without editing business code or claiming promotion, stable mismatch reduction, or baseline replacement.
</objective>

<execution_context>
@.codex/gsd-core/workflows/execute-plan.md
@.codex/gsd-core/templates/summary.md
</execution_context>

<context>
@.planning/PROJECT.md
@.planning/ROADMAP.md
@.planning/STATE.md
@.planning/phases/select-next-generator-capability-from-region-attribution/CONTEXT.md
@.planning/phases/select-next-generator-capability-from-region-attribution/OPEN_SPEC_HANDOFF.md
@.planning/phases/add-region-level-residual-attribution-evidence/REGION_RESIDUAL_ATTRIBUTION.md
@.planning/phases/add-region-level-residual-attribution-evidence/region-residual-attribution-report.json
@.planning/phases/add-region-level-residual-attribution-evidence/SUMMARY.md
@.planning/phases/add-region-level-residual-attribution-evidence/VERIFICATION.md
@openspec/changes/select-next-generator-capability-from-region-attribution/proposal.md
@openspec/changes/select-next-generator-capability-from-region-attribution/design.md
@openspec/changes/select-next-generator-capability-from-region-attribution/tasks.md
@openspec/changes/select-next-generator-capability-from-region-attribution/specs/generator-capability-selection/spec.md
@openspec/specs/generator-capability-selection/spec.md
@docs/architecture/project-generator-system-roadmap.md
@docs/architecture/project-generator-capability-system-adversarial-review.md
@docs/architecture/project-generator.md
</context>

## OpenSpec Coverage

- Goals: score candidate capabilities using region residual attribution, decide one next-safe outcome, and record follow-up-ready constraints.
- Non-Goals: no `packages/**` edits, no generated output changes, no capability implementation, no promotion, no stable mismatch-reduction claim, and no accepted baseline replacement.
- Success Criteria: decision artifact contains evidence inventory, weighted score table, `Unclassified` review, selected/rejected candidates, follow-up requirements, allowed claims, and forbidden claims.
- Guardrails: Layout Stack is a candidate, not a default; evidence hints cannot bypass scoring; high-impact unknowns must be classified, scoped out, or recorded as blocking.
- Boundary: OpenSpec/GSD planning artifacts only.

## Execution Plan

### 1. Characterize Evidence

Inventory current region residual totals, top residual regions, candidate hints, component evidence, prior Responsive Constraints boundaries, generated-source drift status, baseline sync status, and promotion boundary.

Expected output: `CAPABILITY_SELECTION_DECISION.md` sections `Evidence Inventory` and `Prior Capability Boundary`.

### 2. Score Candidates

Score Layout Stack / repeated section composition, Typography follow-up, Asset and Vector Handling, Token and Theme Emission, Responsive Constraints follow-up, and Source/Design IR gap using the approved weighted criteria.

Expected output: `CAPABILITY_SELECTION_DECISION.md` section `Weighted Candidate Scoring`.

### 3. Review Unclassified Findings

Review Social proof, FAQ, CTA, and Customer logos candidate-hint `Unclassified` records and decide whether they block the primary selection.

Expected output: `CAPABILITY_SELECTION_DECISION.md` section `Unclassified Review`.

### 4. Record Decision And Follow-Up Contract

Choose exactly one outcome and record selected/rejected candidates, implementation follow-up requirements, Design IR facts, seam expectations, fallback expectations, fixtures, visual evidence, source drift evidence, and forbidden claims.

Expected output: `CAPABILITY_SELECTION_DECISION.md` sections `Decision`, `Follow-up Implementation Contract`, and `Claim Boundaries`.

### 5. Verify And Complete Handoff

Update OpenSpec tasks, write `VERIFICATION.md` and `SUMMARY.md`, run validation and drift checks, and complete Agent Fabric handoff only after evidence exists.

Expected outputs: completed tasks, verification records, summary records, and handoff completion.

## Visual Diff Hard Gate

- Required: no.
- Reason: this phase changes selection/decision artifacts only and does not affect generated page output.
- Constraint: any future output-affecting implementation selected by this phase still requires fresh generated project artifacts, browser render evidence, target/generated screenshots, visual diff or mismatch report, threshold, viewport, command, timestamp, passing result, and drift checks.

## Forbidden Claims

- Do not claim a capability is implemented or promoted.
- Do not claim stable mismatch reduction.
- Do not claim accepted baseline replacement.
- Do not claim generated output changed or improved.
- Do not claim global generator improvement.
