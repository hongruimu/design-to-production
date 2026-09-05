# Context

## Request

- User goal: Start GSD execution phase for openspec/changes/implement-responsive-constraints-generator-capability.
- Trigger: agent-fabric handoff start
- Date:

<domain>

## Phase Boundary

- OpenSpec change: openspec/changes/implement-responsive-constraints-generator-capability
- Target project: workflow planning
- Write scope: .planning/phases/implement-responsive-constraints-generator-capability/**
- Protected scope: packages/** business code

</domain>

<decisions>

## Decision Context

- **D-GOV-01:** Applies to generator capability governance: yes
- **D-GOV-02:** Source decision change: `run-first-governed-capability-discovery-probe-batch` selected `responsive-constraints` for implementation after comparing Typography, Layout, and Responsive governed probes.
- **D-GOV-03:** Decision status: selected
- **D-GOV-04:** Candidate capability: `responsive-constraints`
- **D-GOV-05:** Problem-space category: 6, Responsive behavior, with dependencies on category 4, Geometry and constraints, when container bounds or min/max constraints affect breakpoints.
- **D-GOV-06:** Open `unclassified` findings: any mismatch lacking explicit responsive attribution, source drift classification, or Design IR responsive facts must remain `unclassified` and block promotion claims.
- **D-GOV-07:** Allowed implementation claim: `project-generator` has an implemented Responsive Constraints seam within the verified evidence scope.
- **D-GOV-08:** Forbidden implementation claim: the probe or this implementation alone proves stable mismatch reduction, baseline replacement, global generator improvement, or promoted default behavior.
- **D-GOV-09:** Promotion evidence required: regression and holdout evidence, stable baseline-sync decision, visual delta against accepted baselines, source drift classification, architecture drift check, and explicit promotion review.

### Proposal Decision Context

- Applies to generator capability governance: yes
- Source decision change: `run-first-governed-capability-discovery-probe-batch` selected `responsive-constraints` for implementation after comparing Typography, Layout, and Responsive governed probes.
- Decision status: selected
- Candidate capability: `responsive-constraints`
- Problem-space category: 6, Responsive behavior, with dependencies on category 4, Geometry and constraints, when container bounds or min/max constraints affect breakpoints.
- Open `unclassified` findings: any mismatch lacking explicit responsive attribution, source drift classification, or Design IR responsive facts must remain `unclassified` and block promotion claims.
- Evidence consumed: archived probe batch report, responsive probe report, visual/source probe evidence, architecture roadmap, and generator capability review documents.
- Allowed implementation claim: `project-generator` has an implemented Responsive Constraints seam within the verified evidence scope.
- Forbidden implementation claim: the probe or this implementation alone proves stable mismatch reduction, baseline replacement, global generator improvement, or promoted default behavior.
- Promotion evidence required: regression and holdout evidence, stable baseline-sync decision, visual delta against accepted baselines, source drift classification, architecture drift check, and explicit promotion review.

</decisions>

<specifics>

## OpenSpec Source

- OpenSpec change: openspec/changes/implement-responsive-constraints-generator-capability
- OpenSpec proposal: openspec/changes/implement-responsive-constraints-generator-capability/proposal.md
- OpenSpec design: openspec/changes/implement-responsive-constraints-generator-capability/design.md
- OpenSpec specs: openspec/changes/implement-responsive-constraints-generator-capability/specs/
- OpenSpec tasks: openspec/changes/implement-responsive-constraints-generator-capability/tasks.md

## Source Artifacts

- Project docs:
- Agent registry entry:
- Evidence or baseline inputs:

</specifics>

<canonical_refs>

## Canonical References

- OpenSpec proposal: openspec/changes/implement-responsive-constraints-generator-capability/proposal.md
- OpenSpec design: openspec/changes/implement-responsive-constraints-generator-capability/design.md
- OpenSpec tasks: openspec/changes/implement-responsive-constraints-generator-capability/tasks.md
- Relevant architecture docs:

</canonical_refs>

## Assumptions

-

## Constraints

-
