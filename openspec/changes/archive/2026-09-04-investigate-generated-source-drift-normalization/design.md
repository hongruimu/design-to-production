# Design: investigate-generated-source-drift-normalization

## Overview

This change defines the generated-source drift normalization investigation required after the residual-readiness assessment returned `split-investigation`. The work is deliberately planning/evidence-only: it compares and classifies drift classes, defines decision outcomes, and establishes what a later implementation or baseline update must prove.

The design prevents baseline updates from hiding unrelated generator changes and prevents the next capability from being selected while source drift remains mixed.

## Five-Step Loop

### 1. Characterize

- Current behavior, evidence, or baseline: Experiment 01/02 Font Metrics candidates passed visual gates but failed baseline comparison at `generated-source`; Experiment 01 includes mixed semantic/CSS drift and Experiment 02 appears mostly metadata/package-lock drift.
- Problem boundary: generated-source comparison policy and decision records only; no baseline mutation or business-code change.
- Known unknowns or `unclassified` items: whether drift is deterministic metadata, dependency churn, expected capability output, semantic unrelated output, or owned by another workflow stage.

### 2. Select

- Selected smallest safe slice: define and apply a drift taxonomy plus baseline-sync decision policy.
- Alternatives rejected: direct baseline replacement, direct output capability implementation, or implementing normalization tooling before the acceptance contract exists.
- Selection evidence: `assess-residual-mismatch-baseline-readiness` reported `split-investigation` and roadmap now lists generated-source drift normalization as the next safe requirement.

### 3. Contract

- API, CLI, schema, artifact, or documentation contract changes: add `generated-source-drift-normalization` OpenSpec behavior and update residual-readiness routing for generated-source split investigations.
- Compatibility and migration expectations: existing baseline manifests remain valid; no hash algorithm or artifact layout is changed in this requirement initialization.
- Unsupported, degraded, or legacy behavior: if drift cannot be classified, output remains blocked as `unclassified` or `split-investigation`.

### 4. Compile

- Implementation seam or documentation landing point: OpenSpec change artifacts, GSD phase artifacts, and optional architecture roadmap update after execution.
- Fallback or rollback path: revert planning artifacts; no runtime or baseline state is affected.
- Module boundaries and ownership: no `packages/**` edits during initialization; any later TypeScript change under `packages/**` must be split into focused modules instead of expanding `index.ts`.

### 5. Prove

- Verification commands or skipped-check rationale: validate OpenSpec, run Agent Fabric doctor and runtime check, run `git diff --check`, and verify `git status --short -- packages examples` has no output.
- Evidence to capture: generated-source drift inventory, taxonomy decision table, baseline-sync outcome, allowed/forbidden claims, and next safe action.
- Visual diff hard gate: not-applicable for this planning/evidence requirement; any later output-affecting implementation remains blocked without fresh visual diff evidence.
- Regression, holdout, or hard-guard expectations: no runtime regression required for initialization; future implementation must include source comparator and visual evidence gates as appropriate.

## Issue Analysis Governance

- Trigger conditions: any ambiguity that affects baseline sync, visual delta attribution, capability promotion, archive readiness, or future implementation selection.
- Problem types: Baseline Sync Gate, Evidence Sufficiency, Capability Effect Attribution, Owner Boundary Ambiguity, Architecture Drift.
- Affected gates: baseline sync, delta, capability effect, promotion, archive, and future visual evidence gate.
- Ownership routing: metadata normalization may belong to delivery-runner or verification-loop; semantic generator output drift belongs to project-generator governance; dependency drift may belong to agent-environment or generated-runtime policy.
- Allowed claims: drift classes and decision policy are defined.
- Forbidden claims: baseline replacement, output improvement, capability implementation, and promotion.

## Contracts

- API or CLI contract: none for initialization; later implementation may add comparator commands only after this contract is accepted.
- Data contract: drift records include compared roots, file path, change kind, drift class, semantic risk, owner stage, evidence, decision, and blocking status.
- Runtime instruction contract: future Advance executions must not treat generated-source update eligibility as equivalent to baseline acceptance.

## Architecture Drift Control

- Relevant architecture docs reviewed: `docs/architecture/project-generator-system-roadmap.md`, `docs/architecture/project-generator.md`, `docs/architecture/verification-loop.md`, and `docs/architecture/delivery-pipeline.md` if execution changes workflow ownership.
- Architecture docs requiring updates: roadmap if next-step sequencing changes.
- OpenSpec specs requiring updates: add `generated-source-drift-normalization`; modify `residual-mismatch-baseline-readiness`.
- Agent registry or required reads requiring updates: none expected.
- Evidence, baseline, or artifact policy requiring updates: no accepted artifacts changed in this planning change; later implementation may update evidence policy.
- Effect drift status: non-output change; effect drift is absent if `packages/**` and `examples/**` generated artifacts remain untouched.
- Accepted drift, if any, with reason and follow-up: none expected during initialization.

## Alternatives Considered

- Option: accept generated-source baselines because visual checks passed.
- Trade-off: faster, but unsafe because visual safety does not prove source drift is harmless or capability-scoped.

- Option: implement a comparator immediately.
- Trade-off: useful eventually, but premature without deciding which drift classes should normalize versus block.

- Option: resume Layout Stack selection.
- Trade-off: violates the split-investigation result and would mix source-drift uncertainty with output capability deltas.

## Risks

- Risk: taxonomy becomes too abstract and does not guide execution.
- Mitigation: require concrete Experiment 01/02 drift inventory and per-file drift decisions during apply.

- Risk: normalization policy hides semantic changes.
- Mitigation: only deterministic non-rendering drift can be normalized; semantic or unclassified drift blocks baseline replacement.

- Risk: ownership spans generator, delivery-runner, verification-loop, and agent-environment.
- Mitigation: route each drift class to an owner stage and split implementation if needed.

## Rollout

- Migration: none in initialization.
- Compatibility: existing baselines and archived changes remain unchanged.
- Fallback: if taxonomy cannot classify the drift, preserve `split-investigation` and create a narrower owner-specific follow-up.
