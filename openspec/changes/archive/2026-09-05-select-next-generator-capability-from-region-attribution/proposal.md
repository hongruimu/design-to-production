# Proposal: select-next-generator-capability-from-region-attribution

## Problem

After Responsive Constraints and region-level residual attribution, the project has better evidence about where residual mismatch concentrates, but it still has not selected the next `project-generator` output capability. The latest attribution evidence shows high residuals in Pricing, Features, Social proof, Testimonials, and FAQ, with evidence-only hints toward repeated/grid-like layout work while preserving some `Unclassified` candidate hints.

Without a governed selection change, the next implementation could drift into choosing `Layout Stack` by intuition, overfitting to Experiment 02, or treating evidence hints as promotion proof.

## Change Classification

- **Type:** planning / decision governance.
- **Risk:** medium, because it may decide the next output-affecting generator capability but must not implement it.
- **Five-step loop:** required: Characterize → Select → Contract → Compile → Prove.
- **Output-affecting:** no. This change must not modify generated output or business code.

## Affected Foundations

- **Thirteen-layer problem space plus `unclassified`:** consumes region/component attribution and explicitly reviews high-impact `Unclassified` residuals before selection.
- **Authoritative Design IR contract:** identifies Design IR facts required by the selected capability, but does not change Design IR or generator code.
- **Deterministic generator compile seam:** defines the expected seam for the selected follow-up implementation, if any.
- **Visual evidence and regression acceptance:** preserves Visual Diff Hard Gate requirements for the future implementation change.

## Goals

- Score the next candidate generator capabilities using the architecture-approved weighted criteria.
- Consume region-level residual attribution evidence from `.planning/phases/add-region-level-residual-attribution-evidence/`.
- Decide one next safe outcome: select a capability for implementation, request more evidence, split upstream/downstream work, or reject/kill a candidate.
- Produce follow-up-ready requirements for a later implementation change if selection is justified.
- Record allowed and forbidden claims so evidence hints are not mistaken for promotion or stable mismatch reduction.

## Non-Goals

- Do not edit `packages/**` or generated project output.
- Do not implement `Layout Stack`, Typography, Responsive Constraints, or any other generator capability.
- Do not promote any capability to stable.
- Do not replace accepted baselines, accepted screenshots, generated-source baselines, or accepted evidence.
- Do not claim stable mismatch reduction or global generator improvement.

## Proposed Change

Create a governed selection decision that compares candidate generator capabilities against the current evidence set, with region-level attribution as a first-class input. The decision must score candidates, review `Unclassified` residuals, and identify whether a future implementation change is safe to initialize.

The likely candidates include, but are not limited to:

- Layout Stack / repeated section composition.
- Typography stabilization follow-up.
- Asset and Vector Handling.
- Token and Theme Emission.
- Responsive Constraints follow-up.
- Source / Design IR gap follow-up.
- No-selection / more-evidence-required.

## Capabilities

- **Updated OpenSpec capability:** `generator-capability-selection`.
- **Reason:** this change extends the accepted selection contract after region-level residual attribution evidence exists.

## Evidence Inputs

- `.planning/phases/add-region-level-residual-attribution-evidence/REGION_RESIDUAL_ATTRIBUTION.md`
- `.planning/phases/add-region-level-residual-attribution-evidence/region-residual-attribution-report.json`
- `.planning/phases/add-region-level-residual-attribution-evidence/SUMMARY.md`
- `.planning/phases/add-region-level-residual-attribution-evidence/VERIFICATION.md`
- `docs/architecture/project-generator-system-roadmap.md`
- `docs/architecture/project-generator-capability-system-adversarial-review.md`
- `docs/architecture/project-generator.md`
- `openspec/specs/generator-capability-selection/spec.md`

## Decision Context

- **Applies to generator capability governance:** yes.
- **Source decision change:** `add-region-level-residual-attribution-evidence`.
- **Decision status:** pending selection review.
- **Candidate capability:** not selected yet; Layout Stack is only a high-evidence candidate hint.
- **Problem-space category:** residual visual mismatch attribution and generator capability selection.
- **Open `unclassified` findings:** Social proof, FAQ, CTA, Customer logos candidate hints remain `Unclassified` at the region-hint layer; they must be reviewed before selecting a capability.
- **Allowed implementation claim:** a governed selection decision was produced.
- **Forbidden implementation claim:** business code changed, generated output changed, mismatch reduced, capability promoted, accepted baseline replaced, or global generator improved.
- **Promotion evidence required:** not applicable in this change; future implementation/promotion remains separate.

## Expected Safe Delivery Point

`requirements-initialized` / `ready-for-planning`. Later `Advance` should perform the scoring decision and stop at a follow-up-ready selection outcome without editing business code.
