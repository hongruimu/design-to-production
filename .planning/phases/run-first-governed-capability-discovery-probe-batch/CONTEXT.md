# Context

## Request

- User goal: Start GSD execution phase for openspec/changes/run-first-governed-capability-discovery-probe-batch.
- Trigger: agent-fabric handoff start
- Date:

<domain>

## Phase Boundary

- OpenSpec change: openspec/changes/run-first-governed-capability-discovery-probe-batch
- Target project: workflow planning
- Write scope: .planning/phases/run-first-governed-capability-discovery-probe-batch/**
- Protected scope: packages/** business code

</domain>

<decisions>

## Decision Context

- **D-GOV-01:** Applies to generator capability governance: yes
- **D-GOV-02:** Source decision change: not-applicable
- **D-GOV-03:** Decision status: governed-discovery-probe
- **D-GOV-04:** Candidate capability: not-applicable
- **D-GOV-05:** Problem-space category: not-applicable
- **D-GOV-06:** Open `unclassified` findings: Experiment 01 semantic generated-source drift remains mixed; dependency lock drift remains unresolved; probe evidence must classify unexpected drift before any candidate can be selected for implementation.
- **D-GOV-07:** Allowed implementation claim: this change may run bounded probes and produce candidate-ranking evidence.
- **D-GOV-08:** Forbidden implementation claim: this change does not implement, promote, or stabilize any generator capability; it does not replace baselines or claim stable mismatch reduction.
- **D-GOV-09:** Promotion evidence required: not applicable to the probe batch; any later capability implementation or promotion requires separate evidence.

### Proposal Decision Context

- Applies to generator capability governance: yes
- Source decision changes:
  - `openspec/changes/archive/2026-09-04-investigate-generated-source-drift-normalization/`
  - `openspec/changes/archive/2026-09-04-create-governed-capability-discovery-probe-workflow/`
- Decision status: governed-discovery-probe
- Candidate capabilities to probe:
  - Typography stabilization
  - Layout Stack
  - Responsive Constraints
- Problem-space categories:
  - Typography and text layout
  - Layout primitives and component composition
  - Responsive behavior and geometry/constraints
- Open `unclassified` findings: Experiment 01 semantic generated-source drift remains mixed; dependency lock drift remains unresolved; probe evidence must classify unexpected drift before any candidate can be selected for implementation.
- Allowed implementation claim: this change may run bounded probes and produce candidate-ranking evidence.
- Forbidden implementation claim: this change does not implement, promote, or stabilize any generator capability; it does not replace baselines or claim stable mismatch reduction.
- Promotion evidence required: not applicable to the probe batch; any later capability implementation or promotion requires separate evidence.

</decisions>

<specifics>

## OpenSpec Source

- OpenSpec change: openspec/changes/run-first-governed-capability-discovery-probe-batch
- OpenSpec proposal: openspec/changes/run-first-governed-capability-discovery-probe-batch/proposal.md
- OpenSpec design: openspec/changes/run-first-governed-capability-discovery-probe-batch/design.md
- OpenSpec specs: openspec/changes/run-first-governed-capability-discovery-probe-batch/specs/
- OpenSpec tasks: openspec/changes/run-first-governed-capability-discovery-probe-batch/tasks.md

## Source Artifacts

- Project docs:
- Agent registry entry:
- Evidence or baseline inputs:

</specifics>

<canonical_refs>

## Canonical References

- OpenSpec proposal: openspec/changes/run-first-governed-capability-discovery-probe-batch/proposal.md
- OpenSpec design: openspec/changes/run-first-governed-capability-discovery-probe-batch/design.md
- OpenSpec tasks: openspec/changes/run-first-governed-capability-discovery-probe-batch/tasks.md
- Relevant architecture docs:

</canonical_refs>

## Assumptions

-

## Constraints

-
