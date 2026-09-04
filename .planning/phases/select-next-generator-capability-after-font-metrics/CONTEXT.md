# Context

## Request

- User goal: Start GSD execution phase for openspec/changes/select-next-generator-capability-after-font-metrics.
- Trigger: agent-fabric handoff start
- Date:

<domain>

## Phase Boundary

- OpenSpec change: openspec/changes/select-next-generator-capability-after-font-metrics
- Target project: workflow planning
- Write scope: .planning/phases/select-next-generator-capability-after-font-metrics/**
- Protected scope: packages/** business code

</domain>

<decisions>

## Decision Context

- **D-GOV-01:** Applies to generator capability governance: yes
- **D-GOV-02:** Source decision change: `openspec/changes/archive/2026-09-03-implement-font-metrics-fallback-capability/`
- **D-GOV-03:** Decision status: provisional
- **D-GOV-04:** Candidate capability: next capability candidate to be selected by this change; likely candidates include `Layout Stack`, `Responsive Constraints`, `Asset and Vector Handling`, `Token and Theme Emission`, and continued Typography stabilization.
- **D-GOV-05:** Problem-space category: to be determined by residual mismatch attribution across the thirteen generator problem-space categories.
- **D-GOV-06:** Open `unclassified` findings: unknown until residual evidence is reviewed; high-impact `unclassified` findings must block selection or be explicitly scoped out.
- **D-GOV-07:** Allowed implementation claim: this change may select, defer, or reject the next generator capability based on documented evidence and scoring.
- **D-GOV-08:** Forbidden implementation claim: this change does not implement a generator capability, does not modify generated page output, does not claim mismatch reduction, and does not promote Font Metrics or any next capability to stable behavior.
- **D-GOV-09:** Promotion evidence required: not applicable for this selection change; the selected follow-up implementation must require browser render evidence, visual diff, visual delta, capability effect, regression or holdout rationale, baseline-sync decision, and architecture drift check.

### Proposal Decision Context

- Applies to generator capability governance: yes
- Source decision change: `openspec/changes/archive/2026-09-03-implement-font-metrics-fallback-capability/`
- Decision status: provisional
- Candidate capability: next capability candidate to be selected by this change; likely candidates include `Layout Stack`, `Responsive Constraints`, `Asset and Vector Handling`, `Token and Theme Emission`, and continued Typography stabilization.
- Problem-space category: to be determined by residual mismatch attribution across the thirteen generator problem-space categories.
- Open `unclassified` findings: unknown until residual evidence is reviewed; high-impact `unclassified` findings must block selection or be explicitly scoped out.
- Evidence consumed: Font Metrics archived OpenSpec artifacts, Font Metrics GSD summary/verification, existing Experiment 01/02 visual evidence, `docs/architecture/project-generator-system-roadmap.md`, `docs/architecture/project-generator-capability-system-adversarial-review.md`, and `docs/architecture/project-generator.md`.
- Allowed implementation claim: this change may select, defer, or reject the next generator capability based on documented evidence and scoring.
- Forbidden implementation claim: this change does not implement a generator capability, does not modify generated page output, does not claim mismatch reduction, and does not promote Font Metrics or any next capability to stable behavior.
- Promotion evidence required: not applicable for this selection change; the selected follow-up implementation must require browser render evidence, visual diff, visual delta, capability effect, regression or holdout rationale, baseline-sync decision, and architecture drift check.

</decisions>

<specifics>

## OpenSpec Source

- OpenSpec change: openspec/changes/select-next-generator-capability-after-font-metrics
- OpenSpec proposal: openspec/changes/select-next-generator-capability-after-font-metrics/proposal.md
- OpenSpec design: openspec/changes/select-next-generator-capability-after-font-metrics/design.md
- OpenSpec specs: openspec/changes/select-next-generator-capability-after-font-metrics/specs/
- OpenSpec tasks: openspec/changes/select-next-generator-capability-after-font-metrics/tasks.md

## Source Artifacts

- Project docs:
- Agent registry entry:
- Evidence or baseline inputs:

</specifics>

<canonical_refs>

## Canonical References

- OpenSpec proposal: openspec/changes/select-next-generator-capability-after-font-metrics/proposal.md
- OpenSpec design: openspec/changes/select-next-generator-capability-after-font-metrics/design.md
- OpenSpec tasks: openspec/changes/select-next-generator-capability-after-font-metrics/tasks.md
- Relevant architecture docs:

</canonical_refs>

## Assumptions

-

## Constraints

-
