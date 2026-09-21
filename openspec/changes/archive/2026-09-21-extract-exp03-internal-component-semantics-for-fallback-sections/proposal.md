# Proposal: extract-exp03-internal-component-semantics-for-fallback-sections

## Problem

Experiment 03 has proven that a bounded Text/Action slice can retire 7 desktop-width `visual-region-fallback` regions while preserving visual safety, but the generated output still contains 96 `visual-region-fallback` nodes and the Design IR evidence still records high-volume `internal component semantics unavailable` findings. The next archived assessment selected this as the next upstream source-understanding blocker because downstream generator compilation would otherwise have to invent component structure from screenshots or broad heuristics.

Without a governed internal-component semantic extraction slice, the project cannot safely move from fallback-assisted visual pass toward real DOM/CSS/component generation for high-impact sections such as navigation, hero, feature, CTA, FAQ, footer, pricing, cards, stats, and content blocks.

## Change Classification

- Risk level: medium
- Change type: implementation | verification | contract
- Minimum loop applicability: Characterize archived fallback-retirement evidence and current Design IR gaps, Select the smallest upstream source-understanding slice, Contract source-backed internal component facts and evidence outputs, Compile inside `packages/design-understanding/**`, and Prove with source-consumption/semantic evidence plus drift checks.

## Affected Foundations

- Layered problem space plus `unclassified`: converts `internal component semantics unavailable` from a broad blocker into source-backed component/text/action/asset/layout facts where evidence exists; unresolved cases remain `unclassified` with reasons.
- Authoritative Design IR contract: adds/strengthens Design IR semantics for internal component groups, text roles, action roles, asset/vector hints, layout intent, provenance, confidence, ambiguity, and coverage.
- Deterministic generator compilation seam: prepares deterministic upstream facts for future generator compilation; this change must not modify `project-generator` behavior.
- Visual evidence and regression acceptance: consumes archived visual evidence only; does not generate pages, refresh screenshots, update baselines, or claim visual/mismatch improvement.

## Decision Context

- Applies to generator capability governance: yes
- Source decision change: archived `assess-exp03-fallback-retirement-impact-and-next-slice`
- Decision status: selected
- Candidate capability: `extract-exp03-internal-component-semantics-for-fallback-sections`
- Problem-space category: source understanding / component recognition / semantic extraction / authoritative Design IR enrichment
- Open `unclassified` findings: remaining fallback-backed sections with `internal component semantics unavailable`, unsupported layout/style semantics, asset/vector intent ambiguity, and any source child structures that cannot be classified safely
- Evidence consumed: `.planning/phases/assess-exp03-fallback-retirement-impact-and-next-slice/FALLBACK_RETIREMENT_IMPACT_ASSESSMENT.md`, Experiment 03 source-preparation artifacts, existing Design IR page artifacts, source-consumption report, and prior semantic classification/extraction evidence
- Allowed implementation claim: bounded Design IR internal-component semantic extraction completed for covered Experiment 03 fallback-backed sections with source-backed evidence
- Forbidden implementation claim: generated page output changed, project-generator behavior changed, raster fallback reduced, stable mismatch reduction, promotion, accepted baseline replacement, final broad Experiment 03 acceptance, or global generator improvement
- Promotion evidence required: later downstream generator and promotion-readiness changes must supply Visual Diff Hard Gate, Semantic Coverage Gate, Raster Fallback Budget, generated-source drift, holdout/cross-design evidence, baseline-sync readiness, and architecture drift checks

## Generator Capability Work Mode

- Mode: implementation-iteration
- Why this mode: the change implements a bounded upstream source-understanding capability that creates new Design IR semantic facts needed by future generator capability slices.
- Why other modes are excluded: `promotion-readiness` is excluded because the decision has already selected this slice and this change implements it; `baseline-sync` is excluded because no accepted baselines may change; `discovery-probe` is excluded because this is not an isolated ranking probe and must update the normal Design IR/source-consumption path.
- Allowed actions: edit `packages/design-understanding/**`, add focused design-understanding tests, refresh Experiment 03 Design IR/source-consumption evidence if it can use existing source artifacts, and update GSD/OpenSpec/architecture evidence.
- Forbidden actions: edit `packages/project-generator/**`, generate pages, refresh provider/Figma source, require token access, update accepted baselines/screenshots/source, relax thresholds, run visual-diff acceptance as a substitute for semantic evidence, or claim promotion/stable mismatch reduction/final acceptance/global improvement.
- Required evidence gates: source-backed extraction tests, Design IR/source-consumption evidence, component recognition movement, text/action readiness movement, section semantic coverage interpretation, remaining `unclassified` findings, protected-scope check, OpenSpec validation, Agent Fabric checks, and architecture drift check.
- Allowed claims: bounded internal component semantic extraction exists for covered fallback-backed sections and updates Design IR/source-consumption evidence.
- Forbidden claims: generated output changed, raster fallback reduced, Visual Diff improvement, stable mismatch reduction, capability promotion, accepted baseline replacement, final broad Experiment 03 acceptance, global generator improvement, or universal semantic generation quality.
- Output-affecting: no
- Visual Diff Hard Gate: not-applicable; this change must not generate pages or change generated output.
- Stop/split conditions: stop or split if work requires `packages/project-generator/**`, generated app changes, provider refresh/token access, screenshot or baseline mutation, visual threshold changes, broad layout compiler rewrite, or downstream DOM/CSS compilation.

## Goals

- Extract source-backed internal component semantics from fallback-backed Figma instance/frame children in Experiment 03 Design IR.
- Represent internal component groups, text roles, action roles, asset/vector hints, layout intent, provenance, confidence, ambiguity, and unresolved `unclassified` reasons in Design IR evidence.
- Improve source-consumption evidence for component recognition, text/action readiness, section semantic coverage, and remaining `unclassified` findings without generating pages.
- Keep the next downstream generator slice deterministic and source-backed.

## Non-Goals

- Do not edit `packages/project-generator/**`.
- Do not generate Experiment 03 pages or visual evidence.
- Do not retire additional raster fallback regions.
- Do not update accepted baselines, screenshots, generated source baselines, provider artifacts, or visual thresholds.
- Do not claim stable mismatch reduction, promotion, accepted baseline replacement, final broad Experiment 03 acceptance, or global generator improvement.

## Proposed Change

Implement a focused `design-understanding` internal-component semantic extraction seam that traverses source-backed children of fallback-backed sections, classifies supported internal structures into semantic component facts, records provenance/confidence/ambiguity, and emits coverage evidence showing what moved out of `internal component semantics unavailable` and what remains unresolved.

## Capabilities

### New Capabilities

- None.

### Modified Capabilities

- `figma-to-design-ir-generation-quality`: require source-backed internal component semantic extraction for fallback-backed Figma sections when child structure provides enough evidence.

## Minimum Slice Rationale

- Why this is the smallest safe change: it targets the highest-volume upstream blocker without touching generator output or visual baselines.
- Why broader work is deferred: downstream DOM/CSS compilation, mobile fallback retirement, layout/style reconstruction, and fallback-budget reduction need later output-affecting changes with Visual Diff Hard Gate evidence.
- What would make this change stop, split, or be re-scoped: needing generator output changes, provider refresh/token access, new screenshots, accepted baseline changes, or broad layout compiler behavior.

## Affected Projects

- Project: `design-understanding`
- Reason: owns inference for component composition, content semantics, layout intent, asset intent, provenance, confidence, ambiguity, and coverage.
- Boundary impact: write scope is `packages/design-understanding/**` plus planning/evidence docs; `packages/project-generator/**` is protected.

## Success Criteria

- Internal component semantic extraction is implemented behind a focused `packages/design-understanding/**` seam.
- Tests prove supported internal text/action/component/asset facts are extracted from source-backed fallback-backed sections and unsupported structures remain `unclassified`.
- Experiment 03 source-consumption evidence records movement in component recognition, text/action readiness, section semantic coverage, and remaining `unclassified` findings using existing source artifacts.
- No `packages/project-generator/**`, generated app output, provider artifacts, accepted baselines, screenshots/source, or thresholds are changed.
- OpenSpec validation, Agent Fabric checks, protected-scope checks, and `git diff --check` pass.

## Issue Analysis Governance

- Required: yes
- Reason: this change addresses a non-trivial evidence/claim-boundary issue where visual pass and fallback retirement must not be over-claimed as semantic generation success.
- Problem Type: source-understanding semantic evidence gap / fallback-heavy generation blocker
- Affected Gate: Semantic Coverage Gate, Raster Fallback Budget, generated-source drift interpretation, and next downstream generator selection
- Allowed Claims: bounded internal component semantic extraction evidence exists for covered fallback-backed sections
- Forbidden Claims: generated output changed, raster fallback reduced, stable mismatch reduction, promotion, accepted baseline replacement, final broad Experiment 03 acceptance, or global generator improvement

## Visual Diff Hard Gate

- Required: no
- Reason: this change must not change generated page output; it updates upstream Design IR/source-consumption evidence only.
- Required evidence when `yes`: N/A.
- Blocking rule: if implementation changes generated output or `packages/project-generator/**`, stop and split into an output-affecting generator change that requires Visual Diff Hard Gate evidence.

## Drift Expectations

- Architecture docs expected to change: `docs/architecture/project-generator-system-roadmap.md` may update after execution to name the next downstream candidate.
- OpenSpec specs expected to change: `figma-to-design-ir-generation-quality` delta.
- Agent required reads expected to change: no runtime instruction changes expected.
- Evidence or baseline expected to change: Experiment 03 Design IR/source-consumption evidence may be refreshed from existing source artifacts; accepted baselines and generated visual evidence must not change.

## Open Questions

- None at initialization time; unsupported internal structures must remain `unclassified` with reasons rather than forcing broad semantics.
