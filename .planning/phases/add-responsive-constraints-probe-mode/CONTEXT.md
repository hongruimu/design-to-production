# Context

## Request

- User goal: Start GSD execution phase for openspec/changes/add-responsive-constraints-probe-mode.
- Trigger: agent-fabric handoff start
- Date:

<domain>

## Phase Boundary

- OpenSpec change: openspec/changes/add-responsive-constraints-probe-mode
- Target project: workflow planning
- Write scope: .planning/phases/add-responsive-constraints-probe-mode/**
- Protected scope: packages/** business code

</domain>

<decisions>

## Decision Context

- **D-GOV-01:** Applies to generator capability governance: yes
- **D-GOV-02:** Source decision change: `run-first-governed-capability-discovery-probe-batch` requires comparable candidate evidence before ranking; Typography and Layout evidence now exist, Responsive remains missing.
- **D-GOV-03:** Decision status: provisional
- **D-GOV-04:** Candidate capability: Responsive Constraints
- **D-GOV-05:** Problem-space category: Responsive constraints, breakpoints, and container behavior
- **D-GOV-06:** Open `unclassified` findings: source drift that affects typography, layout stack semantics, assets, dependencies, or broad generated structure is high-impact and blocks ranking.
- **D-GOV-07:** Allowed implementation claim: `responsive-constraints-probe` can execute through the governed runner and produce candidate-ranking evidence.
- **D-GOV-08:** Forbidden implementation claim: do not claim Responsive Constraints is selected, promoted, baseline-replacing, stable, or proven to improve default `project-generator` output.
- **D-GOV-09:** Promotion evidence required: separate implementation/promotion change with safety, delta, capability-effect, holdout or cross-experiment evidence, baseline-sync decision, and architecture drift checks.

### Proposal Decision Context

- Applies to generator capability governance: yes
- Source decision change: `run-first-governed-capability-discovery-probe-batch` requires comparable candidate evidence before ranking; Typography and Layout evidence now exist, Responsive remains missing.
- Decision status: provisional
- Candidate capability: Responsive Constraints
- Problem-space category: Responsive constraints, breakpoints, and container behavior
- Open `unclassified` findings: source drift that affects typography, layout stack semantics, assets, dependencies, or broad generated structure is high-impact and blocks ranking.
- Evidence consumed: active probe batch report; archived Typography and Layout probe mode evidence.
- Allowed implementation claim: `responsive-constraints-probe` can execute through the governed runner and produce candidate-ranking evidence.
- Forbidden implementation claim: do not claim Responsive Constraints is selected, promoted, baseline-replacing, stable, or proven to improve default `project-generator` output.
- Promotion evidence required: separate implementation/promotion change with safety, delta, capability-effect, holdout or cross-experiment evidence, baseline-sync decision, and architecture drift checks.

</decisions>

<specifics>

## OpenSpec Source

- OpenSpec change: openspec/changes/add-responsive-constraints-probe-mode
- OpenSpec proposal: openspec/changes/add-responsive-constraints-probe-mode/proposal.md
- OpenSpec design: openspec/changes/add-responsive-constraints-probe-mode/design.md
- OpenSpec specs: openspec/changes/add-responsive-constraints-probe-mode/specs/
- OpenSpec tasks: openspec/changes/add-responsive-constraints-probe-mode/tasks.md

## Source Artifacts

- Project docs:
- Agent registry entry:
- Evidence or baseline inputs:

</specifics>

<canonical_refs>

## Canonical References

- OpenSpec proposal: openspec/changes/add-responsive-constraints-probe-mode/proposal.md
- OpenSpec design: openspec/changes/add-responsive-constraints-probe-mode/design.md
- OpenSpec tasks: openspec/changes/add-responsive-constraints-probe-mode/tasks.md
- Relevant architecture docs:

</canonical_refs>

## Assumptions

-

## Constraints

-
