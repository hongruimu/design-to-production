# Context

## Request

- User goal: Start GSD execution phase for openspec/changes/resolve-font-metrics-runtime-dependency-baseline-drift.
- Trigger: agent-fabric handoff start
- Date:

<domain>

## Phase Boundary

- OpenSpec change: openspec/changes/resolve-font-metrics-runtime-dependency-baseline-drift
- Target project: workflow planning
- Write scope: .planning/phases/resolve-font-metrics-runtime-dependency-baseline-drift/**
- Protected scope: packages/** business code

</domain>

<decisions>

## Decision Context

- **D-GOV-01:** Applies to generator capability governance: yes
- **D-GOV-02:** Source decision change: `openspec/changes/archive/2026-09-06-prepare-font-metrics-baseline-sync-readiness/`
- **D-GOV-03:** Decision status: selected
- **D-GOV-04:** Candidate capability: Font Metrics runtime dependency baseline drift resolution
- **D-GOV-05:** Problem-space category: Typography and text layout; agent-environment dependency/runtime drift; generated-source baseline readiness governance
- **D-GOV-06:** Open `unclassified` findings: none accepted at initialization; execution must record unresolved dependency semantics as blocking if they cannot be authorized.
- **D-GOV-07:** Allowed implementation claim: the `@next/font` to `@fontsource/inter` dependency migration has been evaluated and classified as authorized, normalization-required, implementation-adjustment-required, or needs-more-evidence.
- **D-GOV-08:** Forbidden implementation claim: accepted baselines are replaced, Font Metrics is promoted, stable mismatch reduction is proven, generated output changed, or global generator quality improved.
- **D-GOV-09:** Promotion evidence required: not applicable; promotion remains a later separate decision.

### Proposal Decision Context

Required when this change modifies `packages/project-generator/**` or claims generator capability, visual-fidelity, or mismatch improvement. For unrelated changes, set `Applies to generator capability governance` to `no` and record the reason.

- Applies to generator capability governance: yes
- Source decision change: `openspec/changes/archive/2026-09-06-prepare-font-metrics-baseline-sync-readiness/`
- Decision status: selected
- Candidate capability: Font Metrics runtime dependency baseline drift resolution
- Problem-space category: Typography and text layout; agent-environment dependency/runtime drift; generated-source baseline readiness governance
- Open `unclassified` findings: none accepted at initialization; execution must record unresolved dependency semantics as blocking if they cannot be authorized.
- Evidence consumed: Font Metrics readiness report, conservative comparator reports, current dependency drift policy, archived Font Metrics visual evidence.
- Allowed implementation claim: the `@next/font` to `@fontsource/inter` dependency migration has been evaluated and classified as authorized, normalization-required, implementation-adjustment-required, or needs-more-evidence.
- Forbidden implementation claim: accepted baselines are replaced, Font Metrics is promoted, stable mismatch reduction is proven, generated output changed, or global generator quality improved.
- Promotion evidence required: not applicable; promotion remains a later separate decision.

</decisions>

<specifics>

## OpenSpec Source

- OpenSpec change: openspec/changes/resolve-font-metrics-runtime-dependency-baseline-drift
- OpenSpec proposal: openspec/changes/resolve-font-metrics-runtime-dependency-baseline-drift/proposal.md
- OpenSpec design: openspec/changes/resolve-font-metrics-runtime-dependency-baseline-drift/design.md
- OpenSpec specs: openspec/changes/resolve-font-metrics-runtime-dependency-baseline-drift/specs/
- OpenSpec tasks: openspec/changes/resolve-font-metrics-runtime-dependency-baseline-drift/tasks.md

## Source Artifacts

- Project docs:
- Agent registry entry:
- Evidence or baseline inputs:

</specifics>

<canonical_refs>

## Canonical References

- OpenSpec proposal: openspec/changes/resolve-font-metrics-runtime-dependency-baseline-drift/proposal.md
- OpenSpec design: openspec/changes/resolve-font-metrics-runtime-dependency-baseline-drift/design.md
- OpenSpec tasks: openspec/changes/resolve-font-metrics-runtime-dependency-baseline-drift/tasks.md
- Relevant architecture docs:

</canonical_refs>

## Assumptions

-

## Constraints

-
