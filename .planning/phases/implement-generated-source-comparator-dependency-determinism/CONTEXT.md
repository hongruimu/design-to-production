# Context

## Request

- User goal: Start GSD execution phase for openspec/changes/implement-generated-source-comparator-dependency-determinism.
- Trigger: agent-fabric handoff start
- Date:

<domain>

## Phase Boundary

- OpenSpec change: openspec/changes/implement-generated-source-comparator-dependency-determinism
- Target project: workflow planning
- Write scope: .planning/phases/implement-generated-source-comparator-dependency-determinism/**
- Protected scope: packages/** business code

</domain>

<decisions>

## Decision Context

- **D-GOV-01:** Applies to generator capability governance: yes
- **D-GOV-02:** Source decision change: creates deterministic evidence production for generated-source drift consumed by candidate gates.
- **D-GOV-03:** Decision status: selected
- **D-GOV-04:** Candidate capability: generated-source comparator and dependency determinism
- **D-GOV-05:** Problem-space category: generated-source drift, dependency determinism, evidence sufficiency, baseline sync gate
- **D-GOV-06:** Open `unclassified` findings: semantic generated-source drift remains `unclassified` or `semantic-output-drift` unless deterministic rules and evidence prove otherwise.
- **D-GOV-07:** Allowed implementation claim: delivery-runner can produce and consume deterministic generated-source drift evidence for candidate gates.
- **D-GOV-08:** Forbidden implementation claim: no stable mismatch reduction, capability promotion, accepted baseline replacement, or global generator improvement.
- **D-GOV-09:** Promotion evidence required: out of scope; later promotion requires visual delta, capability-effect, holdout/regression evidence, baseline-sync decision, and architecture drift check.

### Proposal Decision Context

- Applies to generator capability governance: yes
- Source decision change: creates deterministic evidence production for generated-source drift consumed by candidate gates.
- Decision status: selected
- Candidate capability: generated-source comparator and dependency determinism
- Problem-space category: generated-source drift, dependency determinism, evidence sufficiency, baseline sync gate
- Open `unclassified` findings: semantic generated-source drift remains `unclassified` or `semantic-output-drift` unless deterministic rules and evidence prove otherwise.
- Evidence consumed: archived generated-source drift gate policy, generated-source normalization spec, roadmap item for comparator/dependency determinism, prior Responsive Constraints source drift issue.
- Allowed implementation claim: delivery-runner can produce and consume deterministic generated-source drift evidence for candidate gates.
- Forbidden implementation claim: no stable mismatch reduction, capability promotion, accepted baseline replacement, or global generator improvement.
- Promotion evidence required: out of scope; later promotion requires visual delta, capability-effect, holdout/regression evidence, baseline-sync decision, and architecture drift check.

</decisions>

<specifics>

## OpenSpec Source

- OpenSpec change: openspec/changes/implement-generated-source-comparator-dependency-determinism
- OpenSpec proposal: openspec/changes/implement-generated-source-comparator-dependency-determinism/proposal.md
- OpenSpec design: openspec/changes/implement-generated-source-comparator-dependency-determinism/design.md
- OpenSpec specs: openspec/changes/implement-generated-source-comparator-dependency-determinism/specs/
- OpenSpec tasks: openspec/changes/implement-generated-source-comparator-dependency-determinism/tasks.md

## Source Artifacts

- Project docs:
- Agent registry entry:
- Evidence or baseline inputs:

</specifics>

<canonical_refs>

## Canonical References

- OpenSpec proposal: openspec/changes/implement-generated-source-comparator-dependency-determinism/proposal.md
- OpenSpec design: openspec/changes/implement-generated-source-comparator-dependency-determinism/design.md
- OpenSpec tasks: openspec/changes/implement-generated-source-comparator-dependency-determinism/tasks.md
- Relevant architecture docs:

</canonical_refs>

## Assumptions

-

## Constraints

-
