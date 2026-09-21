# Proposal: extract-exp03-fallback-section-text-dom-semantics

## Problem

Experiment 03 has passed its configured visual matrix, but semantic code generation remains blocked because the output is still dominated by source-backed visual-region fallback. The latest selection evidence chose this implementation slice because current semantic metrics remain weak: section semantic coverage is 7/110, text DOM readiness is 0/14, component recognition is 7/49, and fallback reliance is 103/110.

The next safe implementation must therefore improve source-understanding first. It should extract source-backed text hierarchy and action/button-like semantic facts from fallback-backed Experiment 03 sections so later generator work has real Design IR facts to compile. It must not jump into `project-generator`, page generation, baseline updates, or visual mismatch claims.

## Change Classification

- Risk level: medium
- Change type: implementation | verification
- Minimum loop applicability: Characterize the selected semantic gap and current 7/110, 0/14, 7/49, 103/110 baseline; Select the narrow source-understanding extraction seam; Contract Design IR text/action semantic facts and evidence fields; Compile focused `packages/design-understanding/**` changes only; Prove with tests, Experiment 03 source-consumption evidence, semantic coverage movement, protected-scope checks, and Visual Diff Hard Gate non-applicability unless generated output is refreshed.

## Affected Foundations

- Layered problem space plus `unclassified`: converts some fallback-backed sections from generic degraded/unclassified evidence into source-backed text/action semantic facts where source evidence supports it, while preserving unresolved regions as `unclassified`.
- Authoritative Design IR contract: enriches Design IR with text hierarchy and action/button-like facts before downstream generator compilation.
- Deterministic generator compilation seam: does not change `project-generator`; prepares deterministic source-backed facts for a later generator change.
- Visual evidence and regression acceptance: measures semantic coverage movement separately from visual diff and fallback budget; visual pass alone remains insufficient.

## Decision Context

- Applies to generator capability governance: yes
- Source decision change: archived `select-next-semantic-generation-slice-after-exp03-classification`
- Decision status: selected
- Candidate capability: `extract-exp03-fallback-section-text-dom-semantics`
- Problem-space category: semantic coverage; text DOM readiness; component recognition; `unclassified`; source-understanding before generator compilation
- Open `unclassified` findings: 103/110 Experiment 03 sections remain fallback-backed/degraded until source text/action facts are extracted or explicitly preserved as unresolved.
- Evidence consumed: `.planning/phases/select-next-semantic-generation-slice-after-exp03-classification/SEMANTIC_SLICE_SELECTION.md`, `.planning/phases/classify-experiment-03-semantic-section-components/SEMANTIC_CLASSIFICATION_EVIDENCE.md`, Experiment 03 source-consumption artifacts, and `docs/architecture/project-generator-system-roadmap.md`.
- Allowed implementation claim: bounded Experiment 03 fallback-backed section text/action semantic extraction implemented and measured in Design IR/source-consumption evidence.
- Forbidden implementation claim: generator output improvement, stable mismatch reduction, generator promotion, accepted baseline replacement, final broad Experiment 03 acceptance, or global project-generator improvement.
- Promotion evidence required: later promotion-readiness with output evidence, holdout/cross-design evidence, Semantic Coverage Gate, Raster Fallback Budget, Visual Diff Gate if output-affecting, source-drift classification, and explicit promotion decision.

## Generator Capability Work Mode

- Mode: implementation-iteration
- Why this mode: the change implements a bounded source-understanding capability behind focused `design-understanding` seams and measures semantic coverage movement.
- Why other modes are excluded: promotion-readiness already selected the slice; baseline-sync would mutate accepted artifacts; discovery-probe would run isolated experiments instead of implementing the selected default source-understanding behavior.
- Allowed actions: modify focused files under `packages/design-understanding/**`; add tests; refresh Experiment 03 source-consumption/Design IR evidence; update phase evidence and roadmap after implementation.
- Forbidden actions: modify `packages/project-generator/**`; generate pages as part of this change; update accepted baselines, provider artifacts, visual thresholds, screenshots, or generated app code; claim visual mismatch improvement, promotion, baseline replacement, final acceptance, or global generator improvement.
- Required evidence gates: selected capability and problem-space category; text/action semantic extraction tests; Experiment 03 source-consumption evidence; semantic coverage/fallback movement report; `unclassified` findings; protected-scope checks; OpenSpec/Fabric validation; Visual Diff Hard Gate only if generated output is refreshed.
- Allowed claims: bounded source-backed text/action semantic extraction exists and semantic metrics are measured.
- Forbidden claims: generated output improved, stable mismatch reduction, promotion, accepted baseline replacement, final broad Experiment 03 acceptance, global project-generator improvement.
- Output-affecting: no, unless generated output is explicitly refreshed later; default plan must avoid page generation.
- Visual Diff Hard Gate: not-applicable for source-consumption-only implementation; required if generated output is refreshed.
- Stop/split conditions: stop and split before touching `packages/project-generator/**`, generating pages, updating accepted artifacts, changing thresholds, or making mismatch/promotion/baseline/final-acceptance claims.

## Goals

- Extract source-backed text hierarchy facts from selected fallback-backed Experiment 03 sections.
- Extract action/button-like semantic facts from selected fallback-backed Experiment 03 sections.
- Improve Design IR semantic metrics from the current baseline, especially text DOM readiness from 0/14.
- Preserve fallback-backed regions that still lack source evidence as degraded or `unclassified` with reasons.
- Keep generated output unchanged in this change.

## Non-Goals

- Do not modify `packages/project-generator/**`.
- Do not generate pages, browser screenshots, or visual diffs unless the change is explicitly split.
- Do not update accepted baselines, provider artifacts, thresholds, screenshots, generated source, or generated app code.
- Do not claim stable mismatch reduction, promotion, accepted baseline replacement, final broad Experiment 03 acceptance, or global generator improvement.

## Proposed Change

Implement a focused `design-understanding` extraction seam that inspects fallback-backed Experiment 03 section source nodes and recovers source-backed text hierarchy and action/button-like semantics into Design IR. The extraction should be deterministic, provenance-backed, and conservative: only source evidence counts toward semantic coverage, and unresolved regions remain explicitly degraded or `unclassified`.

## Capabilities

### New Capabilities

- None.

### Modified Capabilities

- `figma-to-design-ir-generation-quality`: add source-backed fallback-section text/action semantic extraction requirements and evidence gates.

## Minimum Slice Rationale

- Why this is the smallest safe change: it targets the earliest owner of the dominant semantic gap and stays inside `packages/design-understanding/**`.
- Why broader work is deferred: downstream rendering cannot help until Design IR exposes richer text/action facts; broad layout/component recognition and generator rewrites need later evidence.
- What would make this change stop, split, or be re-scoped: need to change generated output, `project-generator`, provider artifacts, thresholds, accepted baselines, or visual evidence.

## Affected Projects

- Project: `design-understanding`
- Reason: source-backed text/action facts are Design IR source-understanding responsibilities.
- Boundary impact: writes are limited to `packages/design-understanding/**`, tests, Experiment 03 source-consumption evidence, and GSD/OpenSpec artifacts.

## Success Criteria

- Targeted tests prove source-backed text hierarchy and action/button-like extraction for fallback-backed sections.
- Experiment 03 source-consumption evidence shows text DOM readiness improves above 0/14 or records a fail-closed blocker if source evidence is insufficient.
- Semantic coverage/fallback evidence reports section semantic coverage, text DOM readiness, component recognition, fallback reliance, unresolved `unclassified`, allowed claims, and forbidden claims.
- No `packages/project-generator/**`, generated output, accepted baseline, provider artifact, threshold, screenshot, or generated app hand-edit changes occur.
- OpenSpec/Fabric validation passes.

## Issue Analysis Governance

- Required: yes
- Reason: this change affects Semantic Coverage Gate, Raster Fallback Budget, workflow routing, and evidence sufficiency.
- Problem Type: Evidence Gap + Implementation Gap + Workflow Routing Gate
- Affected Gate: Semantic Coverage Gate, Raster Fallback Budget, Visual Diff Hard Gate boundary, Promotion Gate, Baseline Sync Gate
- Allowed Claims: bounded source-understanding extraction implemented and measured.
- Forbidden Claims: generated output improvement, stable mismatch reduction, promotion, accepted baseline replacement, final broad Experiment 03 acceptance, global project-generator improvement.

## Visual Diff Hard Gate

- Required: no
- Reason: this change must not refresh generated page output; it only updates Design IR/source-consumption evidence.
- Required evidence when `yes`: if generated output is refreshed, record generated project artifacts, browser render evidence, target/generated screenshots, visual diff or mismatch report, threshold, viewport, command, timestamp, and artifact paths.
- Blocking rule: skipped, pending, blocked, unavailable, deferred, or follow-up visual diff evidence blocks handoff completion if generated output is refreshed or visual/mismatch claims are made.

## Drift Expectations

- Architecture docs expected to change: possibly `docs/architecture/project-generator-system-roadmap.md` after implementation to record observed semantic metric movement and next safe candidate.
- OpenSpec specs expected to change: `figma-to-design-ir-generation-quality` via delta spec.
- Agent required reads expected to change: no.
- Evidence or baseline expected to change: phase-scoped GSD evidence and Experiment 03 source-consumption Design IR evidence only; no accepted baseline changes.

## Open Questions

- None.
