# Context

## Request

- User goal: Start GSD execution phase for openspec/changes/evaluate-layout-stack-capability-readiness.
- Trigger: agent-fabric handoff start
- Date:

<domain>

## Phase Boundary

- OpenSpec change: openspec/changes/evaluate-layout-stack-capability-readiness
- Target project: workflow planning
- Write scope: .planning/phases/evaluate-layout-stack-capability-readiness/**
- Protected scope: packages/** business code

</domain>

<decisions>

## Decision Context

- **D-GOV-01:** Applies to generator capability governance: yes
- **D-GOV-02:** Source decision change: `select-next-generator-capability-after-font-metrics`, `run-first-governed-capability-discovery-probe-batch`, `implement-responsive-constraints-generator-capability`, `classify-generated-source-drift-for-candidate-gates`, `implement-generated-source-comparator-dependency-determinism`, `tighten-format-only-drift-classification`
- **D-GOV-03:** Decision status: provisional
- **D-GOV-04:** Candidate capability: `Layout Stack`
- **D-GOV-05:** Problem-space category: layout primitives; component composition; geometry and constraints; positioning, layers, and clipping when evidence supports them
- **D-GOV-06:** Open `unclassified` findings: unknown until readiness execution; any high-impact finding that could change ranking or ownership blocks selection
- **D-GOV-07:** Allowed implementation claim: this change may produce a readiness decision and a follow-up recommendation only
- **D-GOV-08:** Forbidden implementation claim: stable mismatch reduction, capability promotion, accepted baseline replacement, default generator improvement, or Layout Stack implementation
- **D-GOV-09:** Promotion evidence required: future output-affecting implementation must provide fresh Visual Diff Hard Gate evidence, regression/holdout rationale, generated-source drift classification, and architecture drift check

### Proposal Decision Context

- Applies to generator capability governance: yes
- Source decision change: `select-next-generator-capability-after-font-metrics`, `run-first-governed-capability-discovery-probe-batch`, `implement-responsive-constraints-generator-capability`, `classify-generated-source-drift-for-candidate-gates`, `implement-generated-source-comparator-dependency-determinism`, `tighten-format-only-drift-classification`
- Decision status: provisional
- Candidate capability: `Layout Stack`
- Problem-space category: layout primitives; component composition; geometry and constraints; positioning, layers, and clipping when evidence supports them
- Open `unclassified` findings: unknown until readiness execution; any high-impact finding that could change ranking or ownership blocks selection
- Evidence consumed: roadmap, architecture docs, archived OpenSpec changes, residual mismatch attribution, governed probe evidence, generated-source drift classification, responsive-constraints implementation evidence
- Allowed implementation claim: this change may produce a readiness decision and a follow-up recommendation only
- Forbidden implementation claim: stable mismatch reduction, capability promotion, accepted baseline replacement, default generator improvement, or Layout Stack implementation
- Promotion evidence required: future output-affecting implementation must provide fresh Visual Diff Hard Gate evidence, regression/holdout rationale, generated-source drift classification, and architecture drift check

</decisions>

<specifics>

## OpenSpec Source

- OpenSpec change: openspec/changes/evaluate-layout-stack-capability-readiness
- OpenSpec proposal: openspec/changes/evaluate-layout-stack-capability-readiness/proposal.md
- OpenSpec design: openspec/changes/evaluate-layout-stack-capability-readiness/design.md
- OpenSpec specs: openspec/changes/evaluate-layout-stack-capability-readiness/specs/
- OpenSpec tasks: openspec/changes/evaluate-layout-stack-capability-readiness/tasks.md

## Source Artifacts

- Project docs:
- Agent registry entry:
- Evidence or baseline inputs:

</specifics>

<canonical_refs>

## Canonical References

- OpenSpec proposal: openspec/changes/evaluate-layout-stack-capability-readiness/proposal.md
- OpenSpec design: openspec/changes/evaluate-layout-stack-capability-readiness/design.md
- OpenSpec tasks: openspec/changes/evaluate-layout-stack-capability-readiness/tasks.md
- Relevant architecture docs:

</canonical_refs>

## Assumptions

-

## Constraints

-
