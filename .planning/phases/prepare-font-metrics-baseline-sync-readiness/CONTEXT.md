# Context

## Request

- User goal: Start GSD execution phase for openspec/changes/prepare-font-metrics-baseline-sync-readiness.
- Trigger: agent-fabric handoff start
- Date:

<domain>

## Phase Boundary

- OpenSpec change: openspec/changes/prepare-font-metrics-baseline-sync-readiness
- Target project: workflow planning
- Write scope: .planning/phases/prepare-font-metrics-baseline-sync-readiness/**
- Protected scope: packages/** business code

</domain>

<decisions>

## Decision Context

- **D-GOV-01:** Applies to generator capability governance: yes
- **D-GOV-02:** Source decision change: `openspec/changes/archive/2026-09-06-evaluate-generator-capabilities-promotion-readiness/`
- **D-GOV-03:** Decision status: selected
- **D-GOV-04:** Candidate capability: Font Metrics and Fallback baseline-sync readiness
- **D-GOV-05:** Problem-space category: Typography and text layout; generated-source baseline readiness governance
- **D-GOV-06:** Open `unclassified` findings: none accepted at initialization; execution must record any unresolved generated-source or visual-evidence ambiguity as blocking or non-blocking with rationale.
- **D-GOV-07:** Allowed implementation claim: Font Metrics baseline-sync readiness has been evaluated and classified as `ready-for-baseline-sync`, `blocked-by-drift`, or `needs-more-evidence`.
- **D-GOV-08:** Forbidden implementation claim: Font Metrics is promoted, accepted baselines are replaced, stable mismatch reduction is proven, global generator quality improved, or generated output changed.
- **D-GOV-09:** Promotion evidence required: not applicable for this change; promotion requires a separate promotion decision after baseline-sync and holdout/cross-experiment gates are satisfied.

### Proposal Decision Context

Required when this change modifies `packages/project-generator/**` or claims generator capability, visual-fidelity, or mismatch improvement. For unrelated changes, set `Applies to generator capability governance` to `no` and record the reason.

- Applies to generator capability governance: yes
- Source decision change: `openspec/changes/archive/2026-09-06-evaluate-generator-capabilities-promotion-readiness/`
- Decision status: selected
- Candidate capability: Font Metrics and Fallback baseline-sync readiness
- Problem-space category: Typography and text layout; generated-source baseline readiness governance
- Open `unclassified` findings: none accepted at initialization; execution must record any unresolved generated-source or visual-evidence ambiguity as blocking or non-blocking with rationale.
- Evidence consumed: archived Font Metrics implementation evidence, promotion-readiness decision, generated-source comparator/dependency determinism evidence, and current baseline-readiness specs.
- Allowed implementation claim: Font Metrics baseline-sync readiness has been evaluated and classified as `ready-for-baseline-sync`, `blocked-by-drift`, or `needs-more-evidence`.
- Forbidden implementation claim: Font Metrics is promoted, accepted baselines are replaced, stable mismatch reduction is proven, global generator quality improved, or generated output changed.
- Promotion evidence required: not applicable for this change; promotion requires a separate promotion decision after baseline-sync and holdout/cross-experiment gates are satisfied.

</decisions>

<specifics>

## OpenSpec Source

- OpenSpec change: openspec/changes/prepare-font-metrics-baseline-sync-readiness
- OpenSpec proposal: openspec/changes/prepare-font-metrics-baseline-sync-readiness/proposal.md
- OpenSpec design: openspec/changes/prepare-font-metrics-baseline-sync-readiness/design.md
- OpenSpec specs: openspec/changes/prepare-font-metrics-baseline-sync-readiness/specs/
- OpenSpec tasks: openspec/changes/prepare-font-metrics-baseline-sync-readiness/tasks.md

## Source Artifacts

- Project docs:
- Agent registry entry:
- Evidence or baseline inputs:

</specifics>

<canonical_refs>

## Canonical References

- OpenSpec proposal: openspec/changes/prepare-font-metrics-baseline-sync-readiness/proposal.md
- OpenSpec design: openspec/changes/prepare-font-metrics-baseline-sync-readiness/design.md
- OpenSpec tasks: openspec/changes/prepare-font-metrics-baseline-sync-readiness/tasks.md
- Relevant architecture docs:

</canonical_refs>

## Assumptions

-

## Constraints

-
