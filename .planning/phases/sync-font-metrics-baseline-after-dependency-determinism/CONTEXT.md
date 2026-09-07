# Context

## Request

- User goal: Start GSD execution phase for openspec/changes/sync-font-metrics-baseline-after-dependency-determinism.
- Trigger: agent-fabric handoff start
- Date:

<domain>

## Phase Boundary

- OpenSpec change: openspec/changes/sync-font-metrics-baseline-after-dependency-determinism
- Target project: workflow planning
- Write scope: .planning/phases/sync-font-metrics-baseline-after-dependency-determinism/**
- Protected scope: packages/** business code

</domain>

<decisions>

## Decision Context

- **D-GOV-01:** Applies to generator capability governance: yes
- **D-GOV-02:** Source decision change: `decide-generator-capability-promotion-after-dependency-determinism`
- **D-GOV-03:** Decision status: selected
- **D-GOV-04:** Candidate capability: Font Metrics and Fallback
- **D-GOV-05:** Problem-space category: Typography / Font Metrics and Fallback
- **D-GOV-06:** Open `unclassified` findings: must be collected during execution from generated-source and visual evidence; high-impact unclassified drift blocks acceptance
- **D-GOV-07:** Allowed implementation claim: baseline-sync decision recorded; accepted baseline artifacts updated only if explicitly accepted
- **D-GOV-08:** Forbidden implementation claim: capability promotion, stable mismatch reduction, global generator improvement, or accepted baseline replacement without the baseline-sync decision and evidence gates
- **D-GOV-09:** Promotion evidence required: later separate promotion-readiness/holdout decision after baseline-sync; not this change

### Proposal Decision Context

- Applies to generator capability governance: yes
- Source decision change: `decide-generator-capability-promotion-after-dependency-determinism`
- Decision status: selected
- Candidate capability: Font Metrics and Fallback
- Problem-space category: Typography / Font Metrics and Fallback
- Open `unclassified` findings: must be collected during execution from generated-source and visual evidence; high-impact unclassified drift blocks acceptance
- Evidence consumed: Font Metrics implementation evidence, previous baseline-sync readiness attempts, generated runtime dependency determinism evidence, generated-source drift reports, and current accepted baseline manifests
- Allowed implementation claim: baseline-sync decision recorded; accepted baseline artifacts updated only if explicitly accepted
- Forbidden implementation claim: capability promotion, stable mismatch reduction, global generator improvement, or accepted baseline replacement without the baseline-sync decision and evidence gates
- Promotion evidence required: later separate promotion-readiness/holdout decision after baseline-sync; not this change

</decisions>

<specifics>

## OpenSpec Source

- OpenSpec change: openspec/changes/sync-font-metrics-baseline-after-dependency-determinism
- OpenSpec proposal: openspec/changes/sync-font-metrics-baseline-after-dependency-determinism/proposal.md
- OpenSpec design: openspec/changes/sync-font-metrics-baseline-after-dependency-determinism/design.md
- OpenSpec specs: openspec/changes/sync-font-metrics-baseline-after-dependency-determinism/specs/
- OpenSpec tasks: openspec/changes/sync-font-metrics-baseline-after-dependency-determinism/tasks.md

## Source Artifacts

- Project docs:
- Agent registry entry:
- Evidence or baseline inputs:

</specifics>

<canonical_refs>

## Canonical References

- OpenSpec proposal: openspec/changes/sync-font-metrics-baseline-after-dependency-determinism/proposal.md
- OpenSpec design: openspec/changes/sync-font-metrics-baseline-after-dependency-determinism/design.md
- OpenSpec tasks: openspec/changes/sync-font-metrics-baseline-after-dependency-determinism/tasks.md
- Relevant architecture docs:

</canonical_refs>

## Assumptions

-

## Constraints

-
