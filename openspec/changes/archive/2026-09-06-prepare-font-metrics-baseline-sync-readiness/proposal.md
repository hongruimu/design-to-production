# Proposal: prepare-font-metrics-baseline-sync-readiness

## Problem

`Font Metrics and Fallback` is implemented as a bounded `project-generator` seam, but previous readiness evaluation classified it as `needs-baseline-sync`. That means implementation evidence exists, but accepted generated-source baseline replacement and promotion remain blocked until the project can determine whether current generated-source drift is explainable, reproducible, and safe to route into a separate baseline-sync change.

Without this readiness change, the roadmap cannot safely decide whether Font Metrics should move toward `baseline-sync`, remain blocked by generated-source drift, or require more evidence before any promotion decision.

## Change Classification

- Risk level: medium
- Change type: verification
- Minimum loop applicability: Characterize inventories archived Font Metrics evidence and current comparator semantics; Select limits the work to a non-mutating readiness decision; Contract defines the decision outcomes and required evidence; Compile produces planning/evidence reports only; Prove validates OpenSpec, Agent Fabric handoff, generated-source/baseline-readiness evidence, and confirms no business code or accepted baseline mutation.

## Affected Foundations

- Layered problem space plus `unclassified`: any unresolved generated-source drift or visual mismatch cause must remain classified or explicitly `unclassified` with blocking impact.
- Authoritative Design IR contract: not directly changed; if readiness evidence shows missing Design IR typography facts, the outcome must route to a follow-up instead of mutating baselines.
- Deterministic generator compilation seam: Font Metrics seam is evaluated from archived implementation evidence and current comparator semantics, not changed.
- Visual evidence and regression acceptance: existing visual evidence is consumed to ensure baseline-sync readiness is not confused with visual improvement, promotion, or accepted baseline replacement.

## Decision Context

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

## Generator Capability Work Mode

Required when this change modifies `packages/project-generator/**`, claims generator capability work, evaluates generator capability readiness, updates accepted generator baselines, or runs generator capability discovery probes. For unrelated changes, set `Mode` to `not-applicable` with a reason.

- Mode: promotion-readiness
- Why this mode: the change evaluates whether the implemented Font Metrics seam has enough baseline-sync evidence to authorize a future `baseline-sync` change.
- Why other modes are excluded: it does not implement generator behavior, does not update accepted baselines, and does not run discovery probes.
- Allowed actions: read archived OpenSpec/GSD/evidence artifacts; run or inspect generated-source comparator evidence if it does not mutate business code or baselines; produce a readiness matrix and next safe action.
- Forbidden actions: edit `packages/**`; update accepted screenshots, accepted generated source, baseline manifests, provider artifacts, generated output, or experiment evidence; promote Font Metrics.
- Required evidence gates: archived implementation evidence, current comparator or generated-source drift evidence, dependency-determinism evidence, existing visual safety/delta/effect evidence review, baseline-sync readiness decision, architecture drift check.
- Allowed claims: readiness was evaluated; the next safe action is identified.
- Forbidden claims: promotion, accepted baseline replacement, stable mismatch reduction, global generator improvement, or output behavior change.
- Output-affecting: no
- Visual Diff Hard Gate: not-applicable; existing visual evidence may be reviewed, but this change must not generate changed output.
- Stop/split conditions: if evidence requires modifying `packages/**`, changing accepted baselines, refreshing provider artifacts with credentials, or making a promotion claim, stop and create a separate mode-specific change.

## Goals

- Evaluate whether Font Metrics is ready for a future baseline-sync change.
- Reconcile archived Font Metrics evidence with current generated-source comparator and dependency-drift semantics.
- Produce a clear decision: `ready-for-baseline-sync`, `blocked-by-drift`, or `needs-more-evidence`.
- Keep baseline-sync readiness separate from promotion, stable mismatch reduction, and accepted baseline replacement.
- Update roadmap/spec/docs only as needed to reflect the decision and next safe action.

## Non-Goals

- Do not edit `packages/**`.
- Do not update accepted baselines, screenshots, generated source, baseline manifests, provider artifacts, or experiment evidence.
- Do not implement or change Font Metrics behavior.
- Do not promote Font Metrics.
- Do not claim stable mismatch reduction or global generator improvement.
- Do not run token/provider-dependent workflows unless the user explicitly provides a command result.

## Proposed Change

Create a planning/evidence change that evaluates Font Metrics baseline-sync readiness using archived Font Metrics implementation evidence, promotion-readiness findings, and current generated-source drift classification rules.

The execution should produce a GSD readiness report with:

- Evidence inventory and missing-evidence impact.
- Current generated-source drift classification for Font Metrics affected artifacts.
- Dependency-determinism review.
- Existing visual safety/delta/effect evidence review.
- Baseline-sync readiness decision and rationale.
- Allowed and forbidden claims.
- Next safe action.

## Capabilities

### New Capabilities

- None.

### Modified Capabilities

- `residual-mismatch-baseline-readiness`: add a Font Metrics-specific non-mutating baseline-sync readiness evaluation contract.

## Minimum Slice Rationale

- Why this is the smallest safe change: it answers only whether Font Metrics can proceed to a later baseline-sync change.
- Why broader work is deferred: baseline mutation, promotion, holdout, and additional generator implementation each require separate work modes and evidence gates.
- What would make this change stop, split, or be re-scoped: need for `packages/**` edits, accepted baseline mutation, new provider-token artifacts, or promotion claims.

## Affected Projects

- Project: workflow planning / evidence governance
- Reason: readiness decision is recorded in OpenSpec/GSD planning artifacts.
- Boundary impact: no package implementation boundary selected.

- Project: project-generator architecture documentation
- Reason: roadmap may need to reflect Font Metrics baseline-sync readiness outcome.
- Boundary impact: docs/specs only; no generator code change.

## Success Criteria

- Font Metrics baseline-sync readiness is decided as `ready-for-baseline-sync`, `blocked-by-drift`, or `needs-more-evidence`.
- The decision cites archived evidence and current comparator/dependency-drift semantics.
- Missing or unresolved evidence is explicit and cannot be treated as neutral success.
- No accepted baselines, generated outputs, provider artifacts, screenshots, experiment evidence, or `packages/**` files are modified.
- `openspec validate --all --strict`, `agent-fabric doctor --target .`, and `agent-fabric generate --target . --runtime all --check` pass after execution.

## Issue Analysis Governance

- Required: yes
- Reason: this change affects baseline-sync readiness, evidence sufficiency, promotion boundary, workflow routing, and allowed/forbidden claims.
- Problem Type: evidence gap, baseline-readiness gap, generated-source drift classification, claim-boundary governance
- Affected Gate: baseline sync, promotion readiness, generated-source drift, Visual Diff Hard Gate non-applicability, archive readiness
- Allowed Claims: Font Metrics baseline-sync readiness was evaluated and a next safe action was identified.
- Forbidden Claims: baseline replacement, Font Metrics promotion, stable mismatch reduction, output behavior change, or global generator improvement.

## Visual Diff Hard Gate

- Required: no
- Reason: this change must not modify generated page output or `packages/project-generator/**` and must not claim visual-fidelity or mismatch improvement. Existing visual evidence may be reviewed as input only.
- Required evidence when `yes`: not applicable.
- Blocking rule: if execution changes generated output or makes a mismatch-improvement claim, this `no` becomes invalid and the work must stop or split into an output-affecting change with full Visual Diff Hard Gate evidence.

## Drift Expectations

- Architecture docs expected to change: yes, likely `docs/architecture/project-generator-system-roadmap.md` and/or related readiness notes after decision.
- OpenSpec specs expected to change: yes, `residual-mismatch-baseline-readiness` delta for Font Metrics readiness.
- Agent required reads expected to change: no.
- Evidence or baseline expected to change: GSD readiness report only; accepted baselines and experiment evidence must not change.

## Open Questions

- Which exact archived Font Metrics artifact paths should be treated as the authoritative evidence set during execution?
- Can current comparator evidence be generated from already materialized artifacts without provider credentials or baseline mutation?
