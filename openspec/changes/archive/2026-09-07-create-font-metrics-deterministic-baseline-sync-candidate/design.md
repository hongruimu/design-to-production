# Design: create-font-metrics-deterministic-baseline-sync-candidate

## Overview

This change creates a governed candidate-production and eligibility check for Font Metrics baseline-sync after dependency determinism. It does not accept a baseline. It establishes whether there is a clean candidate that a later baseline-sync change can safely cite without silently accepting unrelated generator evolution.

## Five-Step Loop

### 1. Characterize

- Current behavior, evidence, or baseline: Font Metrics implementation-era candidates are visually passing but dependency-nondeterministic; post-dependency candidates are visually passing and deterministic but contain broader semantic generated-source drift.
- Problem boundary: isolate Font Metrics baseline-sync candidate evidence from Responsive Constraints, Layout Stack, and unrelated generator output changes.
- Known unknowns or `unclassified` items: whether a deterministic replay can produce Font Metrics-only drift without requiring new generator behavior or accepted baseline writes.

### 2. Select

- Selected smallest safe slice: produce or classify one deterministic Font Metrics-only candidate for Experiment 01/02 baseline-sync reconsideration.
- Alternatives rejected: directly accepting old candidates because dependency drift remains; directly accepting current candidates because semantic source drift is not Font Metrics-only; promoting Font Metrics because promotion is a separate gate.
- Selection evidence: archived `sync-font-metrics-baseline-after-dependency-determinism` decision selected `split-investigation` and named this concrete follow-up.

### 3. Contract

- API, CLI, schema, artifact, or documentation contract changes: no public API change; OpenSpec delta requires deterministic Font Metrics-only candidate evidence before baseline-sync proceeds.
- Compatibility and migration expectations: accepted baselines remain stable; existing generated artifacts remain historical evidence.
- Unsupported, degraded, or legacy behavior: if clean candidate production cannot be achieved without business-code changes or accepting unrelated drift, mark the candidate blocked and split.

### 4. Compile

- Implementation seam or documentation landing point: GSD phase evidence files and candidate-scoped generated artifacts; no `packages/**` business-code edits during this baseline-sync candidate change unless stopped and split.
- Fallback or rollback path: do not write accepted artifacts; any candidate artifacts can be discarded without changing the accepted replay contract.
- Module boundaries and ownership: `project-generator` capability evidence is in scope; source adapters, design understanding, verification-loop implementation, and delivery-runner behavior are out of scope unless read-only evidence is needed.

### 5. Prove

- Verification commands: `npx openspec validate create-font-metrics-deterministic-baseline-sync-candidate --strict`, `npx openspec validate --all --strict`, `npx agent-fabric doctor --target .`, `npx agent-fabric generate --target . --runtime all --check`, `git diff --check`, plus any candidate workflow commands recorded in GSD evidence.
- Evidence artifacts: candidate manifest/dependency evidence, generated-source drift report, browser render report, screenshots, visual diff/mismatch report, candidate eligibility decision, and protected-scope review.
- Completion bar: candidate-ready or candidate-blocked decision is recorded with allowed/forbidden claims; no accepted baseline or promotion claim is made.

## Candidate Eligibility Model

The phase must evaluate each candidate against four independent checks:

1. **Capability scope purity**: generated-source changes are Font Metrics-only or explicitly non-semantic metadata/path changes.
2. **Dependency determinism**: generated dependency declarations are exact and conform to the generated runtime dependency determinism policy.
3. **Visual safety**: browser render and visual diff evidence pass the declared threshold for the candidate scope.
4. **Claim boundary**: the candidate is not treated as baseline acceptance, promotion, or stable mismatch-reduction evidence by itself.

## Candidate Decisions

The phase must end with exactly one decision:

- `candidate-ready`: a later baseline-sync change may cite the candidate for scoped accepted baseline reconsideration.
- `candidate-blocked`: no clean candidate exists with the available evidence; record blocker and next action.
- `split-required`: producing a clean candidate requires implementation, provider refresh, dependency policy work, or unrelated drift resolution outside this change.

## Guardrails

- Do not update `evidence/accepted/**` or accepted generated-source baselines.
- Do not edit `packages/**` unless the change stops and splits.
- Do not allow passing visual diff to override generated-source or dependency contamination.
- Do not allow source cleanliness to replace visual diff evidence.
- Preserve exact commands and timestamps for any user-run or token-dependent workflow.
