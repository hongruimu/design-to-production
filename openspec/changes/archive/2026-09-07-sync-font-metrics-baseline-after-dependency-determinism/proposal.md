# Proposal: sync-font-metrics-baseline-after-dependency-determinism

## Why

Font Metrics is the next concrete capability lifecycle action after promotion-readiness. The prior decision recorded Font Metrics as `baseline-sync-required`, while Responsive Constraints needs holdout evidence and Layout Stack is deferred. Dependency determinism has now removed the previous broad semver blocker, so the next safe step is a bounded `baseline-sync` change that decides whether Font Metrics accepted generated-source and visual baseline artifacts can be updated.

## What Changes

- Create a `baseline-sync` change for Font Metrics and Fallback after dependency determinism.
- Require an explicit accept/reject/split baseline-sync decision before any accepted generated-source, visual baseline, manifest, or evidence artifact is updated.
- Require fresh or explicitly reused visual evidence, generated-source drift classification, dependency determinism evidence, protected-scope review, and claim boundaries.
- Keep promotion, stable mismatch reduction, and global generator improvement out of scope.

## Problem

Font Metrics has bounded implementation evidence and the strongest current capability signal, but accepted generated-source and baseline artifacts remain unsynchronized. Without a baseline-sync decision, Font Metrics cannot move toward later promotion readiness; with an unsafe baseline update, the project would collapse baseline replacement into promotion or hide semantic generated-source drift.

## Change Classification

- Risk level: medium
- Change type: baseline-sync + verification + evidence governance
- Minimum loop applicability: Characterize current Font Metrics candidate evidence and accepted baseline state; Select accept/reject/split for each baseline scope; Contract records exact baseline-sync decision and allowed writes; Compile is not business-code compilation and may update accepted evidence only if the baseline-sync decision permits it; Prove runs OpenSpec, Agent Fabric, protected-scope, generated-source, and visual evidence gates.

## Affected Foundations

- Layered problem space plus `unclassified`: high-impact unclassified generated-source or visual drift blocks baseline acceptance.
- Authoritative Design IR contract: baseline-sync cannot invent new Design IR facts or reinterpret typography evidence.
- Deterministic generator compilation seam: the accepted candidate must be produced by the deterministic Font Metrics and generated dependency seams, not manual generated code edits.
- Visual evidence and regression acceptance: visual evidence supports baseline-sync safety only; it does not prove stable mismatch reduction or promotion.

## Decision Context

- Applies to generator capability governance: yes
- Source decision change: `decide-generator-capability-promotion-after-dependency-determinism`
- Decision status: selected
- Candidate capability: Font Metrics and Fallback
- Problem-space category: Typography / Font Metrics and Fallback
- Open `unclassified` findings: must be collected during execution from generated-source and visual evidence; high-impact unclassified drift blocks acceptance
- Evidence consumed: Font Metrics implementation evidence, previous baseline-sync readiness attempts, generated runtime dependency determinism evidence, generated-source drift reports, and current accepted baseline manifests
- Allowed implementation claim: baseline-sync decision recorded; accepted baseline artifacts updated only if explicitly accepted
- Forbidden implementation claim: capability promotion, stable mismatch reduction, global generator improvement, or accepted baseline replacement without the baseline-sync decision and evidence gates
- Promotion evidence required: later separate promotion-readiness/holdout decision after baseline-sync; not this change

## Generator Capability Work Mode

- Mode: baseline-sync
- Why this mode: Font Metrics is blocked by accepted generated-source/baseline alignment, not by another implementation slice or generic readiness evaluation.
- Why other modes are excluded: `implementation-iteration` is excluded because no `packages/**` code should change; `promotion-readiness` already selected this baseline-sync route; `discovery-probe` is excluded because the immediate blocker is accepted baseline state, not candidate discovery.
- Allowed actions: inspect accepted and candidate evidence, run or request reuse-source workflows if needed, classify generated-source drift, decide accept/reject/split, update accepted baseline artifacts only when the decision permits it, and record claim boundaries.
- Forbidden actions: modify `packages/**`, implement new generator behavior, refresh provider source artifacts without explicit provider-refresh scope, promote Font Metrics, claim stable mismatch reduction, or update baselines with unclassified/blocking drift.
- Required evidence gates: dependency determinism, generated-source drift classification, visual evidence, baseline manifest scope, accepted artifact write scope, protected-scope review, architecture drift check, allowed/forbidden claims.
- Allowed claims: Font Metrics baseline-sync accepted/rejected/split for an explicit artifact scope.
- Forbidden claims: capability promotion, stable mismatch reduction, global generator improvement, broad generator correctness, or holdout generalization.
- Output-affecting: no generated output code changes are intended; accepted evidence/baseline artifacts may change only if accepted by the baseline-sync decision.
- Visual Diff Hard Gate: required as evidence for accepted visual baseline changes; existing visual evidence may be reused only if identity, run id, timestamp, threshold, viewport, screenshot, and diff paths are recorded.
- Stop/split conditions: stop if baseline-sync requires package code changes, provider refresh/token-only commands, new holdout evidence, unresolved semantic generated-source drift, or accepted artifact writes beyond Font Metrics baseline scope.

## Goals

- Decide whether Font Metrics accepted generated-source and visual baselines can be synced after dependency determinism.
- Preserve the separation between baseline-sync and promotion.
- Produce a traceable baseline-sync decision with exact accepted artifact scope and forbidden claims.

## Non-Goals

- Do not modify `packages/**` business code.
- Do not implement another generator capability.
- Do not promote Font Metrics.
- Do not claim stable mismatch reduction or global generator improvement.
- Do not update provider source artifacts unless a separate provider-refresh scope is explicitly created.

## Proposed Change

Create a Font Metrics baseline-sync execution plan and contract. During execution, the change must classify candidate generated-source drift, verify dependency determinism, review visual evidence, and choose one decision: `accept`, `reject`, or `split-investigation`. Only `accept` may update accepted generated-source or visual baseline artifacts, and only for the explicitly listed artifact scope.

## Capabilities

### New Capabilities

- None.

### Modified Capabilities

- `project-generator-font-metrics-fallback`: Add a baseline-sync requirement for Font Metrics after dependency determinism.

## Minimum Slice Rationale

- Why this is the smallest safe change: it handles only Font Metrics baseline-sync, the exact next action selected by the promotion decision.
- Why broader work is deferred: promotion, holdout evidence, Responsive Constraints, Layout Stack, and Experiment 03 require separate lifecycle modes and evidence gates.
- What would make this change stop, split, or be re-scoped: unresolved semantic generated-source drift, missing visual evidence, provider-token commands, package code changes, or a need to update artifacts outside the Font Metrics accepted baseline scope.

## Affected Projects

- Project: baseline/evidence workflow and OpenSpec/GSD planning; no `packages/**` project boundary selected for implementation.
- Reason: this is an evidence and accepted-baseline synchronization change.
- Boundary impact: may update accepted baseline/evidence artifacts only if the baseline-sync decision explicitly accepts them; otherwise no accepted artifacts change.

## Success Criteria

- Proposal, delta spec, design, and tasks are complete and validate strictly.
- GSD handoff is started for the matching phase.
- The execution plan requires accept/reject/split baseline-sync decision and protected-scope review.
- No business code is changed during initialization.
- Agent Fabric doctor and runtime generation checks pass.

## Issue Analysis Governance

- Required: yes
- Reason: the change affects accepted baselines, generated-source drift, visual evidence sufficiency, promotion boundaries, and archive readiness.
- Problem Type: Baseline Drift, Evidence Gap, Workflow Routing Gate.
- Affected Gate: Baseline Sync Gate, Visual Diff Hard Gate, Generated Source Drift Gate, Promotion Gate, Archive Gate.
- Allowed Claims: baseline-sync intent initialized; later execution may claim accepted/rejected/split baseline-sync for explicit scope.
- Forbidden Claims: promotion, stable mismatch reduction, accepted baseline replacement during initialization, or global generator improvement.

## Visual Diff Hard Gate

- Required: yes
- Reason: baseline-sync may update accepted visual artifacts or rely on visual evidence to accept generated-source drift; visual evidence cannot be replaced by unit tests or generated-source checks.
- Required evidence when `yes`: generated project artifacts, browser render evidence, target and generated screenshots, visual diff or mismatch report, threshold, viewport, command, timestamp, artifact paths, and accepted artifact write scope.
- Blocking rule: skipped, pending, blocked, unavailable, deferred, or follow-up visual diff evidence blocks handoff completion, ready-to-archive, accepted baseline replacement, promotion, and mismatch-improvement claims.

## Drift Expectations

- Architecture docs expected to change: none during initialization; execution may update roadmap status only.
- OpenSpec specs expected to change: `project-generator-font-metrics-fallback` delta adds baseline-sync behavior.
- Agent required reads expected to change: none.
- Evidence or baseline expected to change: possible during execution only if baseline-sync decision is `accept`; initialization does not update accepted evidence.

## Open Questions

- None.
