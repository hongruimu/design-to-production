# Proposal: recover-exp03-figma-instance-component-source-evidence

## Why

The archived `assess-exp03-internal-component-semantics-impact-and-next-slice` change concluded that Experiment 03 internal-component semantics are useful but too narrow for safe downstream `project-generator` implementation. The current source evidence exposes many high-value reusable sections as shallow instances or empty containers, so generator work would have to invent Header, Footer, Hero, Feature, CTA, FAQ, or repeated-block structure from screenshots.

To continue semantic code generation without falling back to image-based guessing, the next slice must recover or preserve deeper Figma instance/component source evidence before another output-affecting generator change is selected.

## What Changes

This change will add a source-evidence recovery path for Experiment 03 Figma instance/component structures and consume that richer source evidence in Design IR/source-consumption artifacts.

The change may modify `packages/source-adapters/**` and `packages/design-understanding/**` only. It must not modify `packages/project-generator/**`, generate pages, update accepted baselines, or claim visual mismatch improvement, raster fallback reduction, promotion, accepted baseline replacement, final broad Experiment 03 acceptance, or global generator improvement.

## Problem

Experiment 03 source artifacts currently preserve enough information to identify many top-level sections, but critical reusable sections often lack deep child structure:

- Header/Footer instances expose shallow containers without nested text/component facts.
- Hero/Feature/CTA sections often expose no source children in current Design IR summaries.
- Internal asset classifications remain `0`.
- 75 `internal component semantics unavailable` findings remain after the previous extraction slice.
- A downstream generator implementation would be forced to infer content and component structure from visual fallback screenshots, which violates the real DOM/CSS semantic-generation direction.

## Change Classification

- Risk level: medium
- Change type: implementation | verification | contract
- Minimum loop applicability: Characterize current source evidence gaps, Select the smallest provider/source-understanding recovery seam, Contract the source and Design IR evidence fields, Compile only source-adapter/design-understanding code and evidence workflows, and Prove with source-preparation/source-consumption evidence plus drift checks.

## Affected Foundations

- Layered problem space plus `unclassified`: moves `internal component semantics unavailable` from broad unknowns toward source-evidence-depth categories such as shallow instance, missing component children, missing component definition, unsupported provider response, or unrecoverable source gap.
- Authoritative Design IR contract: preserves recovered instance/component evidence in Design IR/source summaries without pretending unavailable children exist.
- Deterministic generator compilation seam: prepares reliable upstream facts for later generator compile seams while keeping generator output unchanged in this change.
- Visual evidence and regression acceptance: no visual output is generated; visual/mismatch claims remain forbidden until a later output-affecting change passes Visual Diff Hard Gate.

## Decision Context

- Applies to generator capability governance: yes
- Source decision change: `archive/2026-09-21-assess-exp03-internal-component-semantics-impact-and-next-slice`
- Decision status: selected
- Candidate capability: `recover-exp03-figma-instance-component-source-evidence`
- Problem-space category: source evidence recovery / source understanding / Design IR source traceability / component recognition prerequisite
- Open `unclassified` findings: shallow/empty Figma instance children, missing component definitions or descendants, unsupported provider evidence, 75 remaining `internal component semantics unavailable` findings, and zero internal asset classification movement
- Evidence consumed: archived assessment, Experiment 03 provider source artifacts, Design IR/source-consumption pages, source-adapters/design-understanding architecture docs, and OpenSpec source/Design IR specs
- Allowed implementation claim: richer Figma instance/component source evidence is recovered or preserved for covered Experiment 03 sections, or recovery blockers are explicitly classified
- Forbidden implementation claim: generated output changed, raster fallback reduced, visual mismatch improved, stable mismatch reduction, promotion, accepted baseline replacement, final broad Experiment 03 acceptance, or global generator improvement
- Promotion evidence required: any later promotion requires separate output-affecting implementation evidence, Visual Diff Hard Gate, Semantic Coverage Gate, Raster Fallback Budget, generated-source drift classification, holdout/cross-design evidence, and baseline-sync readiness

## Generator Capability Work Mode

- Mode: implementation-iteration
- Why this mode: the change implements a bounded upstream source evidence/source-understanding seam needed before downstream generator capability work can safely proceed.
- Why other modes are excluded: `promotion-readiness` has already selected this source-evidence split; `baseline-sync` is excluded because no accepted baseline may change; `discovery-probe` is excluded because this is not a ranking probe; downstream generator implementation is explicitly excluded.
- Allowed actions: edit `packages/source-adapters/**` and `packages/design-understanding/**`, add focused tests, inspect existing Experiment 03 source artifacts, run source-preparation/source-consumption workflows, and record evidence.
- Forbidden actions: edit `packages/project-generator/**`, generated app output, accepted baselines, screenshots/source baselines, visual thresholds, deployment code, or provider secrets.
- Required evidence gates: source evidence recovery report, source-consumption evidence, before/after shallow instance metrics, `unclassified` classification, protected-scope check, OpenSpec validation, Agent Fabric doctor/generate checks, and handoff checks.
- Allowed claims: source evidence recovery/blocked classification for covered Experiment 03 Figma instances/components.
- Forbidden claims: output behavior change, visual improvement, raster fallback reduction, stable mismatch reduction, generator promotion, accepted baseline replacement, final broad Experiment 03 acceptance, or global generator improvement.
- Output-affecting: no
- Visual Diff Hard Gate: not-applicable for this source-evidence change; required for any later output-affecting generator change.
- Stop/split conditions: stop if work requires `packages/project-generator/**`, page generation, visual evidence, baseline mutation, threshold changes, or broad generator compile decisions; stop and provide user commands if Figma token/provider access is required.

## Goals

- Recover or preserve deeper Figma instance/component source evidence for Experiment 03 reusable sections.
- Focus on Header, Footer, Hero, Feature, CTA, FAQ, and repeated content blocks.
- Classify unrecoverable evidence gaps instead of hiding them behind generic `internal component semantics unavailable`.
- Refresh source-preparation/source-consumption evidence when provider/source artifacts are available.
- Produce a clear next-step signal for downstream semantic-generation work.

## Non-Goals

- Do not edit `packages/project-generator/**`.
- Do not generate pages or run visual evidence workflows.
- Do not update accepted baselines, accepted screenshots, generated source, manifests, or thresholds.
- Do not claim visual mismatch improvement, raster fallback reduction, promotion, accepted baseline replacement, final broad Experiment 03 acceptance, stable mismatch reduction, or global generator improvement.
- Do not use screenshot-only inference as a substitute for source-backed component evidence.

## Proposed Change

Introduce an evidence recovery path that can preserve or recover deeper Figma instance/component child facts for Experiment 03. The source adapter should capture provider-returned component/instance metadata and, where available, related component source details without leaking secrets. Design understanding should consume the recovered evidence into Design IR/source summaries and classify remaining gaps as explicit `unclassified` reasons.

If provider credentials are required, the implementation must stop and ask the user to run a command similar to:

```bash
read -s FIGMA_ACCESS_TOKEN
export FIGMA_ACCESS_TOKEN
EXPERIMENT_03_RUN_ID=recover-instance-source-user npm run workflow:experiment-03:provider-refresh > /tmp/exp03-provider-refresh.log 2>&1
echo $? > /tmp/exp03-provider-refresh.exit
unset FIGMA_ACCESS_TOKEN
```

After the user runs it, the agent may inspect `/tmp/exp03-provider-refresh.log`, `/tmp/exp03-provider-refresh.exit`, and refreshed project artifacts.

## Capabilities

### New Capabilities

- None.

### Modified Capabilities

- `figma-api-source-baseline`: preserve or recover Figma instance/component source evidence needed by downstream Design IR.
- `figma-to-design-ir-generation-quality`: consume recovered instance/component evidence and classify unresolved source evidence gaps.

## Minimum Slice Rationale

- Why this is the smallest safe change: it fixes the upstream evidence gap identified by the archived assessment without changing generated output.
- Why broader work is deferred: generator compilation, visual diff, fallback retirement, baseline sync, and promotion require separate changes and evidence gates.
- What would make this change stop, split, or be re-scoped: provider APIs cannot expose deeper component evidence, token access is required, package boundary would cross into `project-generator`, or recovered evidence is insufficient for Design IR consumption.

## Affected Projects

- Project: source-adapters
- Reason: provider source capture may need to preserve or fetch deeper Figma instance/component evidence.
- Boundary impact: edits allowed under `packages/source-adapters/**` only.

- Project: design-understanding
- Reason: Design IR/source-consumption must consume recovered source evidence and preserve unresolved gaps.
- Boundary impact: edits allowed under `packages/design-understanding/**` only.

## Success Criteria

- Source artifacts or recovery reports identify which key Experiment 03 instances/components have deeper child evidence, missing component definitions, or unrecoverable provider gaps.
- Design IR/source-consumption evidence shows whether Header, Footer, Hero, Feature, CTA, FAQ, and repeated content blocks gained usable child text/action/asset/component facts.
- Remaining unresolved cases are classified with precise `unclassified` reasons, not generic hidden fallback.
- No `packages/project-generator/**`, generated output, accepted baselines, screenshots/source baselines, provider secrets, or visual thresholds change.
- OpenSpec validation, Agent Fabric doctor/generate checks, handoff checks, and relevant package/source-consumption tests pass or record explicit blocker commands for the user.

## Issue Analysis Governance

- Required: yes
- Reason: this change addresses source-evidence insufficiency affecting semantic coverage, next-slice routing, and claim boundaries.
- Problem Type: source evidence gap / semantic coverage blocker / owner-stage attribution / claim-boundary governance
- Affected Gate: Source Evidence Gate, Semantic Coverage Gate, Raster Fallback Budget interpretation, Visual Diff Hard Gate boundary, next-slice selection gate
- Allowed Claims: source-evidence recovery was implemented or blocked with classified reasons
- Forbidden Claims: generated-output change, visual mismatch improvement, raster fallback reduction, promotion, accepted baseline replacement, stable mismatch reduction, final broad Experiment 03 acceptance, or global generator improvement

## Visual Diff Hard Gate

- Required: no
- Reason: generated page output cannot change in this source-evidence/source-understanding change.
- Required evidence when `yes`: N/A.
- Blocking rule: if any implementation changes generated output or `packages/project-generator/**`, stop and split into an output-affecting generator change that requires Visual Diff Hard Gate evidence.

## Drift Expectations

- Architecture docs expected to change: `docs/architecture/project-generator-system-roadmap.md` after execution to record outcome and next candidate.
- OpenSpec specs expected to change: `figma-api-source-baseline` and `figma-to-design-ir-generation-quality` deltas.
- Agent required reads expected to change: no runtime instruction change expected.
- Evidence or baseline expected to change: source-preparation/source-consumption evidence may change; accepted baselines and visual evidence must not change.

## Open Questions

- Can the existing Figma API workflow recover deeper component/instance descendants from the current provider response, or does it require additional component/instance API calls with user-provided token?
