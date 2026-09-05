# Proposal: implement-responsive-constraints-generator-capability

## Problem

The first governed capability discovery probe batch selected `responsive-constraints` as the next implementation candidate because the remaining post-Font-Metrics evidence is tied to mobile/generalization behavior rather than typography alone. That decision is currently only a selection input: `project-generator` does not yet expose a durable Responsive Constraints seam, and the probe results cannot be used as promotion, accepted baseline replacement, or stable mismatch-reduction proof.

## Change Classification

- Risk level: medium
- Change type: implementation
- Minimum loop applicability: Characterize the responsive problem-space from archived probe evidence, Select the bounded `responsive-constraints` slice, Contract the Design IR input and generator output behavior, Compile through a deterministic project-generator seam, and Prove with fresh generated output, browser rendering, visual diff, source drift classification, and claim boundaries.

## Affected Foundations

- Layered problem space plus `unclassified`: uses problem-space category 6, Responsive behavior, while requiring unresolved or unsupported responsive intent to remain `unclassified` instead of being forced into the capability.
- Authoritative Design IR contract: consumes only explicit or provenance-backed responsive/container facts from Design IR; missing responsive intent must be recorded as degraded or unsupported behavior.
- Deterministic generator compilation seam: introduces a narrow `project-generator` seam for responsive constraints without experiment-specific branches or hand-edited generated projects.
- Visual evidence and regression acceptance: requires fresh browser render and visual diff evidence before completion; probe evidence only justifies implementation selection.

## Decision Context

- Applies to generator capability governance: yes
- Source decision change: `run-first-governed-capability-discovery-probe-batch` selected `responsive-constraints` for implementation after comparing Typography, Layout, and Responsive governed probes.
- Decision status: selected
- Candidate capability: `responsive-constraints`
- Problem-space category: 6, Responsive behavior, with dependencies on category 4, Geometry and constraints, when container bounds or min/max constraints affect breakpoints.
- Open `unclassified` findings: any mismatch lacking explicit responsive attribution, source drift classification, or Design IR responsive facts must remain `unclassified` and block promotion claims.
- Evidence consumed: archived probe batch report, responsive probe report, visual/source probe evidence, architecture roadmap, and generator capability review documents.
- Allowed implementation claim: `project-generator` has an implemented Responsive Constraints seam within the verified evidence scope.
- Forbidden implementation claim: the probe or this implementation alone proves stable mismatch reduction, baseline replacement, global generator improvement, or promoted default behavior.
- Promotion evidence required: regression and holdout evidence, stable baseline-sync decision, visual delta against accepted baselines, source drift classification, architecture drift check, and explicit promotion review.

## Goals

- Implement a narrow Responsive Constraints capability in `packages/project-generator/**` that compiles responsive/container facts into deterministic generated output.
- Preserve existing generator behavior outside supported responsive facts and record degraded behavior when facts are missing or ambiguous.
- Produce fresh visual diff and browser evidence proving the implementation is safe for the covered scenario before handoff completion.
- Keep selection, implementation, promotion, and baseline replacement as separate claim states.

## Non-Goals

- Do not promote Responsive Constraints as stable default generator behavior.
- Do not update accepted baselines or treat probe output as accepted evidence.
- Do not claim stable mismatch reduction or broad generalization from a single implementation slice.
- Do not rewrite Layout Stack, Typography, asset handling, Design IR extraction, or verification-loop internals unless a blocker proves the work must split.
- Do not hand-edit generated projects as the implementation.

## Proposed Change

Add a deterministic `project-generator` Responsive Constraints seam that maps explicit Design IR responsive/container facts to generated framework output, including breakpoint-aware container sizing, wrapping, ordering, visibility, and degraded fallback reporting where supported. The change must use archived probe evidence only to justify candidate selection, then produce fresh implementation evidence before completion.

## Capabilities

### New Capabilities

- `project-generator-responsive-constraints`: defines the input contract, deterministic compilation seam, degraded fallback behavior, attribution, and evidence gates for Responsive Constraints.

### Modified Capabilities

- None.

## Minimum Slice Rationale

- Why this is the smallest safe change: it implements one selected generator capability behind a narrow seam and requires visual/source evidence before any completion claim.
- Why broader work is deferred: promotion, accepted baseline replacement, multi-capability layout rewrites, and Design IR schema expansion require separate evidence and governance decisions.
- What would make this change stop, split, or be re-scoped: missing responsive facts, source drift that is unrelated or `unclassified`, required changes outside `packages/project-generator/**`, visual evidence that cannot be captured, or effects that cannot be attributed to Responsive Constraints.

## Affected Projects

- Project: `project-generator`
- Reason: the capability changes how generated page output can respond to viewport/container conditions.
- Boundary impact: implementation should stay in `packages/project-generator/**`; if upstream Design IR facts or verification tooling are insufficient, stop and split rather than crossing protected scopes.

## Success Criteria

- Responsive Constraints has an explicit generator seam with focused modules rather than new bulk logic in `index.ts`.
- Supported Design IR responsive/container facts compile deterministically without experiment id, file key, node id, page name, or benchmark-specific branching.
- Missing or ambiguous responsive facts produce recorded degraded behavior or `unclassified` attribution rather than hidden inference.
- Fresh generated project artifacts, browser render evidence, target/generated screenshots, visual diff report, threshold, viewport, command, timestamp, and source drift classification are recorded.
- Completion claims are limited to implemented-and-evidence-covered Responsive Constraints behavior; promotion, baseline replacement, and stable mismatch-reduction claims remain forbidden.

## Issue Analysis Governance

- Required: yes
- Reason: this change affects generator capability claims, Visual Diff Hard Gate, source drift, promotion boundaries, and evidence sufficiency.
- Problem Type: Capability Effect Attribution, Evidence Gap, Promotion Gate, Source Drift, Gate Bypass Risk.
- Affected Gate: Visual Diff Hard Gate, Safety Gate, Delta Gate, Capability Effect Gate, Baseline Sync Gate, Promotion Gate.
- Allowed Claims: Responsive Constraints is selected for implementation; after verification, the seam may be claimed implemented only for the covered evidence scope.
- Forbidden Claims: stable mismatch reduction, capability promotion, accepted baseline replacement, global generator improvement, or proof based on probe evidence alone.

## Visual Diff Hard Gate

- Required: yes
- Reason: this is an output-affecting `packages/project-generator/**` change and a generator capability implementation.
- Required evidence when `yes`: generated project artifacts, browser render evidence, target and generated screenshots, visual diff or mismatch report, threshold, viewport, command, timestamp, and artifact paths.
- Blocking rule: skipped, pending, blocked, unavailable, deferred, or follow-up visual diff evidence blocks handoff completion, ready-to-archive, capability completion, promotion, and mismatch-improvement claims.

## Drift Expectations

- Architecture docs expected to change: none unless implementation reveals a durable architecture constraint or a changed capability lifecycle rule.
- OpenSpec specs expected to change: add `project-generator-responsive-constraints`.
- Agent required reads expected to change: none.
- Evidence or baseline expected to change: fresh implementation evidence under phase/change-scoped paths is expected; accepted baselines must not change in this change.

## Open Questions

- None blocking for initialization; implementation must stop and split if Design IR lacks the responsive facts needed to compile the seam deterministically.
