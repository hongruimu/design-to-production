# Design: prepare-font-metrics-baseline-sync-readiness

## Overview

This change evaluates Font Metrics baseline-sync readiness without modifying generator behavior or accepted baselines. It consumes archived evidence and current generated-source comparator semantics to decide whether a later `baseline-sync` change is safe to initialize.

## Five-Step Loop

Use `N/A + reason` for steps that do not apply. Do not leave a step blank.

### 1. Characterize

- Current behavior, evidence, or baseline: Font Metrics is implemented but not promoted; prior readiness classified it as `needs-baseline-sync`.
- Problem boundary: readiness decision only; no `packages/**`, accepted baseline, generated output, screenshot, provider artifact, or experiment evidence mutation.
- Known unknowns or `unclassified` items: exact generated-source drift status under current comparator semantics must be confirmed during execution.

### 2. Select

- Selected smallest safe slice: evaluate Font Metrics baseline-sync readiness and produce one next action.
- Alternatives rejected: directly updating baselines, promoting Font Metrics, or re-implementing Font Metrics behavior.
- Selection evidence: roadmap identifies Font Metrics baseline-sync readiness as the next unresolved action after promotion-readiness evaluation.

### 3. Contract

- API, CLI, schema, artifact, or documentation contract changes: add an OpenSpec requirement for non-mutating Font Metrics baseline-sync readiness evaluation.
- Compatibility and migration expectations: existing archived evidence remains historical; a future `baseline-sync` change must cite this decision if it mutates baselines.
- Unsupported, degraded, or legacy behavior: missing comparator evidence, unresolved semantic drift, or dependency instability must block readiness rather than be treated as neutral.

### 4. Compile

- Implementation seam or documentation landing point: GSD readiness report under `.planning/phases/prepare-font-metrics-baseline-sync-readiness/`.
- Fallback or rollback path: if evidence is insufficient, decision becomes `blocked-by-drift` or `needs-more-evidence` with follow-up commands.
- Module boundaries and ownership: no package modules modified; OpenSpec owns readiness contract; GSD owns execution evidence.

### 5. Prove

- Verification commands or skipped-check rationale: run OpenSpec, Agent Fabric, runtime drift, and diff checks; run comparator/readiness commands only if they operate on existing local artifacts without mutation.
- Evidence to capture: archived evidence paths, comparator output or missing-evidence rationale, dependency drift review, visual evidence review, readiness decision, allowed/forbidden claims.
- Visual diff hard gate: not-applicable; this change reviews existing visual evidence but must not affect generated output.
- Regression, holdout, or hard-guard expectations: no promotion; holdout remains a later gate if promotion is pursued.

## Generator Capability Work Mode

For generator capability work, explain how the selected work mode shapes the design. For unrelated work, record `not-applicable + reason`.

- Mode: promotion-readiness
- Why this mode: the change evaluates whether Font Metrics can proceed to a later baseline-sync change.
- Why other modes are excluded: no implementation, no baseline mutation, and no discovery probe is allowed.
- Mode-specific design constraints: only planning/evidence artifacts may be written; generated output and accepted baseline artifacts remain unchanged.
- Evidence gates this design must satisfy: implementation evidence, visual safety/delta/effect review, generated-source drift classification, dependency determinism review, baseline-sync readiness decision, architecture drift check.
- Claims this design intentionally does not make: promotion, stable mismatch reduction, accepted baseline replacement, output behavior change, global generator improvement.
- Stop/split conditions: any need to edit `packages/**`, mutate baselines, refresh provider artifacts, or claim visual improvement requires a separate change.

## Issue Analysis Governance

Use for non-trivial issues affecting claims, gates, architecture, baselines, promotion, workflow routing, or evidence sufficiency. For trivial issues, record `N/A + reason`.

- Trigger conditions: missing evidence, unclassified source drift, dependency drift, baseline mutation pressure, or promotion claim pressure.
- Problem types: evidence gap, generated-source drift, dependency drift, baseline-readiness ambiguity, claim-boundary risk.
- Affected gates: baseline sync, promotion readiness, generated-source drift, Visual Diff Hard Gate non-applicability, archive readiness.
- Ownership routing: OpenSpec for readiness contract changes, GSD for evidence records, architecture docs for roadmap outcomes, Agent Fabric for deterministic drift checks only.
- Allowed claims: readiness decision and next safe action.
- Forbidden claims: baseline replacement, promotion, stable mismatch reduction, output behavior change, global improvement.

## Contracts

- API or CLI contract: no new runtime API; execution may use existing comparator/report commands if non-mutating.
- Data contract: readiness report must record evidence paths, drift classifications, decision, and claim boundaries.
- Runtime instruction contract: no runtime instruction changes expected unless execution finds workflow drift.

## Architecture Drift Control

- Relevant architecture docs reviewed: `docs/architecture/project-generator-system-roadmap.md`, `docs/architecture/project-generator.md`, `docs/architecture/agent-workflow-generator-capability-work-mode-governance.md`.
- Architecture docs requiring updates: roadmap and readiness notes after decision.
- OpenSpec specs requiring updates: `residual-mismatch-baseline-readiness`.
- Agent registry or required reads requiring updates: not expected.
- Evidence, baseline, or artifact policy requiring updates: only GSD report; no accepted evidence mutation.
- Effect drift status: no output effect allowed; if output changes, stop/split.
- Accepted drift, if any, with reason and follow-up: none at initialization.

## Alternatives Considered

- Option: run a `baseline-sync` change immediately.
- Trade-off: rejected because readiness has not been proven under current comparator semantics.

- Option: fold this into promotion readiness for all capabilities again.
- Trade-off: rejected because the all-capability readiness pass already identified Font Metrics' specific next blocker.

## Risks

- Risk: readiness evaluation accidentally becomes baseline mutation.
- Mitigation: forbid accepted baseline changes and require a separate future `baseline-sync` change.

- Risk: old visual evidence is over-claimed as improvement.
- Mitigation: allow only readiness and next-action claims; keep promotion and stable mismatch reduction forbidden.

## Rollout

- Migration: future baseline-sync changes may cite this decision if it returns `ready-for-baseline-sync`.
- Compatibility: archived evidence remains unchanged.
- Fallback: if evidence is incomplete or drift is unresolved, emit `blocked-by-drift` or `needs-more-evidence`.
