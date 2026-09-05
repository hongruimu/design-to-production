# Context

## Request

- User goal: Start GSD execution phase for openspec/changes/classify-generated-source-drift-for-candidate-gates.
- Trigger: agent-fabric handoff start
- Date:

<domain>

## Phase Boundary

- OpenSpec change: openspec/changes/classify-generated-source-drift-for-candidate-gates
- Target project: workflow planning
- Write scope: .planning/phases/classify-generated-source-drift-for-candidate-gates/**
- Protected scope: packages/** business code

</domain>

<decisions>

## Decision Context

- **D-GOV-01:** Applies to generator capability governance: yes
- **D-GOV-02:** Source decision change: Responsive Constraints implementation exposed that visual/responsive evidence can pass while generated-source strict hash fails because the current gate conflates implementation drift with baseline replay failure.
- **D-GOV-03:** Decision status: selected
- **D-GOV-04:** Candidate capability: generated-source drift candidate gates
- **D-GOV-05:** Problem-space category: workflow/evidence governance; supports all generator capability categories.
- **D-GOV-06:** Open `unclassified` findings: current gate cannot distinguish `expected-capability-drift`, `metadata-path-drift`, `dependency-drift`, `format-only-drift`, `semantic-output-drift`, and `unclassified` for candidate implementation workflows.
- **D-GOV-07:** Allowed implementation claim: candidate implementation gates can complete when strict hash fails only if drift is classified, non-blocking, and Visual Diff Hard Gate passes.
- **D-GOV-08:** Forbidden implementation claim: classified drift does not imply baseline replacement, promotion, stable mismatch reduction, or global generator improvement.
- **D-GOV-09:** Promotion evidence required: separate baseline-sync or promotion change with regression/holdout evidence, normalized source drift, and explicit accepted-baseline decision.

### Proposal Decision Context

- Applies to generator capability governance: yes
- Source decision change: Responsive Constraints implementation exposed that visual/responsive evidence can pass while generated-source strict hash fails because the current gate conflates implementation drift with baseline replay failure.
- Decision status: selected
- Candidate capability: generated-source drift candidate gates
- Problem-space category: workflow/evidence governance; supports all generator capability categories.
- Open `unclassified` findings: current gate cannot distinguish `expected-capability-drift`, `metadata-path-drift`, `dependency-drift`, `format-only-drift`, `semantic-output-drift`, and `unclassified` for candidate implementation workflows.
- Evidence consumed: `implement-responsive-constraints-generator-capability` verification evidence, `generated-source-drift-normalization` spec, `experiment-candidate-evaluation.ts` strict hash behavior, and Experiment 02 baseline-comparison output.
- Allowed implementation claim: candidate implementation gates can complete when strict hash fails only if drift is classified, non-blocking, and Visual Diff Hard Gate passes.
- Forbidden implementation claim: classified drift does not imply baseline replacement, promotion, stable mismatch reduction, or global generator improvement.
- Promotion evidence required: separate baseline-sync or promotion change with regression/holdout evidence, normalized source drift, and explicit accepted-baseline decision.

</decisions>

<specifics>

## OpenSpec Source

- OpenSpec change: openspec/changes/classify-generated-source-drift-for-candidate-gates
- OpenSpec proposal: openspec/changes/classify-generated-source-drift-for-candidate-gates/proposal.md
- OpenSpec design: openspec/changes/classify-generated-source-drift-for-candidate-gates/design.md
- OpenSpec specs: openspec/changes/classify-generated-source-drift-for-candidate-gates/specs/
- OpenSpec tasks: openspec/changes/classify-generated-source-drift-for-candidate-gates/tasks.md

## Source Artifacts

- Project docs:
- Agent registry entry:
- Evidence or baseline inputs:

</specifics>

<canonical_refs>

## Canonical References

- OpenSpec proposal: openspec/changes/classify-generated-source-drift-for-candidate-gates/proposal.md
- OpenSpec design: openspec/changes/classify-generated-source-drift-for-candidate-gates/design.md
- OpenSpec tasks: openspec/changes/classify-generated-source-drift-for-candidate-gates/tasks.md
- Relevant architecture docs:

</canonical_refs>

## Assumptions

-

## Constraints

-
