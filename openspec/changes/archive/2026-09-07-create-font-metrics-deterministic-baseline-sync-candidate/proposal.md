# Proposal: create-font-metrics-deterministic-baseline-sync-candidate

## Problem

Font Metrics baseline-sync is still blocked after dependency determinism. The available candidates split into two unsafe groups: old Font Metrics candidates are capability-scoped but dependency-nondeterministic, while current dependency-deterministic candidates contain semantic generated-source drift from broader generator evolution. A baseline-sync candidate must be both Font Metrics-only and dependency-deterministic before accepted baseline replacement can be reconsidered.

## Change Classification

- Risk level: medium
- Change type: verification
- Minimum loop applicability: Characterize the contaminated candidate set, Select the smallest candidate-production seam, Contract the candidate evidence and isolation requirements, Compile by producing scoped candidate artifacts without changing default generator behavior or accepted baselines, and Prove with visual/source/dependency evidence plus drift checks.

## Affected Foundations

- Layered problem space plus `unclassified`: addresses Typography and text layout baseline isolation; unrelated Layout Stack, Responsive Constraints, dependency, metadata, or `unclassified` drift must block or split.
- Authoritative Design IR contract: no Design IR schema change is intended; any missing IR fact discovered during candidate creation must be recorded as `unclassified` or routed separately.
- Deterministic generator compilation seam: requires a deterministic replay/candidate path that can isolate Font Metrics behavior from unrelated generator capability output.
- Visual evidence and regression acceptance: requires fresh or explicitly reusable visual evidence for the candidate before any later baseline-sync decision may cite it.

## Decision Context

- Applies to generator capability governance: yes
- Source decision change: `sync-font-metrics-baseline-after-dependency-determinism`
- Decision status: selected
- Candidate capability: `Font Metrics and Fallback`
- Problem-space category: Typography and text layout
- Open `unclassified` findings: potential current-generator semantic drift contamination must be classified before candidate acceptance.
- Evidence consumed: archived Font Metrics implementation evidence, dependency determinism evidence, and `split-investigation` baseline-sync decision.
- Allowed implementation claim: a deterministic Font Metrics-only baseline-sync candidate was produced or the blocker preventing it was classified.
- Forbidden implementation claim: Font Metrics baseline accepted, Font Metrics promoted, accepted baseline replaced, stable mismatch reduction proven, or global generator improvement proven.
- Promotion evidence required: separate promotion-readiness decision after baseline-sync, regression, holdout, and architecture drift gates pass.

## Generator Capability Work Mode

- Mode: baseline-sync
- Why this mode: the change creates evidence required for a later accepted baseline update and evaluates candidate eligibility under baseline-sync constraints.
- Why other modes are excluded: it is not `implementation-iteration` because it must not add new default generator behavior; it is not `promotion-readiness` because it does not decide promote/defer/kill; it is not `discovery-probe` because Font Metrics has already been selected and implemented.
- Allowed actions: create or replay a scoped candidate, record visual/source/dependency evidence, classify drift, update OpenSpec/GSD planning artifacts, and select `candidate-ready`, `candidate-blocked`, or `split-required`.
- Forbidden actions: change accepted baselines, promote Font Metrics, mutate unrelated generator behavior, broaden scope to Responsive Constraints or Layout Stack, or treat passing visual diff alone as baseline-sync acceptance.
- Required evidence gates: prior split decision, dependency-deterministic generated manifest evidence, generated-source drift classification, browser render evidence, target/generated screenshots, visual diff or mismatch report, threshold, viewport, command, timestamp, and protected-scope review.
- Allowed claims: a Font Metrics-only deterministic candidate is ready for a later baseline-sync decision, or the blocker is classified with a concrete next action.
- Forbidden claims: accepted baseline replacement, promotion, stable mismatch reduction, global generator improvement, or acceptance of unrelated semantic drift.
- Output-affecting: yes, if candidate generation writes generated project artifacts; default generator behavior must remain unchanged unless a stop/split condition creates an implementation change.
- Visual Diff Hard Gate: required
- Stop/split conditions: stop if candidate isolation requires business-code changes, accepted baseline writes, provider refresh credentials, unrelated capability drift, dependency instability, or high-impact `unclassified` findings.

## Goals

- Produce or explicitly fail to produce a candidate that is both Font Metrics-scoped and dependency-deterministic.
- Record exact candidate artifact paths, commands, and evidence needed by a later baseline-sync decision.
- Keep accepted baselines and promotion state unchanged.
- Classify all generated-source and dependency drift relevant to candidate eligibility.

## Non-Goals

- Do not update accepted baselines or accepted evidence.
- Do not promote Font Metrics or claim stable mismatch reduction.
- Do not implement broad generator rewrites or unrelated capabilities.
- Do not use Responsive Constraints, Layout Stack, or current-generator semantic drift as implicit Font Metrics baseline authority.

## Proposed Change

Create a governed baseline-sync pre-candidate flow for Font Metrics after dependency determinism. The change must isolate Font Metrics output from unrelated generator evolution, generate deterministic candidate artifacts, capture visual diff and source/dependency evidence, and decide whether the candidate is eligible to be used by a later baseline-sync change.

## Capabilities

### New Capabilities

- None.

### Modified Capabilities

- `project-generator-font-metrics-fallback`: require deterministic Font Metrics-only candidate evidence before Font Metrics baseline-sync can proceed after dependency determinism.

## Minimum Slice Rationale

- Why this is the smallest safe change: it only creates candidate evidence and eligibility classification needed to unblock baseline-sync; it does not update accepted artifacts or promote behavior.
- Why broader work is deferred: accepted baseline replacement, promotion, holdout, and unrelated generator cleanup require separate authority and evidence gates.
- What would make this change stop, split, or be re-scoped: inability to isolate Font Metrics-only output, dependency drift outside the deterministic policy, missing visual evidence, provider credential requirements, or unrelated semantic source drift.

## Affected Projects

- Project: `project-generator`
- Reason: the candidate concerns generator output and Font Metrics capability evidence.
- Boundary impact: generated candidate artifacts and evidence may be produced; `packages/project-generator/**` business code must not change unless the change stops and splits into an implementation change.

## Success Criteria

- The change records a deterministic Font Metrics-only candidate or a classified blocker with a concrete next change.
- Visual Diff Hard Gate evidence is present for any output-affecting candidate run.
- Generated-source drift is classified as Font Metrics-only, metadata/path drift, dependency lock drift, semantic unrelated drift, or `unclassified`.
- Dependency declarations are exact and deterministic under the generated runtime dependency policy.
- No accepted baseline, promotion, or stable mismatch-reduction claim is made.

## Issue Analysis Governance

- Required: yes
- Reason: this change exists because a non-trivial baseline-sync gate was blocked by evidence sufficiency, generated-source drift, dependency determinism, and claim-boundary concerns.
- Problem Type: Baseline Drift, Evidence Gap, Generated-Source Drift, Workflow Routing Gate.
- Affected Gate: Baseline Sync Gate, Generated Source Drift Gate, Dependency Determinism Gate, Visual Diff Hard Gate, Promotion Gate.
- Allowed Claims: candidate eligibility was established or blocked with classified reasons.
- Forbidden Claims: Font Metrics baseline accepted, Font Metrics promoted, stable mismatch reduction proven, accepted baseline replaced, or global generator improvement proven.

## Visual Diff Hard Gate

- Required: yes
- Reason: candidate generation is output-affecting and may be cited by a later baseline-sync decision.
- Required evidence when `yes`: generated project artifacts, browser render evidence, target and generated screenshots, visual diff or mismatch report, threshold, viewport, command, timestamp, and artifact paths.
- Blocking rule: skipped, pending, blocked, unavailable, deferred, or follow-up visual diff evidence blocks handoff completion, ready-to-archive, candidate-ready claims, and any future baseline-sync use.

## Drift Expectations

- Architecture docs expected to change: none unless candidate isolation reveals durable lifecycle changes.
- OpenSpec specs expected to change: `project-generator-font-metrics-fallback` delta adds deterministic Font Metrics-only candidate requirement.
- Agent required reads expected to change: none expected.
- Evidence or baseline expected to change: candidate-scoped generated artifacts and GSD evidence may change; accepted baselines must not change in this change.

## Open Questions

- None.
