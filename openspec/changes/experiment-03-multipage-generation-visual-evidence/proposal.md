# Proposal: experiment-03-multipage-generation-visual-evidence

## Why

Experiment 03 has completed Synkra source preparation and Design IR/source-consumption readiness, but the project still has not generated Synkra multi-page output or proven generated browser evidence against the configured page × viewport visual targets. Without a generation-and-visual-evidence change, Experiment 03 remains a prepared input benchmark rather than a delivery benchmark.

## What Changes

This change introduces the first output-affecting Experiment 03 generation/evidence slice. It must generate Synkra multi-page output from the archived source and Design IR evidence, build and render the generated project, capture screenshots, and record visual diff evidence for every configured page/viewport target. Because this is output-affecting, Visual Diff Hard Gate is required before handoff completion or archive.

## Problem

Experiment 03 currently stops at source and Design IR evidence. The system cannot evaluate Synkra multi-page generation quality, route coverage, responsive behavior, or Design System reuse until generated output exists and is compared against the configured desktop/mobile Figma targets.

## Change Classification

- Risk level: high
- Change type: mixed implementation + workflow + verification
- Minimum loop applicability: Characterize archived Experiment 03 source/Design IR evidence and current generation behavior; Select the smallest multi-page generation/evidence slice; Contract generated output, route, screenshot, visual diff, and claim boundaries; Compile the Experiment 03 output workflow; Prove with build, browser render, screenshots, visual diffs, source drift classification, and Visual Diff Hard Gate evidence.

## Affected Foundations

- Layered problem space plus `unclassified`: required; generation failures, unsupported Design IR facts, and visual residuals must be attributed or recorded as `unclassified` instead of hidden.
- Authoritative Design IR contract: required; generation must consume the archived Experiment 03 Design IR/source-consumption evidence and must not reinterpret raw Figma source as a second source of truth.
- Deterministic generator compilation seam: required; generated output must be reproducible from Design IR and workflow inputs without hand-edited generated business code.
- Visual evidence and regression acceptance: required; every configured page/viewport target needs generated project artifacts, browser render evidence, target screenshot, generated screenshot, visual diff/mismatch report, threshold, viewport, command, timestamp, and result.

## Decision Context

- Applies to generator capability governance: yes
- Source decision change: Experiment 03 advances from Design IR source-consumption readiness to first multi-page generated-output evidence.
- Decision status: selected
- Candidate capability: Experiment 03 multi-page generation evidence slice, not a promotion candidate.
- Problem-space category: multi-page routing, responsive viewport coverage, Design System reuse evidence, generated-output visual verification.
- Open `unclassified` findings: any unsupported Design IR fact, section/component mapping gap, route mismatch, responsive behavior gap, visual residual attribution gap, or generated-source drift must be recorded as `unclassified` or blocker before completion.
- Evidence consumed: archived source preparation report, archived Design IR/source-consumption evidence, Experiment 03 spec, configured visualAcceptance targets, generated-runtime dependency determinism policy, Visual Diff Hard Gate policy.
- Allowed implementation claim: Experiment 03 generated-output evidence exists only for page/viewport targets whose build, browser render, screenshot, and visual diff gates are recorded and passing or explicitly blocked.
- Forbidden implementation claim: stable mismatch reduction, accepted baseline replacement, generator promotion, global generator improvement, or Experiment 03 final acceptance.
- Promotion evidence required: not-applicable for this change; promotion remains a separate future change.

## Generator Capability Work Mode

- Mode: implementation-iteration
- Why this mode: this change is output-affecting and may require bounded generator/workflow changes to produce Experiment 03 multi-page generated output, but it does not evaluate promotion readiness or update accepted baselines.
- Why other modes are excluded: promotion-readiness would only evaluate archived evidence; baseline-sync would update accepted baselines; discovery-probe would isolate candidate ranking rather than implement Experiment 03 output evidence.
- Allowed actions: add or adjust Experiment 03 generation workflow seams, consume existing Design IR/source artifacts, generate scoped Experiment 03 output, build/run generated project, capture screenshots, compute visual diffs, classify generated-source drift, and record evidence.
- Forbidden actions: hand-edit generated business pages as the solution, update accepted baselines, claim stable mismatch reduction, claim generator promotion, bypass Visual Diff Hard Gate, or substitute source screenshots for generated browser output.
- Required evidence gates: source preparation reuse, Design IR source-consumption reuse, generated project artifacts, dependency determinism, build success, browser render success, target and generated screenshots, visual diff/mismatch reports for every configured page/viewport, source drift classification, OpenSpec validation, Agent Fabric checks, and scope checks.
- Allowed claims: bounded Experiment 03 multi-page generation/evidence workflow completion for covered targets when all required gates pass.
- Forbidden claims: stable mismatch reduction, accepted baseline replacement, generator promotion, global generator improvement, or final Experiment 03 acceptance.
- Output-affecting: yes
- Visual Diff Hard Gate: required
- Stop/split conditions: split if the generator needs a broad layout compiler rewrite, if a capability promotion decision is needed, if accepted baseline replacement is requested, if visual evidence is missing or blocked, or if user/provider credentials are required.

## Goals

- Generate a runnable Synkra multi-page output project from prepared Experiment 03 source/Design IR artifacts.
- Cover all configured Experiment 03 routes and desktop/mobile visual targets.
- Record build, browser render, target screenshot, generated screenshot, visual diff/mismatch report, threshold, viewport, command, timestamp, and result per page/viewport.
- Record generated-source drift classification and Design System/reuse evidence without promoting a generator capability.
- Fail closed when required evidence is missing, stale, blocked, or above threshold.

## Non-Goals

- Do not update accepted baselines.
- Do not claim stable mismatch reduction or global generator improvement.
- Do not promote Font Metrics, Responsive Constraints, Layout Stack, or any Experiment 03-specific generator behavior.
- Do not rewrite the broad layout compiler or build a complete Design System compiler unless split into a separate approved change.
- Do not use hand-edited generated business code as the source of completion.

## Proposed Change

Add a governed Experiment 03 generation/evidence workflow that consumes the existing Experiment 03 contract and prepared artifacts, emits scoped generated project artifacts, runs browser verification for configured page/viewport targets, and writes machine-readable evidence reports. The workflow must keep generation completion, visual safety, baseline replacement, mismatch improvement, and promotion as separate claims.

## Capabilities

### New Capabilities

- None.

### Modified Capabilities

- `experiment-03-synkra-design-system-multipage`: adds the generated-output and Visual Diff Hard Gate evidence contract for Experiment 03 multi-page generation.

## Minimum Slice Rationale

- Why this is the smallest safe change: Experiment 03 cannot progress without a first generated-output evidence loop, but the slice is limited to configured Synkra routes/viewports and evidence recording.
- Why broader work is deferred: mismatch optimization, baseline replacement, promotion, and broad generator architecture changes require evidence from this first output loop.
- What would make this change stop, split, or be re-scoped: missing source/Design IR artifacts, inability to generate a runnable project, unavailable browser/visual diff evidence, visual target ambiguity, or need for broad project-generator rewrite.

## Affected Projects

- Project: `delivery-runner`
- Reason: likely orchestration for Experiment 03 end-to-end generation/evidence workflow.
- Boundary impact: may add Experiment 03 workflow integration while preserving existing Experiment 01/02 behavior.

- Project: `project-generator`
- Reason: may need bounded multi-page output support or adapter seams to generate Synkra routes from Design IR.
- Boundary impact: output-affecting changes require Visual Diff Hard Gate and must use focused modules instead of expanding `index.ts` when package TypeScript changes are needed.

- Project: `verification-loop`
- Reason: may need to run/capture visual evidence for a page × viewport matrix.
- Boundary impact: should reuse existing visual comparison mechanisms where possible and keep reports deterministic.

## Success Criteria

- `npm run workflow:experiment-03:reuse-source` passes.
- `npm run workflow:experiment-03:consume-source` passes.
- Experiment 03 generation command exists and produces a runnable multi-page generated project.
- Every configured page/viewport has build/render/screenshot/visual diff evidence or an explicit blocker.
- Visual Diff Hard Gate passes before handoff completion; missing/skipped/deferred visual evidence blocks completion.
- No accepted baselines are updated.
- No stable mismatch reduction, generator promotion, or global generator improvement claim is made.

## Issue Analysis Governance

- Required: yes
- Reason: this output-affecting change directly affects visual evidence sufficiency, archive gates, generator claims, baseline boundaries, and workflow routing.
- Problem Type: Evidence Gap + Output Gate + Workflow Routing Gate.
- Affected Gate: Visual Diff Hard Gate, Archive Gate, Generated Source Drift Gate, Baseline Sync Gate, Promotion Gate.
- Allowed Claims: bounded Experiment 03 multi-page generated-output evidence exists when all gates pass.
- Forbidden Claims: stable mismatch reduction, accepted baseline replacement, generator promotion, global generator improvement, or final Experiment 03 acceptance.

## Visual Diff Hard Gate

- Required: yes
- Reason: this change generates browser page output and records visual-fidelity evidence for Experiment 03 page/viewport targets.
- Required evidence when `yes`: generated project artifacts, browser render evidence, target screenshot, generated screenshot, visual diff or mismatch report, threshold, viewport, command, timestamp, and artifact paths for each configured target.
- Blocking rule: skipped, pending, blocked, unavailable, deferred, missing, stale, or above-threshold visual diff evidence blocks handoff completion, ready-to-archive, capability completion, promotion, and mismatch-improvement claims.

## Drift Expectations

- Architecture docs expected to change: only if implementation reveals a durable Experiment 03 generation or Visual Diff Hard Gate contract gap.
- OpenSpec specs expected to change: yes, update Experiment 03 spec with generated-output evidence requirements.
- Agent required reads expected to change: no unless workflow routing changes.
- Evidence or baseline expected to change: generated project and visual evidence may be written under ignored Experiment 03 artifacts; accepted baselines must not change.

## Open Questions

- Can existing project-generator support Synkra multi-page output without a broad layout/compiler rewrite?
- Should first generated output target all 14 configured page/viewport targets in one run, or fail closed with explicit blockers for unsupported routes/viewports?
- Which existing visual comparison command should be reused for the Experiment 03 page × viewport matrix?
