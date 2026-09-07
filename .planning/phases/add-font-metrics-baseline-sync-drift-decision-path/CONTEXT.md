# Context

## Request

- User goal: Start GSD execution phase for openspec/changes/add-font-metrics-baseline-sync-drift-decision-path.
- Trigger: agent-fabric handoff start
- Date:

<domain>

## Phase Boundary

- OpenSpec change: openspec/changes/add-font-metrics-baseline-sync-drift-decision-path
- Target project: workflow planning
- Write scope: .planning/phases/add-font-metrics-baseline-sync-drift-decision-path/**
- Protected scope: packages/** business code

</domain>

<decisions>

## Decision Context

- **D-GOV-01:** Applies to generator capability governance: yes
- **D-GOV-02:** Source decision change: `sync-font-metrics-baseline-from-replay-candidates`
- **D-GOV-03:** Decision status: selected
- **D-GOV-04:** Candidate capability: Font Metrics and Fallback baseline-sync drift decision path
- **D-GOV-05:** Problem-space category: Typography / Font Metrics and Fallback; Generated-source drift normalization
- **D-GOV-06:** Open `unclassified` findings: generated-source drift stays blocking when not explicitly classified as Font Metrics expected drift, metadata/path drift, dependency-deterministic drift, or another non-blocking allowed class
- **D-GOV-07:** Allowed implementation claim: a fail-closed baseline-sync drift decision path exists and can classify scoped Font Metrics replay drift for later baseline-sync evaluation
- **D-GOV-08:** Forbidden implementation claim: accepted baseline replacement, Font Metrics promotion, stable mismatch reduction, global generator improvement, or global weakening of `semantic-output-drift`
- **D-GOV-09:** Promotion evidence required: separate future promotion-readiness or holdout decision after any accepted baseline-sync; not part of this change

### Proposal Decision Context

- Applies to generator capability governance: yes
- Source decision change: `sync-font-metrics-baseline-from-replay-candidates`
- Decision status: selected
- Candidate capability: Font Metrics and Fallback baseline-sync drift decision path
- Problem-space category: Typography / Font Metrics and Fallback; Generated-source drift normalization
- Open `unclassified` findings: generated-source drift stays blocking when not explicitly classified as Font Metrics expected drift, metadata/path drift, dependency-deterministic drift, or another non-blocking allowed class
- Evidence consumed: `sync-font-metrics-baseline-from-replay-candidates`, `add-font-metrics-only-baseline-candidate-replay-seam`, candidate `baseline-comparison.json` files, visual reports, and exact dependency manifests
- Allowed implementation claim: a fail-closed baseline-sync drift decision path exists and can classify scoped Font Metrics replay drift for later baseline-sync evaluation
- Forbidden implementation claim: accepted baseline replacement, Font Metrics promotion, stable mismatch reduction, global generator improvement, or global weakening of `semantic-output-drift`
- Promotion evidence required: separate future promotion-readiness or holdout decision after any accepted baseline-sync; not part of this change

</decisions>

<specifics>

## OpenSpec Source

- OpenSpec change: openspec/changes/add-font-metrics-baseline-sync-drift-decision-path
- OpenSpec proposal: openspec/changes/add-font-metrics-baseline-sync-drift-decision-path/proposal.md
- OpenSpec design: openspec/changes/add-font-metrics-baseline-sync-drift-decision-path/design.md
- OpenSpec specs: openspec/changes/add-font-metrics-baseline-sync-drift-decision-path/specs/
- OpenSpec tasks: openspec/changes/add-font-metrics-baseline-sync-drift-decision-path/tasks.md

## Source Artifacts

- Project docs:
- Agent registry entry:
- Evidence or baseline inputs:

</specifics>

<canonical_refs>

## Canonical References

- OpenSpec proposal: openspec/changes/add-font-metrics-baseline-sync-drift-decision-path/proposal.md
- OpenSpec design: openspec/changes/add-font-metrics-baseline-sync-drift-decision-path/design.md
- OpenSpec tasks: openspec/changes/add-font-metrics-baseline-sync-drift-decision-path/tasks.md
- Relevant architecture docs:

</canonical_refs>

## Assumptions

-

## Constraints

-
