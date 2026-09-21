# Context

## Request

- User goal: Start GSD execution phase for openspec/changes/classify-experiment-03-semantic-section-components.
- Trigger: agent-fabric handoff start
- Date:

<domain>

## Phase Boundary

- OpenSpec change: openspec/changes/classify-experiment-03-semantic-section-components
- Target project: workflow planning
- Write scope: .planning/phases/classify-experiment-03-semantic-section-components/**
- Protected scope: packages/** business code

</domain>

<decisions>

## Decision Context

- **D-GOV-01:** Applies to generator capability governance: yes
- **D-GOV-02:** Source decision change: post-pass assessment selected `split-upstream-downstream`; semantic gate requires source-understanding-first work before downstream generator compilation.
- **D-GOV-03:** Decision status: selected
- **D-GOV-04:** Candidate capability: Experiment 03 semantic section/component classification.
- **D-GOV-05:** Problem-space category: content and semantics; component recognition; page-template inference; asset-vs-raster distinction; layout composition; `unclassified` when source evidence is insufficient.
- **D-GOV-06:** Open `unclassified` findings: fallback-backed sections whose component semantics cannot be inferred from source artifacts remain `unclassified` and do not count as semantic success.
- **D-GOV-07:** Allowed implementation claim: bounded source-understanding classification implemented for configured Experiment 03 evidence with measured semantic-coverage movement.
- **D-GOV-08:** Forbidden implementation claim: generator promotion, accepted baseline replacement, stable mismatch reduction, final broad Experiment 03 acceptance, global generator improvement, or semantic acceptance if fallback budget/semantic coverage gates fail.
- **D-GOV-09:** Promotion evidence required: later promotion-readiness with cross-experiment/holdout evidence, Visual Diff Gate, Semantic Coverage Gate, Raster Fallback Budget, source-drift classification, and explicit promotion decision.

### Proposal Decision Context

- Applies to generator capability governance: yes
- Source decision change: post-pass assessment selected `split-upstream-downstream`; semantic gate requires source-understanding-first work before downstream generator compilation.
- Decision status: selected
- Candidate capability: Experiment 03 semantic section/component classification.
- Problem-space category: content and semantics; component recognition; page-template inference; asset-vs-raster distinction; layout composition; `unclassified` when source evidence is insufficient.
- Open `unclassified` findings: fallback-backed sections whose component semantics cannot be inferred from source artifacts remain `unclassified` and do not count as semantic success.
- Evidence consumed: `SEMANTIC_CODE_GENERATION_GATE.md`, `POST_PASS_FALLBACK_RELIANCE.md`, Experiment 03 Design IR/source artifacts, and final visual evidence.
- Allowed implementation claim: bounded source-understanding classification implemented for configured Experiment 03 evidence with measured semantic-coverage movement.
- Forbidden implementation claim: generator promotion, accepted baseline replacement, stable mismatch reduction, final broad Experiment 03 acceptance, global generator improvement, or semantic acceptance if fallback budget/semantic coverage gates fail.
- Promotion evidence required: later promotion-readiness with cross-experiment/holdout evidence, Visual Diff Gate, Semantic Coverage Gate, Raster Fallback Budget, source-drift classification, and explicit promotion decision.

</decisions>

<specifics>

## OpenSpec Source

- OpenSpec change: openspec/changes/classify-experiment-03-semantic-section-components
- OpenSpec proposal: openspec/changes/classify-experiment-03-semantic-section-components/proposal.md
- OpenSpec design: openspec/changes/classify-experiment-03-semantic-section-components/design.md
- OpenSpec specs: openspec/changes/classify-experiment-03-semantic-section-components/specs/
- OpenSpec tasks: openspec/changes/classify-experiment-03-semantic-section-components/tasks.md

## Source Artifacts

- Project docs:
- Agent registry entry:
- Evidence or baseline inputs:

</specifics>

<canonical_refs>

## Canonical References

- OpenSpec proposal: openspec/changes/classify-experiment-03-semantic-section-components/proposal.md
- OpenSpec design: openspec/changes/classify-experiment-03-semantic-section-components/design.md
- OpenSpec tasks: openspec/changes/classify-experiment-03-semantic-section-components/tasks.md
- Relevant architecture docs:

</canonical_refs>

## Assumptions

-

## Constraints

-
