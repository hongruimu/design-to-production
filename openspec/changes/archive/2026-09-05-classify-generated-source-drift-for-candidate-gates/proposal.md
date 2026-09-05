# Proposal: classify-generated-source-drift-for-candidate-gates

## Problem

Recent generator capability work showed that the current Experiment candidate gate treats any generated-source tree hash mismatch as `failedPhase: generated-source`. That behavior is correct for strict accepted-baseline replay, but too coarse for output-affecting generator implementation changes: a capability can safely change generated source, pass visual/responsive evidence, and still exit as failed because expected capability drift, metadata/path drift, dependency drift, and dangerous semantic drift are all collapsed into one hash mismatch.

## Change Classification

- Risk level: medium
- Change type: verification
- Minimum loop applicability: Characterize the generated-source hash mismatch and drift classes, Select a bounded candidate-gate policy, Contract strict-baseline versus implementation-candidate semantics, Compile deterministic reports and evaluator behavior, and Prove with tests plus replay evidence from the Responsive Constraints case.

## Affected Foundations

- Layered problem space plus `unclassified`: generated-source drift becomes a first-class diagnosis result; unresolved drift remains `unclassified` and blocks implementation completion, promotion, and baseline replacement.
- Authoritative Design IR contract: no Design IR schema change; drift attribution must not infer design intent from generated source alone.
- Deterministic generator compilation seam: candidate gates can recognize expected capability drift without weakening deterministic generation requirements.
- Visual evidence and regression acceptance: Visual Diff Hard Gate remains mandatory for output-affecting changes; source drift classification supplements it and cannot replace it.

## Decision Context

- Applies to generator capability governance: yes
- Source decision change: Responsive Constraints implementation exposed that visual/responsive evidence can pass while generated-source strict hash fails because the current gate conflates implementation drift with baseline replay failure.
- Decision status: selected
- Candidate capability: generated-source drift candidate gates
- Problem-space category: workflow/evidence governance; supports all generator capability categories.
- Open `unclassified` findings: current gate cannot distinguish `expected-capability-drift`, `metadata-path-drift`, `dependency-drift`, `format-only-drift`, `semantic-output-drift`, and `unclassified` for candidate implementation workflows.
- Evidence consumed: `implement-responsive-constraints-generator-capability` verification evidence, `generated-source-drift-normalization` spec, `experiment-candidate-evaluation.ts` strict hash behavior, and Experiment 02 baseline-comparison output.
- Allowed implementation claim: candidate implementation gates can complete when strict hash fails only if drift is classified, non-blocking, and Visual Diff Hard Gate passes.
- Forbidden implementation claim: classified drift does not imply baseline replacement, promotion, stable mismatch reduction, or global generator improvement.
- Promotion evidence required: separate baseline-sync or promotion change with regression/holdout evidence, normalized source drift, and explicit accepted-baseline decision.

## Goals

- Preserve strict generated-source hash equality for accepted baseline replay and clean-checkout verification.
- Add a candidate implementation policy that treats generated-source hash mismatch as a classification requirement instead of automatic implementation failure.
- Define machine-readable drift classes, blocking rules, allowed claims, and forbidden claims.
- Update candidate reports so baseline-sync status and implementation-candidate status are separate.
- Add tests covering non-blocking and blocking drift classes.

## Non-Goals

- Do not update accepted baselines.
- Do not promote Responsive Constraints or any generator capability.
- Do not weaken Visual Diff Hard Gate.
- Do not classify drift by visual evidence alone.
- Do not change `packages/project-generator/**` generated output behavior in this change.

## Proposed Change

Introduce generated-source candidate gate semantics in `delivery-runner`: strict baseline replay continues to require byte-for-byte generated-source hash equality, while implementation candidate evaluation may pass when hash mismatch is classified as non-blocking and all visual/runtime/responsive/maintainability gates pass. Reports should expose both strict baseline comparison and candidate implementation status so workflow exit and next-step decisions are not misleading.

## Capabilities

### New Capabilities

- None.

### Modified Capabilities

- `generated-source-drift-normalization`: add candidate implementation gate policy, drift report contract, and status separation between strict baseline replay and implementation candidate acceptance.

## Minimum Slice Rationale

- Why this is the smallest safe change: it only changes evidence/gate semantics around generated-source drift and does not modify generator output or accepted baselines.
- Why broader work is deferred: dependency pinning, metadata normalization, accepted baseline replacement, and capability promotion require separate changes.
- What would make this change stop, split, or be re-scoped: inability to classify drift deterministically, missing per-file evidence, or a proposed behavior that lets visual pass override unclassified/semantic source drift.

## Affected Projects

- Project: `delivery-runner`
- Reason: owns Experiment candidate evaluation, baseline comparison reports, and workflow exit semantics.
- Boundary impact: implementation should stay in `packages/delivery-runner/**` plus tests/specs/GSD artifacts; generator output changes are out of scope.

## Success Criteria

- Strict baseline replay still fails when generated-source hash differs.
- Candidate implementation gate records generated-source hash mismatch, per-file drift classifications, blocking status, allowed claims, and forbidden claims.
- Candidate implementation can report pass when drift is classified as non-blocking and visual/responsive/runtime/maintainability gates pass.
- `semantic-output-drift` and `unclassified` block candidate implementation unless explicitly scoped out with evidence.
- Reports separate `baselineComparisonStatus`, `baselineSyncStatus`, and `candidateGateStatus`.
- Tests cover metadata/path drift, dependency drift, expected capability drift, format-only drift, semantic-output drift, and unclassified drift.

## Issue Analysis Governance

- Required: yes
- Reason: this change exists because a non-trivial gate and claim-boundary issue affected implementation completion, baseline sync, promotion, workflow routing, and evidence sufficiency.
- Problem Type: Generated-Source Drift, Gate Semantics, Baseline Sync Gate, Capability Effect Attribution, Promotion Gate.
- Affected Gate: Generated-Source Baseline Gate, Candidate Implementation Gate, Visual Diff Hard Gate, Baseline Sync Gate, Promotion Gate.
- Allowed Claims: classified non-blocking generated-source drift may allow implementation handoff completion when visual evidence passes.
- Forbidden Claims: drift classification alone cannot prove mismatch reduction, accepted baseline replacement, promotion, or global generator improvement.

## Visual Diff Hard Gate

- Required: no
- Reason: this change modifies delivery-runner verification/gate semantics and reports; it must not change generated page output. Any future output-affecting generator change using this policy still requires Visual Diff Hard Gate evidence.
- Required evidence when `yes`: N/A.
- Blocking rule: this change must explicitly preserve Visual Diff Hard Gate as mandatory for output-affecting generator changes; it cannot allow generated-source classification to substitute for browser screenshot or visual diff evidence.

## Drift Expectations

- Architecture docs expected to change: likely `docs/architecture/project-generator-system-roadmap.md` or related generated-source drift notes if implementation changes durable workflow semantics.
- OpenSpec specs expected to change: `generated-source-drift-normalization`.
- Agent required reads expected to change: none expected.
- Evidence or baseline expected to change: no accepted evidence/baseline changes; phase-scoped verification artifacts only.

## Open Questions

- None blocking for initialization; implementation must decide whether to expose candidate status in the existing `baseline-comparison.json` or an adjacent generated-source drift report while preserving backwards-compatible fields.
