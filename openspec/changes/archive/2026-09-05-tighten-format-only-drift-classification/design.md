# Design: tighten-format-only-drift-classification

## Overview

Tighten the generated-source comparator by replacing broad whitespace-based `format-only-drift` classification with a conservative policy. Code-like runtime source files should default to `semantic-output-drift` unless the comparator has a deterministic, file-type-specific proof that the difference cannot affect runtime or rendered output.

## Five-Step Loop

### 1. Characterize

- Current behavior, evidence, or baseline: `generated-source-comparator.ts` normalizes whitespace and semicolons for any changed file before classifying `format-only-drift` as non-blocking.
- Problem boundary: delivery-runner comparator classification only.
- Known unknowns or `unclassified` items: full semantic equivalence across TS/JS/JSX/CSS/HTML remains out of scope.

### 2. Select

- Selected smallest safe slice: make code-like file drift fail closed instead of treating whitespace normalization as sufficient proof.
- Alternatives rejected: full AST equivalence is too large; visual diff substitution is invalid for source classification; disabling all non-blocking classes would overcorrect.
- Selection evidence: the comparator should be conservative because it gates candidate completion and baseline-sync readiness.

### 3. Contract

- API, CLI, schema, artifact, or documentation contract changes: no public CLI change; generated-source drift classification semantics are tightened in OpenSpec.
- Compatibility and migration expectations: existing comparator reports remain readable; future reports classify ambiguous code formatting drift as blocking semantic drift.
- Unsupported, degraded, or legacy behavior: broad whitespace-only code equivalence is unsupported.

### 4. Compile

- Implementation seam or documentation landing point: `packages/delivery-runner/src/generated-source-comparator.ts` and focused tests.
- Fallback or rollback path: semantic drift blocks candidate completion until explicitly classified or split.
- Module boundaries and ownership: delivery-runner owns evidence classification; project-generator remains unchanged.

### 5. Prove

- Verification commands: targeted comparator tests, `npm run test:delivery-runner`, `npm run test:clean-checkout`, OpenSpec validation, Agent Fabric doctor/generate check, `git diff --check`.
- Visual Diff Hard Gate: not required because generated output is unchanged.
- Claim boundaries: no mismatch reduction, promotion, accepted baseline replacement, or global generator improvement claims.

## Issue Analysis

Problem: broad formatting normalization can under-classify semantic generated-source drift.
Problem Type: Evidence Gap + Implementation Defect + Gate Bypass Risk.
Affected Gate: Candidate Implementation Gate, Generated-Source Baseline Gate, Baseline Sync Gate, Promotion Gate, Archive Gate.
Evidence Observed: simple normalization removes whitespace and semicolons before non-blocking classification.
Root Cause: comparator lacks file-type-specific semantic equivalence proof but still treats normalized equality as safe.
Adversarial Objections: keeping current behavior is convenient for small generated diffs, but convenience is weaker than candidate gate safety; full AST equivalence is safer but too broad for this follow-up.
Decision: fail closed for code-like format-looking drift until a stronger proof exists.
Minimal Fix: add code-like extension guard and tests that string/JSX/template literal semantic changes do not become `format-only-drift`.
Durable Fix: a future formatter/AST-aware normalizer can reintroduce safe format-only classification per file type with explicit evidence.
Verification Evidence: to be recorded in GSD phase artifacts during implementation.
Allowed Claims: format-only drift classification is more conservative.
Forbidden Claims: mismatch reduction, promotion, baseline replacement, global generator improvement.
