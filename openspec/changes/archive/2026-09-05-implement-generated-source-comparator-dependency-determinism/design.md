# Design: implement-generated-source-comparator-dependency-determinism

## Overview

This change adds a deterministic delivery-runner seam that produces generated-source drift evidence for candidate gates. It follows the previously archived gate policy: strict baseline replay stays byte-for-byte, while implementation candidates may complete only when generated-source drift is classified, evidenced, owned, and non-blocking.

The comparator is an evidence producer, not a generator capability. It does not alter generated output and does not authorize baseline replacement or promotion.

## Five-Step Loop

### 1. Characterize

- Current state: candidate evaluation can consume `generatedSourceDrift`, but that evidence can still be hand-authored or absent.
- Gap: file-level generated-source inventory and dependency determinism are not produced by a reusable comparator seam.
- Root gate risk: future candidates can be blocked by strict hash mismatch without a deterministic explanation, or can depend on manually prepared classifications.

### 2. Select

- Selected slice: generated-source comparator and dependency determinism in `packages/delivery-runner/**`.
- Rejected slice: no `project-generator` output changes, no accepted evidence updates, no capability promotion.
- Reason: evidence production is the next prerequisite before safely selecting or promoting another output-affecting generator capability.

### 3. Contract

- Comparator input: accepted generated-source root, candidate generated-source root, optional active capability label, optional metadata normalization rules, optional dependency policy.
- Comparator output: a generated-source drift report compatible with candidate evaluation.
- Drift item fields: path, change type, classification, semantic risk, evidence, owner, blocking, next action, allowed claims, forbidden claims.
- Dependency policy: dependency drift can be non-blocking only when package manifest semantics are unchanged and lock drift is deterministic; otherwise it is blocking or unclassified.
- Report policy: candidate evaluation should prefer comparator output and fail closed when generated-source hash mismatch lacks comparator evidence.

### 4. Compile

- Add focused modules under `packages/delivery-runner/src/`, for example:
  - `generated-source-comparator.ts`
  - `generated-source-dependency-drift.ts`
  - focused updates to `generated-source-drift.ts` / `generated-source-policy.ts`
- Keep `index.ts` untouched unless an existing public export is required.
- Use temporary fixture trees in tests; do not write accepted experiment evidence.

### 5. Prove

- Verification commands or skipped-check rationale:
  - `npm run test:delivery-runner`
  - `npm run test:clean-checkout`
  - `npx openspec validate implement-generated-source-comparator-dependency-determinism --strict`
  - `npx agent-fabric doctor --target .`
  - `npx agent-fabric generate --target . --runtime all --check`
  - `git diff --check`
- Evidence to capture: comparator report fixtures, dependency determinism decisions, candidate evaluation consumption, strict replay failure, baseline replacement protection, and claim boundaries.
- Visual diff hard gate: not-applicable for this non-output comparator change; mandatory for future output-affecting generator changes.
- Regression, holdout, or hard-guard expectations: strict replay and baseline update tests must prove comparator evidence cannot replace baseline-sync or promotion decisions.

## Issue Analysis Governance

- Trigger conditions: generated-source hash mismatch without comparator report, dependency drift without determinism evidence, attempt to classify semantic source drift as non-blocking, attempt to use comparator evidence as visual evidence, attempt to replace accepted baseline from candidate status alone.
- Problem types: Evidence Gap, Baseline Drift, Acceptance Gap, Workflow Gap, Promotion Gate Risk.
- Affected gates: Generated-Source Baseline Gate, Candidate Implementation Gate, Baseline Sync Gate, Visual Diff Hard Gate, Promotion Gate.
- Ownership routing: delivery-runner owns comparator/report/gate wiring; project-generator owns generated output semantics; verification-loop owns browser/visual evidence; baseline update owns accepted evidence replacement.
- Allowed claims: comparator produces deterministic source-drift evidence for candidate gate decisions.
- Forbidden claims: mismatch reduction, promotion, accepted baseline replacement, or global generator improvement.

## Contracts

- API or CLI contract: expose a delivery-runner comparator function and, if needed, a workflow report path that candidate result writing can consume.
- Data contract: generated-source comparator report must be machine-readable, deterministic, and compatible with `generatedSourceDrift` candidate evaluation semantics.
- Runtime instruction contract: workflows must report `missing-evidence` or blocking drift instead of silently treating a hash mismatch as non-blocking.

## Architecture Drift Control

- Relevant architecture docs reviewed: `docs/architecture/project-generator-system-roadmap.md`, `docs/architecture/project-generator.md`, `docs/architecture/verification-loop.md`, `docs/experiments/experiment-evidence-operations.md`.
- Architecture docs requiring updates: only if comparator workflow semantics become durable operator guidance.
- OpenSpec specs requiring updates: `generated-source-drift-normalization`.
- Agent registry or required reads requiring updates: none expected.
- Evidence, baseline, or artifact policy requiring updates: no accepted evidence changes; comparator reports are candidate or temporary test artifacts.
- Effect drift status: no output-affecting generator behavior changes, no mismatch-improvement claim.
- Accepted drift, if any, with reason and follow-up: none.

## Alternatives Considered

- Option: keep manual `generatedSourceDrift` evidence.
  - Trade-off: faster, but fails the deterministic/evolvable requirement and increases gate bypass risk.
- Option: directly implement another generator capability.
  - Trade-off: advances output behavior but leaves source drift evidence production unresolved, making future claims harder to trust.
- Option: build a full semantic TypeScript analyzer now.
  - Trade-off: too broad; this change should fail closed for unknown semantic risk instead.

## Risks

- Risk: comparator over-classifies semantic output drift as safe.
  - Mitigation: only deterministic non-rendering classes can be non-blocking; unknown semantic risk remains blocking.
- Risk: dependency lock drift is mistaken for runtime-safe drift.
  - Mitigation: require package manifest and lock determinism evidence; otherwise block.
- Risk: report schema churn breaks older candidate reports.
  - Mitigation: explicit schema versioning and baseline update guards.

## Rollout

- Migration: no accepted evidence migration.
- Compatibility: new comparator reports should be additive for candidate evaluation; baseline update must reject stale or insufficient report shapes.
- Fallback: if comparator evidence is missing, candidate generated-source mismatch remains blocking or baseline-sync deferred according to existing policy.
