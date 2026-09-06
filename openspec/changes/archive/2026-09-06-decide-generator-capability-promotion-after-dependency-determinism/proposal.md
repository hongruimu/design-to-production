# Proposal: decide-generator-capability-promotion-after-dependency-determinism

## Why

The roadmap has reached the point where more generator implementation without a promote/defer/kill decision would keep adding seams without converting evidence into stable product direction. Dependency determinism has now removed the immediate manifest-range blocker, so the next safe action is to make an explicit decision for each implemented generator capability rather than creating another generic evaluation loop.

## What Changes

- Create a bounded `promotion-readiness` change that must decide Font Metrics, Responsive Constraints, and Layout Stack as `promote`, `defer`, `kill`, `baseline-sync-required`, or `holdout-required`.
- Require the decision to cite archived implementation evidence, visual safety, generated-source drift, dependency determinism, baseline-sync state, holdout or cross-experiment coverage, architecture drift, and forbidden claims.
- Do not change `packages/**`, generated output, accepted baselines, screenshots, provider artifacts, or experiment evidence.

## Problem

The project has implemented several `project-generator` capabilities, but each implementation intentionally stopped short of promotion, baseline replacement, and stable mismatch-reduction claims. Without a direct promote/defer/kill decision, the roadmap can keep cycling through readiness checks and follow-ups without closing the capability lifecycle.

## Change Classification

- Risk level: medium
- Change type: contract + verification + workflow decision
- Minimum loop applicability: Characterize consumes archived capability evidence and remaining blockers; Select assigns one decision per capability; Contract defines the decision record and claim boundaries; Compile is not applicable to business code and instead creates the decision artifact; Prove validates that each decision is evidence-backed and no baseline/promotion claim is made without the required gates.

## Affected Foundations

- Layered problem space plus `unclassified`: high-impact `unclassified` findings must block promotion or be explicitly scoped out with owner and rationale.
- Authoritative Design IR contract: promotion may only be allowed when required Design IR facts are explicit enough for the capability and no hidden intent is needed.
- Deterministic generator compilation seam: promotion may only be allowed when the capability compiles through a bounded deterministic seam with legacy fallback and no experiment-specific branching.
- Visual evidence and regression acceptance: visual safety, delta, holdout/cross-experiment evidence, and generated-source/baseline-sync state must remain separate gates.

## Decision Context

- Applies to generator capability governance: yes
- Source decision change: roadmap item `Promote or kill each capability using regression, holdout, and architecture drift evidence`
- Decision status: selected
- Candidate capability: Font Metrics, Responsive Constraints, and Layout Stack / Repeated Section Composition
- Problem-space category: Typography / Responsive Reflow / Repeated Component Composition
- Open `unclassified` findings: must be collected from archived phase evidence during execution; any high-impact item blocks promotion unless resolved or scoped out
- Evidence consumed: archived implementation and readiness changes for Font Metrics, Responsive Constraints, Layout Stack, dependency determinism, generated-source drift normalization, and region residual attribution
- Allowed implementation claim: no business implementation claim; only a bounded lifecycle decision for each capability
- Forbidden implementation claim: stable mismatch reduction, accepted baseline replacement, global generator improvement, or promotion without all promotion gates
- Promotion evidence required: visual safety, delta or non-regression evidence, capability-effect attribution, generated-source drift classification, dependency determinism, baseline-sync readiness or explicit block, holdout/cross-experiment rationale, and architecture drift check

## Generator Capability Work Mode

- Mode: promotion-readiness
- Why this mode: the change decides whether implemented generator capabilities can move toward stable behavior, be deferred, be killed, require baseline sync, or require holdout evidence.
- Why other modes are excluded: `implementation-iteration` is excluded because no `packages/**` business code should change; `baseline-sync` is excluded because accepted baselines must not be updated; `discovery-probe` is excluded because the target capabilities are already implemented and need lifecycle decisions, not new probes.
- Allowed actions: read archived evidence, classify gates, produce a promotion decision matrix, update planning/spec documents, and recommend the next concrete change.
- Forbidden actions: modify `packages/**`, regenerate accepted baselines, update accepted screenshots, refresh provider artifacts, declare stable mismatch reduction without delta evidence, or promote a capability with unresolved high-impact gate blockers.
- Required evidence gates: archived evidence traceability, generated-source drift classification, dependency determinism status, Visual Diff Hard Gate evidence review, baseline-sync status, holdout/cross-experiment rationale, architecture drift check, allowed/forbidden claims.
- Allowed claims: capability lifecycle decision recorded; next concrete action selected.
- Forbidden claims: accepted baseline replacement, stable mismatch reduction, global generator improvement, or production-stable capability promotion unless all promotion criteria pass.
- Output-affecting: no
- Visual Diff Hard Gate: not-applicable for this change because it must not alter generated page output; existing visual evidence is reviewed but not regenerated as new output evidence.
- Stop/split conditions: if a capability decision requires new generated output, new holdout runs, baseline mutation, or package code changes, stop and create the appropriate implementation, discovery-probe, or baseline-sync change.

## Goals

- Produce one explicit lifecycle decision for Font Metrics, Responsive Constraints, and Layout Stack.
- Convert archived evidence into a concrete next action rather than another generic evaluation loop.
- Preserve strict boundaries between implementation completion, visual safety, baseline-sync readiness, promotion, and stable mismatch reduction.

## Non-Goals

- Do not implement or modify generator business code.
- Do not update accepted baselines, screenshots, provider artifacts, or experiment evidence.
- Do not run a new discovery probe batch unless the decision explicitly routes a future separate change there.
- Do not claim mismatch improvement or promotion from existing threshold-pass evidence alone.

## Proposed Change

Create a promotion decision contract and execution plan that requires a per-capability decision matrix. The decision matrix must use only existing archived evidence unless it stops and routes to a separate change for missing evidence. Each capability must exit with exactly one decision: `promote`, `defer`, `kill`, `baseline-sync-required`, or `holdout-required`, plus the next concrete change if the decision is not terminal.

## Capabilities

### New Capabilities

- `generator-capability-promotion-decision`: Defines how implemented generator capabilities are promoted, deferred, killed, or routed to baseline-sync/holdout follow-up after dependency determinism.

### Modified Capabilities

- None.

## Minimum Slice Rationale

- Why this is the smallest safe change: it decides only the lifecycle state of existing implemented capabilities and does not add new generator behavior.
- Why broader work is deferred: baseline replacement, holdout runs, and additional implementation are separate work modes with different gates and risks.
- What would make this change stop, split, or be re-scoped: any need to edit `packages/**`, produce new output-affecting artifacts, replace accepted baselines, or resolve a high-impact `unclassified` issue with new implementation.

## Affected Projects

- Project: workflow / OpenSpec / GSD planning; no package implementation boundary selected.
- Reason: this is a lifecycle decision and requirements initialization change.
- Boundary impact: `packages/**` is protected from this change; later follow-ups may select package boundaries explicitly.

## Success Criteria

- The change contains proposal, design, delta spec, and tasks for a non-generic promotion decision.
- The delta spec defines the required decision matrix, evidence gates, allowed decisions, stop/split behavior, and claim boundaries.
- `openspec validate decide-generator-capability-promotion-after-dependency-determinism --strict` passes.
- GSD handoff is started and the phase is ready for planning.
- Agent Fabric doctor and runtime generation checks pass.

## Issue Analysis Governance

- Required: yes
- Reason: this change affects promotion, baseline-sync, visual evidence sufficiency, generated-source gates, and claim boundaries.
- Problem Type: Evidence Gap, Baseline Drift, Workflow Routing Gate, Architecture Drift risk if promotion is claimed too early.
- Affected Gate: Promotion Gate, Baseline Sync Gate, Delta Gate, Capability Effect Gate, Visual Diff Hard Gate review, Architecture Drift Gate.
- Allowed Claims: a lifecycle decision is initialized and later may be recorded if evidence supports it.
- Forbidden Claims: promotion, stable mismatch reduction, accepted baseline replacement, or global generator improvement during initialization.

## Visual Diff Hard Gate

- Required: no
- Reason: this change is planning-only and must not alter generated page output. Existing visual diff evidence may be reviewed during execution, but new output-affecting evidence belongs in a separate change if needed.
- Required evidence when `yes`: N/A.
- Blocking rule: if execution changes generated output or makes visual-fidelity/mismatch-improvement claims, Visual Diff Hard Gate becomes required and the change must stop or split.

## Drift Expectations

- Architecture docs expected to change: none during initialization; execution may update roadmap summary only.
- OpenSpec specs expected to change: new `generator-capability-promotion-decision` spec.
- Agent required reads expected to change: none.
- Evidence or baseline expected to change: no accepted evidence or baseline changes; GSD phase may record decision evidence.

## Open Questions

- None.
