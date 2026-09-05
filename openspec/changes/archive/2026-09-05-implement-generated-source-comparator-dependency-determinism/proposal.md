# Proposal: implement-generated-source-comparator-dependency-determinism

## Why

The previous `classify-generated-source-drift-for-candidate-gates` change made candidate gates consume generated-source drift classifications safely, but it still depends on upstream drift evidence being provided correctly. That leaves a system gap: candidate completion can be governed, but the project does not yet have a deterministic generated-source comparator that produces the per-file drift inventory and dependency-determinism evidence needed by those gates.

Without this seam, future generator capability work can still stall or rely on manual source-drift explanations, especially when a candidate has passing visual evidence but strict generated-source hashes differ. The next safe step is to make drift evidence production deterministic before selecting or promoting another output-affecting generator capability.

## What Changes

- Add a delivery-runner generated-source comparator that compares accepted and candidate generated-source trees and writes machine-readable drift inventory.
- Add deterministic drift classification for metadata/path drift, dependency drift, format-only drift, and unclassified fallback.
- Add dependency-determinism checks that distinguish dependency metadata/lock drift from runtime dependency semantic drift.
- Wire comparator output into candidate evaluation as the preferred generated-source drift evidence source.
- Preserve strict baseline replay, Visual Diff Hard Gate, baseline replacement, promotion, and mismatch-improvement boundaries.

## Problem

The system can now classify generated-source drift once a report exists, but it lacks a deterministic mechanism to create that report from actual accepted and candidate generated-source trees. As a result, future changes may still depend on hand-authored classifications, may under-specify dependency lock drift, or may fail to provide enough evidence to safely decide whether a candidate implementation can complete.

## Change Classification

- Risk level: medium
- Change type: implementation + verification + contract
- Minimum loop applicability: Characterize source tree/hash inputs; Select the smallest comparator/dependency seam; Contract drift inventory and classification output; Compile delivery-runner modules only; Prove with unit tests, fixture comparisons, clean-checkout, OpenSpec, Agent Fabric, and no output-affecting generator changes.

## Affected Foundations

- Layered problem space plus `unclassified`: strengthens `unclassified` as the default for source differences that cannot be deterministically classified.
- Authoritative Design IR contract: no Design IR behavior changes; comparator may only classify generated-source artifacts after generation.
- Deterministic generator compilation seam: does not change generator output, but provides deterministic evidence around generated-source differences caused by future generator seams.
- Visual evidence and regression acceptance: preserves Visual Diff Hard Gate; comparator evidence cannot substitute for visual evidence.

## Decision Context

- Applies to generator capability governance: yes
- Source decision change: creates deterministic evidence production for generated-source drift consumed by candidate gates.
- Decision status: selected
- Candidate capability: generated-source comparator and dependency determinism
- Problem-space category: generated-source drift, dependency determinism, evidence sufficiency, baseline sync gate
- Open `unclassified` findings: semantic generated-source drift remains `unclassified` or `semantic-output-drift` unless deterministic rules and evidence prove otherwise.
- Evidence consumed: archived generated-source drift gate policy, generated-source normalization spec, roadmap item for comparator/dependency determinism, prior Responsive Constraints source drift issue.
- Allowed implementation claim: delivery-runner can produce and consume deterministic generated-source drift evidence for candidate gates.
- Forbidden implementation claim: no stable mismatch reduction, capability promotion, accepted baseline replacement, or global generator improvement.
- Promotion evidence required: out of scope; later promotion requires visual delta, capability-effect, holdout/regression evidence, baseline-sync decision, and architecture drift check.

## Goals

- Produce deterministic file-level generated-source drift inventory from accepted and candidate generated-source trees.
- Classify drift into known non-blocking classes only when deterministic evidence supports the class.
- Treat dependency drift as non-blocking only when dependency determinism checks prove runtime dependency semantics did not change.
- Default unknown, semantic, missing, or under-evidenced drift to blocking.
- Feed comparator output into candidate evaluation without relying on hand-written drift records.
- Preserve existing strict baseline replay and baseline replacement protections.

## Non-Goals

- Do not modify the project-generator package or generated page output.
- Do not update accepted baselines, screenshots, or generated-source evidence.
- Do not promote Responsive Constraints, Layout Stack, Typography, or any other generator capability.
- Do not claim mismatch reduction or global generator improvement.
- Do not build a full semantic code analyzer; unknown semantic risk must remain blocking or `unclassified`.

## Proposed Change

Implement a focused delivery-runner comparator seam that can compare generated-source directories, normalize known non-rendering metadata/path and format-only differences, inspect dependency manifests/lockfiles, and emit a generated-source drift report compatible with the candidate gate policy. Candidate evaluation should prefer this report when available, while continuing to fail closed when comparator evidence is missing or incomplete.

## Capabilities

### New Capabilities

- None.

### Modified Capabilities

- `generated-source-drift-normalization`: add deterministic comparator output, dependency determinism, and candidate evaluation consumption requirements.

## Minimum Slice Rationale

- Why this is the smallest safe change: it only creates the evidence-production seam required by the already-archived candidate gate policy.
- Why broader work is deferred: generator capability implementation, baseline replacement, visual improvement claims, and promotion require separate output-affecting changes and evidence.
- What would make this change stop, split, or be re-scoped: if dependency drift cannot be classified deterministically, the dependency portion must remain blocking and split to a dependency tooling follow-up.

## Affected Projects

- Project: `delivery-runner`
- Reason: owns candidate evidence reports, baseline comparison reports, and workflow gate evaluation.
- Boundary impact: implementation should stay under `packages/delivery-runner/**`, docs, OpenSpec, and GSD artifacts; no project-generator package changes.

## Success Criteria

- Comparator produces a machine-readable generated-source drift report with compared roots, file inventory, changed/added/removed files, class, evidence, owner, blocking status, allowed claims, and forbidden claims.
- Candidate evaluation consumes comparator output and fails closed when generated-source hashes differ but comparator evidence is missing or blocking.
- Dependency drift is non-blocking only when declared runtime dependencies and deterministic lock evidence satisfy the policy.
- Tests cover metadata/path, format-only, dependency-only, expected capability, semantic, unclassified, missing report, and missing per-item evidence cases.
- Strict `archive-check` replay still fails generated-source hash mismatch regardless of comparator non-blocking classification.
- Visual Diff Hard Gate remains mandatory for output-affecting drift.

## Issue Analysis Governance

- Applies: yes
- Reason: this change addresses a non-trivial evidence/gate gap affecting candidate completion, baseline sync, promotion, and future capability selection.
- Problem Type: Evidence Gap, Workflow Gap, Baseline Drift, Acceptance Gap
- Affected Gate: Candidate Implementation Gate, Generated-Source Baseline Gate, Baseline Sync Gate, Visual Diff Hard Gate, Promotion Gate, Workflow Routing Gate
- Allowed Claims: deterministic generated-source comparator evidence can support candidate gate decisions within verified scope.
- Forbidden Claims: comparator output alone cannot prove mismatch reduction, accepted baseline replacement, capability promotion, or global generator improvement.

## Visual Diff Hard Gate

- Required: no
- Reason: this change is a delivery-runner evidence/comparator change and must not modify generated page output. Future output-affecting generator changes that use comparator evidence still require Visual Diff Hard Gate evidence.
- Required evidence when `yes`: N/A.
- Blocking rule: comparator output cannot substitute for browser render evidence, screenshots, visual diff or mismatch report, threshold, viewport, command, timestamp, and passing result when generated output can change.

## Drift Expectations

- Architecture docs expected to change: likely `docs/architecture/project-generator-system-roadmap.md` or evidence operations docs if durable comparator workflow semantics need clarification.
- OpenSpec specs expected to change: `generated-source-drift-normalization`.
- Agent required reads expected to change: none expected.
- Evidence or baseline expected to change: no accepted baseline or generated evidence changes; tests may use temporary fixtures only.

## Open Questions

- None blocking. If implementation cannot prove a dependency drift class deterministically, it must classify that drift as blocking and document the follow-up.
