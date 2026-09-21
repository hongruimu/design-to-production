# Context

## Request

- User goal: Start GSD execution phase for openspec/changes/define-semantic-code-generation-acceptance-gate.
- Trigger: agent-fabric handoff start
- Date:

<domain>

## Phase Boundary

- OpenSpec change: openspec/changes/define-semantic-code-generation-acceptance-gate
- Target project: workflow planning
- Write scope: .planning/phases/define-semantic-code-generation-acceptance-gate/**
- Protected scope: packages/** business code

</domain>

<decisions>

## Decision Context

- **D-GOV-01:** Applies to generator capability governance: yes
- **D-GOV-02:** Source decision change: define a cross-change acceptance gate so future capability decisions distinguish visual pass, semantic code generation, raster fallback, promotion, and baseline replacement.
- **D-GOV-03:** Decision status: selected
- **D-GOV-04:** Candidate capability: semantic code generation acceptance gate, not an output generator capability.
- **D-GOV-05:** Problem-space category: content and semantics; component recognition; asset/vector rendering; layout composition; source artifact completeness; `unclassified` where fallback masks semantics.
- **D-GOV-06:** Open `unclassified` findings: fallback-backed sections whose internal DOM/CSS/component semantics are not proven remain `unclassified` for semantic success and promotion.
- **D-GOV-07:** Allowed implementation claim: no business implementation claim; this change may claim only that acceptance gates and future evidence requirements are defined.
- **D-GOV-08:** Forbidden implementation claim: stable mismatch reduction, generator promotion, accepted baseline replacement, final broad Experiment 03 acceptance, global generator improvement, or semantic success for fallback-heavy output.
- **D-GOV-09:** Promotion evidence required: later capability-specific promotion-readiness must pass Visual Diff Gate, Semantic Coverage Gate, Raster Fallback Budget, generated-source drift classification, and holdout/cross-experiment evidence.

### Proposal Decision Context

- Applies to generator capability governance: yes
- Source decision change: define a cross-change acceptance gate so future capability decisions distinguish visual pass, semantic code generation, raster fallback, promotion, and baseline replacement.
- Decision status: selected
- Candidate capability: semantic code generation acceptance gate, not an output generator capability.
- Problem-space category: content and semantics; component recognition; asset/vector rendering; layout composition; source artifact completeness; `unclassified` where fallback masks semantics.
- Open `unclassified` findings: fallback-backed sections whose internal DOM/CSS/component semantics are not proven remain `unclassified` for semantic success and promotion.
- Evidence consumed: Experiment 03 post-pass fallback reliance assessment, final visual evidence, existing visual refinement contract, generator capability selection rules, and architecture roadmap.
- Allowed implementation claim: no business implementation claim; this change may claim only that acceptance gates and future evidence requirements are defined.
- Forbidden implementation claim: stable mismatch reduction, generator promotion, accepted baseline replacement, final broad Experiment 03 acceptance, global generator improvement, or semantic success for fallback-heavy output.
- Promotion evidence required: later capability-specific promotion-readiness must pass Visual Diff Gate, Semantic Coverage Gate, Raster Fallback Budget, generated-source drift classification, and holdout/cross-experiment evidence.

</decisions>

<specifics>

## OpenSpec Source

- OpenSpec change: openspec/changes/define-semantic-code-generation-acceptance-gate
- OpenSpec proposal: openspec/changes/define-semantic-code-generation-acceptance-gate/proposal.md
- OpenSpec design: openspec/changes/define-semantic-code-generation-acceptance-gate/design.md
- OpenSpec specs: openspec/changes/define-semantic-code-generation-acceptance-gate/specs/
- OpenSpec tasks: openspec/changes/define-semantic-code-generation-acceptance-gate/tasks.md

## Source Artifacts

- Project docs:
- Agent registry entry:
- Evidence or baseline inputs:

</specifics>

<canonical_refs>

## Canonical References

- OpenSpec proposal: openspec/changes/define-semantic-code-generation-acceptance-gate/proposal.md
- OpenSpec design: openspec/changes/define-semantic-code-generation-acceptance-gate/design.md
- OpenSpec tasks: openspec/changes/define-semantic-code-generation-acceptance-gate/tasks.md
- Relevant architecture docs:

</canonical_refs>

## Assumptions

-

## Constraints

-
