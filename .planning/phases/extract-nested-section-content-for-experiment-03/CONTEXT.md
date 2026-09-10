# Context

## Request

- User goal: Start GSD execution phase for openspec/changes/extract-nested-section-content-for-experiment-03.
- Trigger: agent-fabric handoff start
- Date:

<domain>

## Phase Boundary

- OpenSpec change: openspec/changes/extract-nested-section-content-for-experiment-03
- Target project: workflow planning
- Write scope: .planning/phases/extract-nested-section-content-for-experiment-03/**
- Protected scope: packages/** business code

</domain>

<decisions>

## Decision Context

- **D-GOV-01:** Applies to generator capability governance: yes
- **D-GOV-02:** Source decision change: `experiment-03-multipage-generation-visual-evidence`
- **D-GOV-03:** Decision status: selected
- **D-GOV-04:** Candidate capability: `nested-section-content-extraction-and-rendering`
- **D-GOV-05:** Problem-space category: content semantics + component structure before layout composition
- **D-GOV-06:** Open `unclassified` findings: asset rendering, full component recognition, detailed layout composition, and Design System token/component generalization remain unresolved unless explicitly proven.
- **D-GOV-07:** Allowed implementation claim: section-local nested content extraction/rendering was implemented and evaluated for Experiment 03.
- **D-GOV-08:** Forbidden implementation claim: stable mismatch reduction, accepted baseline replacement, generator promotion, global generator improvement, or Experiment 03 final acceptance.
- **D-GOV-09:** Promotion evidence required: future promotion-readiness change with cross-experiment/holdout evidence, source drift classification, and passing visual gates.

### Proposal Decision Context

- Applies to generator capability governance: yes
- Source decision change: `experiment-03-multipage-generation-visual-evidence`
- Decision status: selected
- Candidate capability: `nested-section-content-extraction-and-rendering`
- Problem-space category: content semantics + component structure before layout composition
- Open `unclassified` findings: asset rendering, full component recognition, detailed layout composition, and Design System token/component generalization remain unresolved unless explicitly proven.
- Evidence consumed: `.planning/phases/experiment-03-multipage-generation-visual-evidence/RESIDUAL_ATTRIBUTION.md`, `VERIFICATION.md`, Experiment 03 Design IR artifacts, generated screenshots, and visual diff matrix.
- Allowed implementation claim: section-local nested content extraction/rendering was implemented and evaluated for Experiment 03.
- Forbidden implementation claim: stable mismatch reduction, accepted baseline replacement, generator promotion, global generator improvement, or Experiment 03 final acceptance.
- Promotion evidence required: future promotion-readiness change with cross-experiment/holdout evidence, source drift classification, and passing visual gates.

</decisions>

<specifics>

## OpenSpec Source

- OpenSpec change: openspec/changes/extract-nested-section-content-for-experiment-03
- OpenSpec proposal: openspec/changes/extract-nested-section-content-for-experiment-03/proposal.md
- OpenSpec design: openspec/changes/extract-nested-section-content-for-experiment-03/design.md
- OpenSpec specs: openspec/changes/extract-nested-section-content-for-experiment-03/specs/
- OpenSpec tasks: openspec/changes/extract-nested-section-content-for-experiment-03/tasks.md

## Source Artifacts

- Project docs:
- Agent registry entry:
- Evidence or baseline inputs:

</specifics>

<canonical_refs>

## Canonical References

- OpenSpec proposal: openspec/changes/extract-nested-section-content-for-experiment-03/proposal.md
- OpenSpec design: openspec/changes/extract-nested-section-content-for-experiment-03/design.md
- OpenSpec tasks: openspec/changes/extract-nested-section-content-for-experiment-03/tasks.md
- Relevant architecture docs:

</canonical_refs>

## Assumptions

-

## Constraints

-
