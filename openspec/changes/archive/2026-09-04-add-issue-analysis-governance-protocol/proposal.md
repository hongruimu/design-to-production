# Proposal: add-issue-analysis-governance-protocol

## Problem

During recent workflow and generator changes, important issues were often found only after the user explicitly asked for another review. Examples include treating visual mismatch threshold pass as enough evidence, missing the distinction between visual safety and visual improvement, and discovering archive bridge behavior only after OpenSpec had already moved the change.

The project needs a lightweight, repeatable issue-analysis protocol so non-trivial problems are classified, evaluated against the right gates, and resolved with explicit claim boundaries before the agent proposes fixes or marks work complete.

## Change Classification

- Risk level: medium
- Change type: workflow
- Minimum loop applicability: Characterize identifies issue types and affected gates; Select chooses the smallest governance surface; Contract defines the protocol; Compile updates project-local workflow/templates/docs only; Prove validates that future changes have a clear place to record issue analysis without forcing business-code edits.

## Affected Foundations

- Layered problem space plus `unclassified`: issue classification must support multi-label root-cause categories and preserve unknowns instead of forcing a single convenient label.
- Authoritative Design IR contract: not directly affected; issues touching Design IR must route to the relevant OpenSpec or architecture artifact rather than this governance protocol redefining Design IR.
- Deterministic generator compilation seam: not directly affected; generator implementation changes remain in their own changes.
- Visual evidence and regression acceptance: affected as a governance target; issue analysis must distinguish visual safety, visual delta, capability effect, baseline sync, promotion, and claim boundaries.

## Decision Context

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

## Goals

- Define when non-trivial issue analysis is required.
- Define a reusable issue analysis block with problem type, affected gate, evidence, root cause, adversarial objections, decision, fixes, verification, and claim boundaries.
- Define multi-label problem categories such as requirement gap, acceptance gap, evidence gap, architecture drift, implementation defect, baseline drift, workflow gap, and external constraint.
- Define routing rules for OpenSpec, GSD, Agent Fabric, and architecture docs so issue analysis does not blur ownership.
- Update project-local templates and runtime instructions so future changes can consistently record issue analysis when needed.

## Non-Goals

- Do not modify `packages/**` business code.
- Do not make every small conversation or typo fix require a full issue-analysis artifact.
- Do not build a full incident-management system.
- Do not make Agent Fabric judge business correctness; it may only check structure or routing when explicitly implemented.
- Do not retroactively rewrite archived changes except as references or examples.

## Proposed Change

Add a project-local issue-analysis governance protocol that applies when a problem affects completion claims, quality gates, architecture direction, baseline acceptance, capability promotion, workflow routing, or evidence sufficiency.

The protocol should be lightweight and tiered:

- Trivial issues may be answered or fixed inline.
- Non-trivial execution issues must be recorded in GSD verification or summary artifacts.
- Requirement or acceptance changes must be recorded in OpenSpec.
- Long-term architecture decisions must be recorded in architecture docs.
- Repeatable mechanical checks may be added to Agent Fabric policies/templates only when the rule is stable and tool-checkable.

## Capabilities

### New Capabilities

- `agent-workflow-issue-analysis-governance`: Defines how agents classify, analyze, route, and verify non-trivial issues during OpenSpec/GSD/Fabric workflows.

### Modified Capabilities

- None.

## Minimum Slice Rationale

- Why this is the smallest safe change: the immediate gap is not a product feature; it is a missing workflow contract for issue classification, gate mapping, and claim boundaries. A project-local protocol can improve future work without changing business code.
- Why broader work is deferred: automatic enforcement in Agent Fabric, region-level visual attribution, and generator-specific scoring should be separate changes because they require tool behavior and/or domain-specific evidence models.
- What would make this change stop, split, or be re-scoped: pressure to modify `packages/**`, pressure to make all issues heavyweight, or need for Agent Fabric behavior that cannot be represented by project-local templates and policy docs.

## Affected Projects

- Project: workflow governance / repository root
- Reason: the change governs how agents analyze issues across OpenSpec, GSD, Agent Fabric, architecture docs, and project workflows.
- Boundary impact: expected edits are limited to OpenSpec specs, `agent-workflow/**`, `.planning/**` templates, root runtime instructions, and architecture/workflow docs. Changes to `packages/**` are out of scope.

## Success Criteria

- The change defines a clear trigger for when issue analysis is required.
- The change defines a standard issue analysis block that includes problem classification, affected gates, evidence, root cause, adversarial objections, decision, fixes, verification, allowed claims, and forbidden claims.
- The change defines routing rules across OpenSpec, GSD, Agent Fabric, and architecture docs.
- The change preserves lightweight handling for trivial issues.
- The change includes verification that project-local templates and generated runtime instructions remain consistent.

## Visual Diff Hard Gate

- Required: no
- Reason: this change does not modify `packages/project-generator/**`, generated page output, visual-fidelity logic, or mismatch-improvement behavior. If implementation later touches output-affecting generator code, that must be split into a separate change with Visual Diff Hard Gate evidence.
- Required evidence when `yes`: N/A.
- Blocking rule: N/A for this workflow-governance-only change.

## Drift Expectations

- Architecture docs expected to change: likely a new workflow or governance doc, or an addition to an existing architecture/workflow document.
- OpenSpec specs expected to change: add `agent-workflow-issue-analysis-governance` spec.
- Agent required reads expected to change: likely root runtime instructions and local templates should mention the protocol.
- Evidence or baseline expected to change: no experiment evidence or accepted baseline should change.

## Open Questions

- Should the implementation stay fully project-local, or should a later separate Agent Fabric change add reusable template enforcement for other projects?
