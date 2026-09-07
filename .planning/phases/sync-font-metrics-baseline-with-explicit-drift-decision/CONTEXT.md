# Context

## Request

- User goal: Start GSD execution phase for openspec/changes/sync-font-metrics-baseline-with-explicit-drift-decision.
- Trigger: agent-fabric handoff start
- Date:

<domain>

## Phase Boundary

- OpenSpec change: openspec/changes/sync-font-metrics-baseline-with-explicit-drift-decision
- Target project: workflow planning
- Write scope: .planning/phases/sync-font-metrics-baseline-with-explicit-drift-decision/**
- Protected scope: packages/** business code

</domain>

<decisions>

## Decision Context

- **D-GOV-01:** Applies to generator capability governance: yes
- **D-GOV-02:** Source decision change: `add-font-metrics-baseline-sync-drift-decision-path`, after `sync-font-metrics-baseline-from-replay-candidates` and `add-font-metrics-only-baseline-candidate-replay-seam`
- **D-GOV-03:** Decision status: selected
- **D-GOV-04:** Candidate capability: Font Metrics and Fallback baseline-sync
- **D-GOV-05:** Problem-space category: Typography and text layout / Font Metrics and Fallback
- **D-GOV-06:** Open `unclassified` findings: must be collected during execution from generated-source comparator, visual diff, and baseline update reports; high-impact `unclassified` or unrelated semantic drift blocks accepted baseline replacement
- **D-GOV-07:** Allowed implementation claim: scoped Font Metrics accepted baseline replacement was accepted or rejected through the official baseline-sync path
- **D-GOV-08:** Forbidden implementation claim: Font Metrics promotion, stable mismatch reduction, holdout readiness, global generator improvement, or accepted baseline replacement without passing gates
- **D-GOV-09:** Promotion evidence required: separate future `promotion-readiness` change with regression/holdout evidence; not part of this change

### Proposal Decision Context

- Applies to generator capability governance: yes
- Source decision change: `add-font-metrics-baseline-sync-drift-decision-path`, after `sync-font-metrics-baseline-from-replay-candidates` and `add-font-metrics-only-baseline-candidate-replay-seam`
- Decision status: selected
- Candidate capability: Font Metrics and Fallback baseline-sync
- Problem-space category: Typography and text layout / Font Metrics and Fallback
- Open `unclassified` findings: must be collected during execution from generated-source comparator, visual diff, and baseline update reports; high-impact `unclassified` or unrelated semantic drift blocks accepted baseline replacement
- Evidence consumed: archived replay candidate evidence, deterministic dependency evidence, explicit baseline-sync drift decision path evidence, current accepted baselines, and official baseline update outputs
- Allowed implementation claim: scoped Font Metrics accepted baseline replacement was accepted or rejected through the official baseline-sync path
- Forbidden implementation claim: Font Metrics promotion, stable mismatch reduction, holdout readiness, global generator improvement, or accepted baseline replacement without passing gates
- Promotion evidence required: separate future `promotion-readiness` change with regression/holdout evidence; not part of this change

</decisions>

<specifics>

## OpenSpec Source

- OpenSpec change: openspec/changes/sync-font-metrics-baseline-with-explicit-drift-decision
- OpenSpec proposal: openspec/changes/sync-font-metrics-baseline-with-explicit-drift-decision/proposal.md
- OpenSpec design: openspec/changes/sync-font-metrics-baseline-with-explicit-drift-decision/design.md
- OpenSpec specs: openspec/changes/sync-font-metrics-baseline-with-explicit-drift-decision/specs/
- OpenSpec tasks: openspec/changes/sync-font-metrics-baseline-with-explicit-drift-decision/tasks.md

## Source Artifacts

- Project docs:
- Agent registry entry:
- Evidence or baseline inputs:

</specifics>

<canonical_refs>

## Canonical References

- OpenSpec proposal: openspec/changes/sync-font-metrics-baseline-with-explicit-drift-decision/proposal.md
- OpenSpec design: openspec/changes/sync-font-metrics-baseline-with-explicit-drift-decision/design.md
- OpenSpec tasks: openspec/changes/sync-font-metrics-baseline-with-explicit-drift-decision/tasks.md
- Relevant architecture docs:

</canonical_refs>

## Assumptions

-

## Constraints

-
