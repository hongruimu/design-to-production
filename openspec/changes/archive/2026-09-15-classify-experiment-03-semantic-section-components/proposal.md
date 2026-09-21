# Proposal: classify-experiment-03-semantic-section-components

## Problem

Experiment 03 has a valid configured visual pass, but the result is dominated by rasterized `visual-region fallback`: 103 of 110 measured sections are fallback-backed. The newly archived semantic code generation acceptance gate makes this unacceptable as proof of real design-to-production code generation.

The next safe implementation must start upstream in `design-understanding`: classify high-value Synkra sections and component-like groups into explicit Design IR facts so future generator work can compile real DOM/CSS/component structure instead of relying on screenshot-like fallback.

## Change Classification

- Risk level: medium
- Change type: implementation | verification
- Minimum loop applicability: Characterize fallback-heavy Experiment 03 evidence and missing semantic facts; Select the smallest source-understanding-first classification slice; Contract Design IR semantic/component facts and metric reporting; Compile bounded `packages/design-understanding/**` behavior behind focused modules; Prove with Design IR evidence, semantic coverage metrics, generated workflow evidence, Visual Diff Gate, Raster Fallback Budget evidence, protected-scope checks, and architecture drift checks.

## Affected Foundations

- Layered problem space plus `unclassified`: classifies sections/components only where evidence supports it and keeps uncertain regions visible as `unclassified`.
- Authoritative Design IR contract: adds explicit semantic facts, provenance, confidence, and ambiguity before downstream generator compilation.
- Deterministic generator compilation seam: preserves `project-generator` behavior unless a later change compiles the new Design IR facts; any generated-output change must remain attributable to upstream Design IR changes.
- Visual evidence and regression acceptance: must measure semantic coverage and fallback ratio alongside visual diff; visual pass alone cannot prove success.

## Decision Context

- Applies to generator capability governance: yes
- Source decision change: post-pass assessment selected `split-upstream-downstream`; semantic gate requires source-understanding-first work before downstream generator compilation.
- Decision status: selected
- Candidate capability: Experiment 03 semantic section/component classification.
- Problem-space category: content and semantics; component recognition; page-template inference; asset-vs-raster distinction; layout composition; `unclassified` when source evidence is insufficient.
- Open `unclassified` findings: fallback-backed sections whose component semantics cannot be inferred from source artifacts remain `unclassified` and do not count as semantic success.
- Evidence consumed: `SEMANTIC_CODE_GENERATION_GATE.md`, `POST_PASS_FALLBACK_RELIANCE.md`, Experiment 03 Design IR/source artifacts, and final visual evidence.
- Allowed implementation claim: bounded source-understanding classification implemented for configured Experiment 03 evidence with measured semantic-coverage movement.
- Forbidden implementation claim: generator promotion, accepted baseline replacement, stable mismatch reduction, final broad Experiment 03 acceptance, global generator improvement, or semantic acceptance if fallback budget/semantic coverage gates fail.
- Promotion evidence required: later promotion-readiness with cross-experiment/holdout evidence, Visual Diff Gate, Semantic Coverage Gate, Raster Fallback Budget, source-drift classification, and explicit promotion decision.

## Generator Capability Work Mode

- Mode: implementation-iteration
- Why this mode: the change implements bounded source-understanding behavior that may affect Design IR and generated output evidence, but does not promote or baseline-sync any capability.
- Why other modes are excluded: promotion-readiness would only evaluate evidence; baseline-sync would mutate accepted artifacts; discovery-probe would produce isolated ranking evidence rather than default source-understanding behavior.
- Allowed actions: modify focused files under `packages/design-understanding/**`; add or update tests/evidence; regenerate Experiment 03 Design IR and generated visual evidence only through approved workflows; update phase evidence and docs.
- Forbidden actions: modify `packages/project-generator/**` unless this change is explicitly split; update accepted baselines; change visual thresholds; hand-edit generated app code; treat raster fallback as semantic success; claim promotion or stable mismatch reduction.
- Required evidence gates: Design IR semantic coverage report, section/component classification evidence, `unclassified` findings, asset-vs-raster classification, fallback ratio/budget report, Visual Diff Gate for affected Experiment 03 targets, generated-source/protected-scope review, and architecture drift check.
- Allowed claims: bounded semantic classification exists and coverage movement is measured for configured Experiment 03 artifacts.
- Forbidden claims: promotion, accepted baseline replacement, stable mismatch reduction, global generator improvement, final broad Experiment 03 acceptance, or semantic success unless gates pass.
- Output-affecting: yes
- Visual Diff Hard Gate: required for generated Experiment 03 outputs after implementation.
- Stop/split conditions: stop if implementation requires `packages/project-generator/**`, if Design IR lacks sufficient source evidence, if fallback ratio cannot be measured, if high-impact `unclassified` findings dominate, or if provider credentials/user commands are needed.

## Goals

- Classify a bounded set of high-value Experiment 03 sections/component-like regions into explicit Design IR semantic facts.
- Emit provenance, confidence, ambiguity, and `unclassified` findings for classified and unresolved regions.
- Measure section semantic coverage, text DOM coverage readiness, component recognition coverage, asset-vs-raster classification, and visual-region fallback ratio.
- Preserve visual-region fallback only as degraded behavior, not semantic success.
- Prove the implementation does not bypass Visual Diff Gate or semantic acceptance gate boundaries.

## Non-Goals

- Do not implement downstream `packages/project-generator/**` compilation of new semantic facts in this change.
- Do not update accepted baselines, accepted screenshots, accepted generated source, visual thresholds, or provider artifacts.
- Do not claim stable mismatch reduction, generator promotion, final broad Experiment 03 acceptance, or global generator improvement.
- Do not hard-code behavior by experiment id, file key, source node id, or page route except as provenance/evidence selection.

## Proposed Change

Implement a bounded `design-understanding` classification seam for Experiment 03 source artifacts. The seam should identify high-value semantic section/component facts such as section role, component kind, text hierarchy, action/button labels, asset references, repeat/list group relationships, layout group intent, provenance, confidence, and ambiguity. It should emit evidence and Design IR fields that future generator work can consume, while leaving fallback-heavy or unsupported regions explicitly degraded or `unclassified`.

## Capabilities

### New Capabilities

- None.

### Modified Capabilities

- `figma-to-design-ir-generation-quality`: add semantic section/component classification requirements and evidence metrics for Experiment 03 source-understanding output.

## Minimum Slice Rationale

- Why this is the smallest safe change: source-understanding owns missing semantic facts, and `project-generator` should not infer semantics from fallback images.
- Why broader work is deferred: downstream generator compilation, baseline sync, promotion, and cross-experiment generalization each require separate changes and evidence.
- What would make this change stop, split, or be re-scoped: need for `project-generator` modifications, insufficient source evidence, inability to measure fallback/semantic coverage, or high-impact `unclassified` findings without a follow-up path.

## Affected Projects

- Project: `design-understanding`
- Reason: source-understanding owns semantic/component inference into Design IR.
- Boundary impact: write scope is `packages/design-understanding/**`; `packages/project-generator/**` and other packages remain protected unless split into a later change.

## Success Criteria

- Design IR evidence records semantic section/component facts for a bounded set of high-value Experiment 03 regions.
- Coverage evidence reports section semantic coverage, component recognition coverage, text DOM readiness, asset-vs-raster classification, fallback ratio/budget status, and `unclassified` findings.
- Any generated output evidence satisfies Visual Diff Gate and records whether fallback reliance improved, stayed neutral, or remains blocked.
- No accepted baselines, thresholds, provider artifacts, or downstream generator behavior are changed.
- Validation, tests, Agent Fabric checks, protected-scope checks, and architecture drift checks pass.

## Issue Analysis Governance

- Required: yes
- Reason: this change affects evidence sufficiency, semantic acceptance gates, fallback reliance, and next capability routing.
- Problem Type: Acceptance Gap; Evidence Gap; Implementation Gap; Architecture Drift if boundaries are crossed
- Affected Gate: Semantic Coverage Gate; Raster Fallback Budget; Visual Diff Hard Gate; Capability Effect Gate; Workflow Routing Gate
- Allowed Claims: bounded source-understanding semantic classification implemented and measured.
- Forbidden Claims: promotion, baseline replacement, stable mismatch reduction, final broad Experiment 03 acceptance, global generator improvement.

## Visual Diff Hard Gate

- Required: yes
- Reason: Design IR changes can affect generated Experiment 03 output through existing workflow generation.
- Required evidence when `yes`: generated project artifacts, browser render evidence, target and generated screenshots, visual diff or mismatch report, threshold, viewport, command, timestamp, and artifact paths for affected configured targets.
- Blocking rule: skipped, pending, blocked, unavailable, deferred, or follow-up visual diff evidence blocks handoff completion, ready-to-archive, capability completion, promotion, and mismatch-improvement claims.

## Drift Expectations

- Architecture docs expected to change: possibly `docs/architecture/design-understanding.md` if a stable semantic classification seam is added.
- OpenSpec specs expected to change: `figma-to-design-ir-generation-quality` delta spec.
- Agent required reads expected to change: no initial expected change.
- Evidence or baseline expected to change: phase-scoped Design IR/semantic coverage evidence and regenerated Experiment 03 candidate evidence only; no accepted baseline changes.

## Open Questions

- None blocking. Exact high-value section list may be selected during planning from existing Experiment 03 evidence, but the implementation must remain bounded and source-evidence-driven.
