# Context

## Request

- User goal: Start GSD execution phase for openspec/changes/sync-font-metrics-baseline-from-replay-candidates.
- Trigger: agent-fabric handoff start
- Date:

<domain>

## Phase Boundary

- OpenSpec change: openspec/changes/sync-font-metrics-baseline-from-replay-candidates
- Target project: workflow planning
- Write scope: .planning/phases/sync-font-metrics-baseline-from-replay-candidates/**
- Protected scope: packages/** business code

</domain>

<decisions>

## Decision Context

- **D-GOV-01:** Applies to generator capability governance: yes
- **D-GOV-02:** Source decision change: `add-font-metrics-only-baseline-candidate-replay-seam`
- **D-GOV-03:** Decision status: selected
- **D-GOV-04:** Candidate capability: Font Metrics and Fallback baseline-sync
- **D-GOV-05:** Problem-space category: Typography / Font Metrics and Fallback
- **D-GOV-06:** Open `unclassified` findings: must be collected during execution from replay candidate source and visual evidence; high-impact `unclassified` drift blocks accepted baseline replacement
- **D-GOV-07:** Allowed implementation claim: Font Metrics replay candidate baseline-sync decision recorded; accepted artifacts updated only if exact candidate scope is accepted
- **D-GOV-08:** Forbidden implementation claim: Font Metrics promotion, stable mismatch reduction, global generator improvement, accepted baseline replacement without a passing baseline-sync decision, or reuse of this result for Responsive Constraints/Layout Stack promotion
- **D-GOV-09:** Promotion evidence required: separate future promotion-readiness or holdout decision after baseline-sync; not part of this change

### Proposal Decision Context

- Applies to generator capability governance: yes
- Source decision change: `add-font-metrics-only-baseline-candidate-replay-seam`
- Decision status: selected
- Candidate capability: Font Metrics and Fallback baseline-sync
- Problem-space category: Typography / Font Metrics and Fallback
- Open `unclassified` findings: must be collected during execution from replay candidate source and visual evidence; high-impact `unclassified` drift blocks accepted baseline replacement
- Evidence consumed: `font-metrics-replay-exp01-v3`, `font-metrics-replay-exp02-v2`, archived Font Metrics implementation evidence, dependency determinism evidence, prior baseline-sync split decisions, current accepted baselines, and generated-source drift reports
- Allowed implementation claim: Font Metrics replay candidate baseline-sync decision recorded; accepted artifacts updated only if exact candidate scope is accepted
- Forbidden implementation claim: Font Metrics promotion, stable mismatch reduction, global generator improvement, accepted baseline replacement without a passing baseline-sync decision, or reuse of this result for Responsive Constraints/Layout Stack promotion
- Promotion evidence required: separate future promotion-readiness or holdout decision after baseline-sync; not part of this change

</decisions>

<specifics>

## OpenSpec Source

- OpenSpec change: openspec/changes/sync-font-metrics-baseline-from-replay-candidates
- OpenSpec proposal: openspec/changes/sync-font-metrics-baseline-from-replay-candidates/proposal.md
- OpenSpec design: openspec/changes/sync-font-metrics-baseline-from-replay-candidates/design.md
- OpenSpec specs: openspec/changes/sync-font-metrics-baseline-from-replay-candidates/specs/
- OpenSpec tasks: openspec/changes/sync-font-metrics-baseline-from-replay-candidates/tasks.md

## Source Artifacts

- Project docs:
- Agent registry entry:
- Evidence or baseline inputs:

</specifics>

<canonical_refs>

## Canonical References

- OpenSpec proposal: openspec/changes/sync-font-metrics-baseline-from-replay-candidates/proposal.md
- OpenSpec design: openspec/changes/sync-font-metrics-baseline-from-replay-candidates/design.md
- OpenSpec tasks: openspec/changes/sync-font-metrics-baseline-from-replay-candidates/tasks.md
- Relevant architecture docs:

</canonical_refs>

## Assumptions

-

## Constraints

-
