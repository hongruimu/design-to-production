# Context

## Request

- User goal: Start GSD execution phase for openspec/changes/add-deterministic-governed-probe-runner.
- Trigger: agent-fabric handoff start
- Date:

<domain>

## Phase Boundary

- OpenSpec change: openspec/changes/add-deterministic-governed-probe-runner
- Target project: workflow planning
- Write scope: .planning/phases/add-deterministic-governed-probe-runner/**
- Protected scope: packages/** business code

</domain>

<decisions>

## Decision Context

- **D-GOV-01:** Applies to generator capability governance: yes
- **D-GOV-02:** Source decision change: not-applicable
- **D-GOV-03:** Decision status: enabling-runner-required
- **D-GOV-04:** Candidate capability: not-applicable
- **D-GOV-05:** Problem-space category: not-applicable
- **D-GOV-06:** Open `unclassified` findings: whether generated-source ablation is acceptable as probe evidence remains unresolved until this runner defines a manifest-backed intervention contract.
- **D-GOV-07:** Allowed implementation claim: this change may implement a governed probe runner and prove it with a noop/control probe.
- **D-GOV-08:** Forbidden implementation claim: this change does not select, implement, promote, or stabilize Typography, Layout Stack, Responsive Constraints, or any output capability; it does not replace baselines or claim stable mismatch reduction.
- **D-GOV-09:** Promotion evidence required: not applicable; promotion remains a later separate decision.

### Proposal Decision Context

- Applies to generator capability governance: yes
- Source decision changes:
  - `openspec/changes/run-first-governed-capability-discovery-probe-batch/`
  - `openspec/changes/archive/2026-09-04-create-governed-capability-discovery-probe-workflow/`
  - `openspec/changes/archive/2026-09-04-investigate-generated-source-drift-normalization/`
- Decision status: enabling-runner-required
- Candidate capabilities affected: Typography Stabilization, Layout Stack, Responsive Constraints
- Problem-space categories: Typography and text layout; Layout primitives and component composition; Responsive behavior and geometry/constraints
- Open `unclassified` findings: whether generated-source ablation is acceptable as probe evidence remains unresolved until this runner defines a manifest-backed intervention contract.
- Allowed implementation claim: this change may implement a governed probe runner and prove it with a noop/control probe.
- Forbidden implementation claim: this change does not select, implement, promote, or stabilize Typography, Layout Stack, Responsive Constraints, or any output capability; it does not replace baselines or claim stable mismatch reduction.
- Promotion evidence required: not applicable; promotion remains a later separate decision.

</decisions>

<specifics>

## OpenSpec Source

- OpenSpec change: openspec/changes/add-deterministic-governed-probe-runner
- OpenSpec proposal: openspec/changes/add-deterministic-governed-probe-runner/proposal.md
- OpenSpec design: openspec/changes/add-deterministic-governed-probe-runner/design.md
- OpenSpec specs: openspec/changes/add-deterministic-governed-probe-runner/specs/
- OpenSpec tasks: openspec/changes/add-deterministic-governed-probe-runner/tasks.md

## Source Artifacts

- Project docs:
- Agent registry entry:
- Evidence or baseline inputs:

</specifics>

<canonical_refs>

## Canonical References

- OpenSpec proposal: openspec/changes/add-deterministic-governed-probe-runner/proposal.md
- OpenSpec design: openspec/changes/add-deterministic-governed-probe-runner/design.md
- OpenSpec tasks: openspec/changes/add-deterministic-governed-probe-runner/tasks.md
- Relevant architecture docs:

</canonical_refs>

## Assumptions

-

## Constraints

-
