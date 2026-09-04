# Design: assess-residual-mismatch-baseline-readiness

## Overview

This change creates a planning/evidence assessment layer between post-Font Metrics selection and any new output-affecting `project-generator` implementation. It consumes existing Experiment 01/02 visual and generated-source evidence, classifies residual mismatch into owner stages and generator problem-space categories, decides generated-source baseline readiness, and produces a clear next action: `ready-to-select-output-capability`, `no-selection`, or `split-investigation`.

The approach fits the roadmap because it resolves the explicit blocker recorded after Font Metrics: candidate selection cannot be evidence-backed while residual mismatch and baseline drift remain high-impact `unclassified` findings.

## Five-Step Loop

### 1. Characterize

- Current behavior, evidence, or baseline: Font Metrics is implemented but not promoted; Experiment 01 improved slightly, Experiment 02 was neutral, generated-source baseline sync is deferred, and post-Font Metrics selection returned `no-output-capability-selected`.
- Problem boundary: existing evidence and assessment artifacts only; no generator implementation, baseline update, provider refresh, or accepted evidence mutation.
- Known unknowns or `unclassified` items: residual visual mismatch regions, generated-source hash drift root cause, and whether the top next capability should be layout, responsive behavior, assets, tokens, typography stabilization, upstream IR, framework emission, or verification-loop work.

### 2. Select

- Selected smallest safe slice: residual mismatch attribution and generated-source baseline-readiness assessment.
- Alternatives rejected: direct Layout Stack implementation, direct Typography promotion, direct baseline replacement, and broad generator platform work.
- Selection evidence: `docs/architecture/project-generator-system-roadmap.md`, archived Font Metrics evidence, and `.planning/phases/select-next-generator-capability-after-font-metrics/selection-report.md` identify this assessment as the next safe requirement.

### 3. Contract

- API, CLI, schema, artifact, or documentation contract changes: add `residual-mismatch-baseline-readiness` OpenSpec capability and modify post-Font Metrics capability-selection rules.
- Compatibility and migration expectations: existing archived changes and main specs remain valid; this change adds a pre-selection evidence contract for future work.
- Unsupported, degraded, or legacy behavior: if artifacts are missing or attribution remains ambiguous, the result must be `no-selection` or `split-investigation`, not a forced capability choice.

### 4. Compile

- Implementation seam or documentation landing point: OpenSpec change artifacts, GSD phase artifacts, and optional architecture roadmap update if execution changes the next-step wording.
- Fallback or rollback path: revert the planning artifacts; no runtime or generated output state is affected.
- Module boundaries and ownership: no `packages/**` edits; no `examples/**` accepted evidence or generated candidate artifact edits; evidence reports may reference existing paths.

### 5. Prove

- Verification commands or skipped-check rationale: validate the OpenSpec change, run Agent Fabric doctor and generated runtime check, run `git diff --check`, and confirm `git status --short -- packages examples` has no output.
- Evidence to capture: residual attribution report, baseline-readiness decision, refreshed scorecard, allowed/forbidden claims, skipped/missing artifact reasons, and architecture drift status.
- Visual diff hard gate: not-applicable for this planning/evidence assessment because generated page output cannot change; later output-affecting implementation must record generation evidence, browser render, target screenshot, generated screenshot, visual diff/mismatch report, threshold, viewport, command, timestamp, and artifact paths.
- Regression, holdout, or hard-guard expectations: no new runtime regression is required for this non-output change; the assessment must not support implementation, promotion, baseline replacement, or mismatch-improvement claims without later visual proof.

## Issue Analysis Governance

- Trigger conditions: missing evidence, baseline ambiguity, unclassified residuals, conflicting owner-stage attribution, or any claim that would affect capability selection, promotion, or baseline replacement.
- Problem types: Evidence Gap, Baseline Sync Gate, Capability Selection Gate, Architecture Drift, Owner Boundary Ambiguity.
- Affected gates: Baseline Sync Gate, Delta Gate, Capability Effect Gate, Promotion Gate, and future output implementation visual evidence gate.
- Ownership routing: generator-owned issues stay in the candidate scorecard; upstream IR/source issues route to source/design-understanding follow-up; verification-loop issues route to verification follow-up; ambiguous issues stay `unclassified`.
- Allowed claims: readiness assessment completed, residuals classified or preserved as blockers, and next safe action identified.
- Forbidden claims: capability implementation, visual improvement, baseline replacement, Font Metrics promotion, or universal generator fidelity improvement.

## Contracts

- API or CLI contract: no runtime API or CLI changes; if execution needs user-only commands, record exact commands instead of embedding credentials.
- Data contract: assessment records must include artifact path, owner stage, problem-space category, candidate capability, confidence, evidence, impact, reason, blocking status, and baseline-readiness decision.
- Runtime instruction contract: future Advance executions must treat the assessment decision as the gate before selecting an output-affecting generator implementation.

## Architecture Drift Control

- Relevant architecture docs reviewed: `docs/architecture/project-generator-system-roadmap.md`, `docs/architecture/project-generator-capability-system-adversarial-review.md`, `docs/architecture/project-generator.md`, and `docs/architecture/verification-loop.md` when execution inspects visual evidence responsibilities.
- Architecture docs requiring updates: `docs/architecture/project-generator-system-roadmap.md` only if the assessment changes the next OpenSpec candidate or capability queue wording.
- OpenSpec specs requiring updates: add `residual-mismatch-baseline-readiness`; modify `generator-capability-selection-post-font-metrics`.
- Agent registry or required reads requiring updates: none expected.
- Evidence, baseline, or artifact policy requiring updates: none expected; accepted baselines and screenshots must not be modified in this change.
- Effect drift status: non-output change; effect drift is absent if no `packages/**` or `examples/**` output artifacts change.
- Accepted drift, if any, with reason and follow-up: none expected at initialization.

## Alternatives Considered

- Option: implement `Layout Stack` immediately.
- Trade-off: faster path to generator code, but violates the prior no-selection decision and risks attributing typography/baseline/verification residuals to layout.

- Option: promote Font Metrics or update baselines first.
- Trade-off: may simplify future comparison, but current evidence explicitly deferred promotion and baseline replacement.

- Option: build a general visual-region attribution platform.
- Trade-off: potentially durable, but too broad for the next safe slice; this change should start with assessment artifacts and existing evidence.

## Risks

- Risk: available diff artifacts are insufficient for region-level attribution.
- Mitigation: record `unclassified` blockers and return `no-selection` or `split-investigation` rather than forcing a capability.

- Risk: baseline-source hash drift is treated as harmless because visual threshold passed.
- Mitigation: baseline readiness is evaluated separately from visual safety.

- Risk: assessment becomes a hidden implementation change.
- Mitigation: enforce no `packages/**` and no `examples/**` artifact writes during verification.

## Rollout

- Migration: none; this is a planning/evidence contract.
- Compatibility: existing specs and archived evidence remain valid.
- Fallback: if the assessment cannot reach readiness, preserve blockers and create a narrower investigation change.
