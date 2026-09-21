# Context

## Request

- User goal: Start GSD execution phase for openspec/changes/select-next-semantic-generation-slice-after-exp03-classification.
- Trigger: agent-fabric handoff start
- Date:

<domain>

## Phase Boundary

- OpenSpec change: openspec/changes/select-next-semantic-generation-slice-after-exp03-classification
- Target project: workflow planning
- Write scope: .planning/phases/select-next-semantic-generation-slice-after-exp03-classification/**
- Protected scope: packages/** business code

</domain>

<decisions>

## Decision Context

- **D-GOV-01:** Applies to generator capability governance: yes
- **D-GOV-02:** Source decision change: archived `classify-experiment-03-semantic-section-components`
- **D-GOV-03:** Decision status: provisional
- **D-GOV-04:** Candidate capability: to be selected by this change from a bounded candidate pool
- **D-GOV-05:** Problem-space category: semantic coverage; text DOM readiness; component recognition; asset-vs-raster distinction; layout composition; `unclassified`
- **D-GOV-06:** Open `unclassified` findings: 103/110 fallback-backed Experiment 03 sections remain degraded/unclassified for semantic acceptance.
- **D-GOV-07:** Allowed implementation claim: none; this is planning/selection only.
- **D-GOV-08:** Forbidden implementation claim: generator promotion, accepted baseline replacement, stable mismatch reduction, final broad Experiment 03 acceptance, global generator improvement, or output improvement.
- **D-GOV-09:** Promotion evidence required: separate later promotion-readiness change with cross-design/holdout evidence, Visual Diff Gate, Semantic Coverage Gate, Raster Fallback Budget, generated-source drift classification, and explicit promotion decision.

### Proposal Decision Context

- Applies to generator capability governance: yes
- Source decision change: archived `classify-experiment-03-semantic-section-components`
- Decision status: provisional
- Candidate capability: to be selected by this change from a bounded candidate pool
- Problem-space category: semantic coverage; text DOM readiness; component recognition; asset-vs-raster distinction; layout composition; `unclassified`
- Open `unclassified` findings: 103/110 fallback-backed Experiment 03 sections remain degraded/unclassified for semantic acceptance.
- Evidence consumed: `.planning/phases/classify-experiment-03-semantic-section-components/SEMANTIC_CLASSIFICATION_EVIDENCE.md`, `.planning/phases/classify-experiment-03-semantic-section-components/VERIFICATION.md`, archived Experiment 03 visual evidence, and `docs/architecture/project-generator-system-roadmap.md`.
- Allowed implementation claim: none; this is planning/selection only.
- Forbidden implementation claim: generator promotion, accepted baseline replacement, stable mismatch reduction, final broad Experiment 03 acceptance, global generator improvement, or output improvement.
- Promotion evidence required: separate later promotion-readiness change with cross-design/holdout evidence, Visual Diff Gate, Semantic Coverage Gate, Raster Fallback Budget, generated-source drift classification, and explicit promotion decision.

</decisions>

<specifics>

## OpenSpec Source

- OpenSpec change: openspec/changes/select-next-semantic-generation-slice-after-exp03-classification
- OpenSpec proposal: openspec/changes/select-next-semantic-generation-slice-after-exp03-classification/proposal.md
- OpenSpec design: openspec/changes/select-next-semantic-generation-slice-after-exp03-classification/design.md
- OpenSpec specs: openspec/changes/select-next-semantic-generation-slice-after-exp03-classification/specs/
- OpenSpec tasks: openspec/changes/select-next-semantic-generation-slice-after-exp03-classification/tasks.md

## Source Artifacts

- Project docs:
- Agent registry entry:
- Evidence or baseline inputs:

</specifics>

<canonical_refs>

## Canonical References

- OpenSpec proposal: openspec/changes/select-next-semantic-generation-slice-after-exp03-classification/proposal.md
- OpenSpec design: openspec/changes/select-next-semantic-generation-slice-after-exp03-classification/design.md
- OpenSpec tasks: openspec/changes/select-next-semantic-generation-slice-after-exp03-classification/tasks.md
- Relevant architecture docs:

</canonical_refs>

## Assumptions

-

## Constraints

-
