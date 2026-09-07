# Proposal: add-font-metrics-only-baseline-candidate-replay-seam

## Problem

Font Metrics baseline-sync is blocked because no current workflow can produce a candidate that is both Font Metrics-only and dependency-deterministic across Experiment 01 and Experiment 02. Existing old Font Metrics candidates are scoped but dependency-nondeterministic; current deterministic candidates include later generator capability output, especially Layout Stack semantic drift in Experiment 02. Without a bounded replay seam, baseline-sync either remains blocked or risks silently accepting unrelated generator behavior as Font Metrics evidence.

## Change Classification

- Risk level: medium
- Change type: implementation
- Minimum loop applicability: Characterize the contaminated replay gap, Select the smallest candidate-scoped replay seam, Contract the replay mode and forbidden default behavior changes, Compile a bounded modular implementation, and Prove with fresh Experiment 01/02 visual/source/dependency evidence plus drift checks.

## Affected Foundations

- Layered problem space plus `unclassified`: addresses Typography and text layout candidate isolation; unrelated Responsive Constraints, Layout Stack, metadata, dependency, or `unclassified` drift must be excluded or block candidate readiness.
- Authoritative Design IR contract: no Design IR schema change is intended; the seam must consume existing Design IR facts and must not encode experiment-specific hidden intent.
- Deterministic generator compilation seam: adds a candidate-scoped way to replay Font Metrics-only output with exact generated runtime dependencies while default generator behavior remains unchanged.
- Visual evidence and regression acceptance: output-affecting candidate generation requires fresh browser render, screenshot, visual diff, source drift, and dependency evidence for Experiment 01 and Experiment 02.

## Decision Context

- Applies to generator capability governance: yes
- Source decision change: `create-font-metrics-deterministic-baseline-sync-candidate`
- Decision status: selected
- Candidate capability: `Font Metrics and Fallback`
- Problem-space category: Typography and text layout
- Open `unclassified` findings: none blocking at initialization; any unexpected replay drift must be classified or stop/split.
- Evidence consumed: archived `split-required` decision showing Experiment 01 locally clean and Experiment 02 contaminated by Layout Stack in current deterministic output.
- Allowed implementation claim: a candidate-scoped Font Metrics-only deterministic replay seam was implemented and verified for covered fixtures.
- Forbidden implementation claim: Font Metrics baseline accepted, Font Metrics promoted, accepted baseline replaced, stable mismatch reduction proven, or global generator improvement proven.
- Promotion evidence required: separate baseline-sync and promotion-readiness changes after clean candidate evidence exists.

## Generator Capability Work Mode

- Mode: implementation-iteration
- Why this mode: this change adds a bounded generator seam that affects generated candidate output only under explicit replay/candidate mode.
- Why other modes are excluded: it is not `baseline-sync` because accepted artifacts must not change; it is not `promotion-readiness` because no promote/defer/kill decision is made; it is not `discovery-probe` because Font Metrics is already selected and implemented.
- Allowed actions: modify `packages/project-generator/**` through focused modules, add explicit replay/candidate options, update delivery-runner or workflow wiring only if needed for candidate-scoped execution, run Experiment 01/02 candidate workflows, and record visual/source/dependency evidence.
- Forbidden actions: update accepted baselines, change default generator output outside the explicit candidate replay seam, promote Font Metrics, weaken Visual Diff Hard Gate or generated-source drift classification, or silently disable unrelated capabilities globally.
- Required evidence gates: unit or focused generator tests for the seam, generated project artifacts, browser render evidence, target/generated screenshots, visual diff or mismatch report, threshold, viewport, command, timestamp, dependency determinism evidence, generated-source drift classification, and protected-scope review.
- Allowed claims: implementation completed for the bounded candidate replay seam and covered candidate outputs are visually safe.
- Forbidden claims: baseline-sync acceptance, accepted baseline replacement, promotion, stable mismatch reduction, or global generator improvement.
- Output-affecting: yes, for candidate replay output only.
- Visual Diff Hard Gate: required
- Stop/split conditions: stop if the seam requires Design IR schema changes, provider token refresh, accepted artifact writes, broad generator rewrite, global disabling of capabilities, or a mixed baseline-sync/promotion decision.

## Goals

- Add the smallest deterministic Font Metrics-only candidate replay seam needed for clean baseline-sync candidate generation.
- Keep default generator behavior unchanged unless explicitly invoked through candidate replay mode.
- Keep TypeScript changes modular and avoid concentrating new logic in `packages/project-generator/src/index.ts`.
- Produce fresh Experiment 01/02 candidate evidence that classifies visual, source, and dependency drift.

## Non-Goals

- Do not update accepted baselines, accepted screenshots, accepted generated source, provider artifacts, or accepted evidence.
- Do not promote Font Metrics or claim stable mismatch reduction.
- Do not rewrite the generator capability system broadly.
- Do not disable Responsive Constraints or Layout Stack globally.

## Proposed Change

Introduce an explicit candidate replay seam that can generate Font Metrics-only output with deterministic exact generated runtime dependencies while excluding later generator capability output inside that candidate boundary. The seam should be narrowly scoped, deterministic, and testable, with any new TypeScript logic split into focused modules instead of expanding `index.ts`.

## Capabilities

### New Capabilities

- None.

### Modified Capabilities

- `project-generator-font-metrics-fallback`: add a requirement for a deterministic Font Metrics-only candidate replay seam that preserves default behavior and produces evidence suitable for later baseline-sync reconsideration.

## Minimum Slice Rationale

- Why this is the smallest safe change: it only adds the missing candidate replay seam needed by the previous `split-required` decision and does not accept baselines or promote behavior.
- Why broader work is deferred: baseline-sync, promotion readiness, holdout evidence, and generator capability lifecycle changes require separate work modes and evidence gates.
- What would make this change stop, split, or be re-scoped: needing broad layout compiler rewrites, Design IR schema changes, accepted artifact writes, provider refresh, or global capability toggles.

## Affected Projects

- Project: `project-generator`
- Reason: the seam controls generated output for Font Metrics-only candidate replay.
- Boundary impact: `packages/project-generator/**` may be edited in focused modules; delivery workflow wiring may be read or minimally adjusted only if required to invoke the seam. Protected accepted evidence and baseline paths must remain unchanged.

## Success Criteria

- The replay seam can be invoked explicitly and does not alter default generator output.
- Experiment 01 and Experiment 02 produce candidate-scoped output with exact dependency declarations.
- Generated-source drift for the replay candidates excludes Responsive Constraints, Layout Stack, and unrelated semantic drift or records a blocker.
- Visual Diff Hard Gate evidence is recorded for Experiment 01 and Experiment 02 candidate outputs.
- No accepted baseline, promotion, or stable mismatch-reduction claim is made.

## Issue Analysis Governance

- Required: yes
- Reason: this change is created from a non-trivial evidence sufficiency and generated-source drift blocker affecting baseline-sync and promotion boundaries.
- Problem Type: Baseline Drift, Evidence Gap, Generated-Source Drift, Workflow Routing Gate.
- Affected Gate: Implementation Gate, Baseline Sync Gate, Generated Source Drift Gate, Dependency Determinism Gate, Visual Diff Hard Gate, Promotion Gate.
- Allowed Claims: bounded replay seam implemented and verified for covered candidate fixtures.
- Forbidden Claims: Font Metrics baseline accepted, Font Metrics promoted, stable mismatch reduction proven, accepted baseline replaced, or global generator improvement proven.

## Visual Diff Hard Gate

- Required: yes
- Reason: this is an output-affecting `project-generator` implementation-iteration change.
- Required evidence when `yes`: generated project artifacts, browser render evidence, target and generated screenshots, visual diff or mismatch report, threshold, viewport, command, timestamp, and artifact paths.
- Blocking rule: skipped, pending, blocked, unavailable, deferred, or follow-up visual diff evidence blocks handoff completion, ready-to-archive, capability completion, promotion, and mismatch-improvement claims.

## Drift Expectations

- Architecture docs expected to change: none expected unless implementation reveals durable workflow or capability lifecycle changes.
- OpenSpec specs expected to change: `project-generator-font-metrics-fallback` delta adds candidate replay seam behavior.
- Agent required reads expected to change: none expected.
- Evidence or baseline expected to change: candidate-scoped artifacts and GSD evidence may change; accepted baseline/evidence paths must not change.

## Open Questions

- None.
