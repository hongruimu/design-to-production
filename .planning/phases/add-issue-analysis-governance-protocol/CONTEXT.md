# Context

## Request

- User goal: Start GSD execution phase for openspec/changes/add-issue-analysis-governance-protocol.
- Trigger: agent-fabric handoff start
- Date:

<domain>

## Phase Boundary

- OpenSpec change: openspec/changes/add-issue-analysis-governance-protocol
- Target project: workflow planning
- Write scope: .planning/phases/add-issue-analysis-governance-protocol/**
- Protected scope: packages/** business code

</domain>

<decisions>

## Decision Context

- **D-GOV-01:** Applies to generator capability governance: yes
- **D-GOV-02:** Source decision change: `openspec/changes/archive/2026-09-03-implement-font-metrics-fallback-capability/`
- **D-GOV-03:** Decision status: selected
- **D-GOV-04:** Candidate capability: Issue Analysis Governance Protocol
- **D-GOV-05:** Problem-space category: workflow governance, with generator-specific gate mapping when an issue affects `project-generator`, visual fidelity, baseline, or promotion claims.
- **D-GOV-06:** Open `unclassified` findings: the protocol must allow `unclassified` or `unknown` root cause when evidence is insufficient, and must prevent premature forced attribution.
- **D-GOV-07:** Allowed implementation claim: the workflow can require structured analysis and evidence recording for non-trivial issues before fixes or completion claims.
- **D-GOV-08:** Forbidden implementation claim: the protocol can guarantee every future agent decision is correct or replace human review.
- **D-GOV-09:** Promotion evidence required: successful use on at least one active change, template coverage, and verification that the protocol does not block trivial questions or force business-code changes.

### Proposal Decision Context

- Applies to generator capability governance: yes
- Source decision change: `openspec/changes/archive/2026-09-03-implement-font-metrics-fallback-capability/`
- Decision status: selected
- Candidate capability: Issue Analysis Governance Protocol
- Problem-space category: workflow governance, with generator-specific gate mapping when an issue affects `project-generator`, visual fidelity, baseline, or promotion claims.
- Open `unclassified` findings: the protocol must allow `unclassified` or `unknown` root cause when evidence is insufficient, and must prevent premature forced attribution.
- Evidence consumed: repeated review corrections during Font Metrics and Fallback, Visual Diff Hard Gate hardening, Archive workflow bridge failure, and existing `docs/architecture/project-generator.md` claim-boundary rules.
- Allowed implementation claim: the workflow can require structured analysis and evidence recording for non-trivial issues before fixes or completion claims.
- Forbidden implementation claim: the protocol can guarantee every future agent decision is correct or replace human review.
- Promotion evidence required: successful use on at least one active change, template coverage, and verification that the protocol does not block trivial questions or force business-code changes.

</decisions>

<specifics>

## OpenSpec Source

- OpenSpec change: openspec/changes/add-issue-analysis-governance-protocol
- OpenSpec proposal: openspec/changes/add-issue-analysis-governance-protocol/proposal.md
- OpenSpec design: openspec/changes/add-issue-analysis-governance-protocol/design.md
- OpenSpec specs: openspec/changes/add-issue-analysis-governance-protocol/specs/
- OpenSpec tasks: openspec/changes/add-issue-analysis-governance-protocol/tasks.md

## Source Artifacts

- Project docs:
- Agent registry entry:
- Evidence or baseline inputs:

</specifics>

<canonical_refs>

## Canonical References

- OpenSpec proposal: openspec/changes/add-issue-analysis-governance-protocol/proposal.md
- OpenSpec design: openspec/changes/add-issue-analysis-governance-protocol/design.md
- OpenSpec tasks: openspec/changes/add-issue-analysis-governance-protocol/tasks.md
- Relevant architecture docs:

</canonical_refs>

## Assumptions

-

## Constraints

-
