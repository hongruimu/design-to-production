# Design: classify-generated-source-drift-for-candidate-gates

## Overview

This change upgrades generated-source candidate evaluation from a single strict hash equality check into a two-layer policy: strict baseline replay remains byte-for-byte, while implementation candidate gates require deterministic drift classification before deciding whether a hash mismatch blocks completion.

## Five-Step Loop

### 1. Characterize

- Current behavior: `generatedSourceCheck()` compares candidate generated-source tree hash to accepted generated-source tree hash and marks `failedPhase: generated-source` on any mismatch.
- Observed issue: Responsive Constraints produced passing visual/responsive evidence but still had workflow exit `1` because generated-source hash drift included expected seam output, metadata paths, and dependency lock drift.
- Problem type: gate semantics and evidence sufficiency, not visual mismatch failure.

### 2. Select

- Selected slice: candidate implementation generated-source drift classification.
- Strict baseline replay remains unchanged.
- Baseline replacement and capability promotion remain out of scope.

### 3. Contract

- Drift classes: `expected-capability-drift`, `metadata-path-drift`, `dependency-drift`, `format-only-drift`, `semantic-output-drift`, and `unclassified`.
- Blocking policy: `semantic-output-drift` and `unclassified` block candidate implementation; non-blocking classes permit bounded implementation claims only when other gates pass.
- Report policy: reports must separate strict hash status, drift classification status, candidate gate status, baseline sync status, allowed claims, and forbidden claims.

### 4. Compile

- Implementation scope: `packages/delivery-runner/**` and tests.
- Suggested modules: add focused generated-source drift modules rather than expanding `experiment-candidate-evaluation.ts` with all classification logic.
- Candidate evaluator should consume classifier output and decide gate status according to policy.

### 5. Prove

- Verification commands or skipped-check rationale: delivery-runner tests, clean-checkout tests, OpenSpec validation, Agent Fabric checks, and a replay or fixture modeled on Responsive Constraints generated-source drift.
- Evidence to capture: strict hash mismatch, classified file-level drift, candidate gate result, baseline sync status, allowed/forbidden claims, and preserved Visual Diff Hard Gate requirement.
- Visual diff hard gate: not-applicable for this change because generated page output must not change; downstream output-affecting changes remain blocked without visual evidence.
- Regression, holdout, or hard-guard expectations: strict baseline replay tests must prove hash mismatch still fails when replay mode is used.

## Issue Analysis Governance

- Trigger conditions: generated-source hash mismatch, misleading workflow exit status, candidate gate status disagreement, drift left unclassified, or attempt to use drift classification as visual evidence.
- Problem types: Generated-Source Drift, Gate Semantics, Baseline Sync Gate, Capability Effect Attribution, Promotion Gate.
- Affected gates: Generated-Source Baseline Gate, Candidate Implementation Gate, Visual Diff Hard Gate, Baseline Sync Gate, Promotion Gate.
- Ownership routing: delivery-runner owns reports and gate policy; project-generator owns actual output semantics; verification-loop owns browser/visual evidence; future baseline replacement owns accepted evidence updates.
- Allowed claims: candidate implementation may complete with classified non-blocking drift and passing visual gates.
- Forbidden claims: promotion, baseline replacement, stable mismatch reduction, or global generator improvement.

## Contracts

- API or CLI contract: existing workflows should preserve strict baseline comparison fields for compatibility while adding explicit candidate implementation status fields.
- Data contract: drift records include file path, drift class, semantic risk, blocking boolean, evidence, owner, allowed claims, forbidden claims, and follow-up when needed.
- Runtime instruction contract: workflow output must not report a visually safe implementation as a generic failure without also exposing baseline-sync status and candidate gate status.

## Architecture Drift Control

- Relevant architecture docs reviewed: `docs/architecture/project-generator-system-roadmap.md`, `docs/architecture/project-generator.md`, `docs/architecture/verification-loop.md`, and `docs/architecture/agent-workflow-issue-analysis-governance.md`.
- Architecture docs requiring updates: update only if implementation creates durable candidate gate terms not already covered by specs.
- OpenSpec specs requiring updates: `generated-source-drift-normalization`.
- Agent registry or required reads requiring updates: none expected.
- Evidence, baseline, or artifact policy requiring updates: no accepted baseline writes; phase-scoped reports only.
- Effect drift status: this change does not claim generator output effects.
- Accepted drift, if any, with reason and follow-up: none accepted.

## Alternatives Considered

- Option: remove generated-source hash from candidate workflows.
- Trade-off: rejected because it weakens reproducibility and can hide dangerous semantic source drift.
- Option: keep hash mismatch as unconditional failure.
- Trade-off: rejected because it blocks or misreports legitimate implementation candidates with passing visual evidence.
- Option: use visual diff as the only override.
- Trade-off: rejected because source drift can include maintainability, dependency, or semantic risks not visible in one screenshot.

## Risks

- Risk: drift classification becomes a loophole to bypass baseline sync.
- Mitigation: forbid promotion and baseline replacement from candidate classification alone.
- Risk: classifier under-classifies dangerous semantic changes.
- Mitigation: default unknowns to `unclassified` and blocking.
- Risk: report compatibility breaks existing tests or tools.
- Mitigation: preserve existing strict status fields while adding candidate-specific fields.

## Rollout

- Migration: add fields and policy without deleting existing baseline comparison outputs.
- Compatibility: existing strict baseline replay behavior remains.
- Fallback: if drift cannot be classified, candidate implementation remains blocked.
