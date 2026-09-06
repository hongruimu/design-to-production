# Design: resolve-font-metrics-runtime-dependency-baseline-drift

## Overview

This change resolves the dependency/runtime blocker identified by Font Metrics baseline-sync readiness. It does not change dependencies, generated output, or accepted baselines. It produces a decision artifact that future `baseline-sync` or `implementation-iteration` work can cite.

## Five-Step Loop

Use `N/A + reason` for steps that do not apply. Do not leave a step blank.

### 1. Characterize

- Current behavior, evidence, or baseline: conservative comparator classified Experiment 01 `package.json` and `package-lock.json` drift as blocking `semantic-output-drift` because `@next/font` changed to `@fontsource/inter`.
- Problem boundary: dependency/runtime authorization decision only.
- Known unknowns or `unclassified` items: whether `@fontsource/inter` is required by the accepted Font Metrics seam or should be normalized/avoided.

### 2. Select

- Selected smallest safe slice: decide dependency drift authorization status and next safe mode.
- Alternatives rejected: mutating baselines now, changing generator dependency emission now, or promoting Font Metrics now.
- Selection evidence: previous readiness report selected this as the next safe follow-up.

### 3. Contract

- API, CLI, schema, artifact, or documentation contract changes: add residual-readiness requirement for runtime dependency drift authorization outcomes.
- Compatibility and migration expectations: existing baselines and generated outputs remain unchanged.
- Unsupported, degraded, or legacy behavior: unresolved dependency semantics remain blocking.

### 4. Compile

- Implementation seam or documentation landing point: GSD decision report under `.planning/phases/resolve-font-metrics-runtime-dependency-baseline-drift/`.
- Fallback or rollback path: output `dependency-normalization-required`, `implementation-adjustment-required`, or `needs-more-evidence` instead of authorizing baseline-sync.
- Module boundaries and ownership: no package modules modified; owner-stage attribution recorded as `agent-environment`, `project-generator`, or split.

### 5. Prove

- Verification commands or skipped-check rationale: OpenSpec validation, Agent Fabric doctor, generated runtime drift check, diff check, and protected-scope check.
- Evidence to capture: package manifest diff, lockfile drift summary, dependency owner attribution, authorization decision, next safe action.
- Visual diff hard gate: not-applicable; no output-affecting changes.
- Regression, holdout, or hard-guard expectations: no promotion or visual claim.

## Generator Capability Work Mode

For generator capability work, explain how the selected work mode shapes the design. For unrelated work, record `not-applicable + reason`.

- Mode: promotion-readiness
- Why this mode: the change makes a readiness/authorization decision from existing evidence.
- Why other modes are excluded: it does not implement code, update baselines, or run probes.
- Mode-specific design constraints: decision-only, non-mutating, no protected artifact changes.
- Evidence gates this design must satisfy: dependency diff evidence, owner attribution, decision outcome, next safe mode, scope verification.
- Claims this design intentionally does not make: baseline replacement, promotion, stable mismatch reduction, output behavior change.
- Stop/split conditions: any required code or baseline mutation must become a separate mode-specific change.

## Issue Analysis Governance

Use for non-trivial issues affecting claims, gates, architecture, baselines, promotion, workflow routing, or evidence sufficiency. For trivial issues, record `N/A + reason`.

- Trigger conditions: dependency drift authorization, owner-stage ambiguity, or pressure to mutate baselines.
- Problem types: dependency/runtime drift, generated-source drift, baseline-readiness blocker, claim-boundary risk.
- Affected gates: generated-source drift, baseline sync, promotion readiness, archive readiness.
- Ownership routing: OpenSpec for contract, GSD for decision evidence, architecture docs for roadmap outcome, Agent Fabric for drift checks only.
- Allowed claims: authorization decision and next safe action.
- Forbidden claims: baseline replacement, promotion, stable mismatch reduction, output behavior change.

## Contracts

- API or CLI contract: no new runtime API.
- Data contract: decision report must include dependency diff evidence, owner attribution, decision, next safe action, allowed claims, and forbidden claims.
- Runtime instruction contract: no generated runtime instruction changes expected.

## Architecture Drift Control

- Relevant architecture docs reviewed: `docs/architecture/project-generator-system-roadmap.md`, `docs/architecture/agent-workflow-generator-capability-work-mode-governance.md`.
- Architecture docs requiring updates: roadmap after decision.
- OpenSpec specs requiring updates: `residual-mismatch-baseline-readiness`.
- Agent registry or required reads requiring updates: not expected.
- Evidence, baseline, or artifact policy requiring updates: GSD decision report only.
- Effect drift status: no output effect allowed.
- Accepted drift, if any, with reason and follow-up: none at initialization.

## Alternatives Considered

- Option: authorize baseline-sync directly in the same change.
- Trade-off: rejected because baseline mutation requires `baseline-sync` mode and explicit scope.

- Option: change generator code to avoid `@fontsource/inter` now.
- Trade-off: rejected because that would be `implementation-iteration`, not readiness.

## Risks

- Risk: the decision hides runtime risk behind a planning label.
- Mitigation: require concrete package diff evidence and owner attribution; keep unresolved semantics blocking.

- Risk: authorization is mistaken for baseline replacement.
- Mitigation: forbid baseline mutation and require a later `baseline-sync` change.

## Rollout

- Migration: future baseline-sync or implementation-adjustment changes may cite this decision.
- Compatibility: current artifacts remain unchanged.
- Fallback: if authorization cannot be proven, route to normalization, implementation adjustment, or more evidence.
