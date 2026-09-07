# Context

## Request

- User goal: Start GSD execution phase for openspec/changes/add-font-metrics-only-baseline-candidate-replay-seam.
- Trigger: agent-fabric handoff start
- Date:

<domain>

## Phase Boundary

- OpenSpec change: openspec/changes/add-font-metrics-only-baseline-candidate-replay-seam
- Target project: workflow planning
- Write scope: .planning/phases/add-font-metrics-only-baseline-candidate-replay-seam/**
- Protected scope: packages/** business code

</domain>

<decisions>

## Decision Context

- **D-GOV-01:** Applies to generator capability governance: yes
- **D-GOV-02:** Source decision change: `create-font-metrics-deterministic-baseline-sync-candidate`
- **D-GOV-03:** Decision status: selected
- **D-GOV-04:** Candidate capability: `Font Metrics and Fallback`
- **D-GOV-05:** Problem-space category: Typography and text layout
- **D-GOV-06:** Open `unclassified` findings: none blocking at initialization; any unexpected replay drift must be classified or stop/split.
- **D-GOV-07:** Allowed implementation claim: a candidate-scoped Font Metrics-only deterministic replay seam was implemented and verified for covered fixtures.
- **D-GOV-08:** Forbidden implementation claim: Font Metrics baseline accepted, Font Metrics promoted, accepted baseline replaced, stable mismatch reduction proven, or global generator improvement proven.
- **D-GOV-09:** Promotion evidence required: separate baseline-sync and promotion-readiness changes after clean candidate evidence exists.

### Proposal Decision Context

- Applies to generator capability governance: yes
- Source decision change: `create-font-metrics-deterministic-baseline-sync-candidate`
- Decision status: selected
- Candidate capability: `Font Metrics and Fallback`
- Problem-space category: Typography and text layout
- Open `unclassified` findings: none blocking at initialization; any unexpected replay drift must be classified or stop/split.
- Evidence consumed: archived `split-required` decision showing Experiment 01 locally clean and Experiment 02 contaminated by Layout Stack in current deterministic output.
- Allowed implementation claim: a candidate-scoped Font Metrics-only deterministic replay seam was implemented and verified for covered fixtures.
- Forbidden implementation claim: Font Metrics baseline accepted, Font Metrics promoted, accepted baseline replaced, stable mismatch reduction proven, or global generator improvement proven.
- Promotion evidence required: separate baseline-sync and promotion-readiness changes after clean candidate evidence exists.

</decisions>

<specifics>

## OpenSpec Source

- OpenSpec change: openspec/changes/add-font-metrics-only-baseline-candidate-replay-seam
- OpenSpec proposal: openspec/changes/add-font-metrics-only-baseline-candidate-replay-seam/proposal.md
- OpenSpec design: openspec/changes/add-font-metrics-only-baseline-candidate-replay-seam/design.md
- OpenSpec specs: openspec/changes/add-font-metrics-only-baseline-candidate-replay-seam/specs/
- OpenSpec tasks: openspec/changes/add-font-metrics-only-baseline-candidate-replay-seam/tasks.md

## Source Artifacts

- Project docs:
- Agent registry entry:
- Evidence or baseline inputs:

</specifics>

<canonical_refs>

## Canonical References

- OpenSpec proposal: openspec/changes/add-font-metrics-only-baseline-candidate-replay-seam/proposal.md
- OpenSpec design: openspec/changes/add-font-metrics-only-baseline-candidate-replay-seam/design.md
- OpenSpec tasks: openspec/changes/add-font-metrics-only-baseline-candidate-replay-seam/tasks.md
- Relevant architecture docs:

</canonical_refs>

## Assumptions

-

## Constraints

-
