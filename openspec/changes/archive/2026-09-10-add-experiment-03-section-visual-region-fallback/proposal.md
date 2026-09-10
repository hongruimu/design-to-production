# Proposal: add-experiment-03-section-visual-region-fallback

## Problem

Experiment 03 currently has provider-backed source artifacts, Design IR evidence, generated multi-page output, and full visual diff evidence, but the generated Synkra pages remain far from the Figma targets. The archived residual attribution after nested-content recovery selected `split-upstream-downstream`: many high-residual sections are still empty or sparse because the Figma API node tree does not expose enough semantic children, assets, or component structure for deterministic semantic generation.

The next safe step is a bounded source-backed visual-region fallback seam for high-residual empty sections. This must improve the system's ability to preserve visible section output when semantic facts are absent, without pretending that component recognition, Design System extraction, generator promotion, or stable mismatch reduction has been proven.

## Change Classification

- Risk level: high
- Change type: mixed
- Minimum loop applicability:
  - Characterize: consume archived Experiment 03 residual attribution, current visual matrix, Design IR section coverage, and provider source artifact availability.
  - Select: implement only bounded high-residual empty-section visual-region fallback; reject full-page screenshot substitution and broad layout/compiler rewrites.
  - Contract: represent visual-region fallback facts explicitly with source provenance, bounds, confidence, and degraded semantic status.
  - Compile: make Design IR/source-understanding and project-generator consume the fallback deterministically with legacy fallback preserved.
  - Prove: regenerate Experiment 03 visual evidence for every configured page/viewport and record delta, source drift classification, and claim boundaries.

## Affected Foundations

- Layered problem space plus `unclassified`: the change addresses source completeness / component structure gaps and must keep unresolved semantics as `unclassified` or degraded, not silently convert images into semantic component facts.
- Authoritative Design IR contract: the visual-region fallback must be represented as an explicit Design IR-compatible artifact contract with provenance and confidence.
- Deterministic generator compilation seam: rendering must be deterministic from Design IR/source artifacts; no hand-edited generated pages or hidden experiment-specific branches.
- Visual evidence and regression acceptance: output-affecting work requires fresh browser screenshots and visual diff evidence for all Experiment 03 targets.

## Decision Context

- Applies to generator capability governance: yes
- Source decision change: `openspec/changes/archive/2026-09-09-attribute-experiment-03-residual-mismatch-after-nested-content/`
- Decision status: selected
- Candidate capability: source-backed high-residual empty-section visual-region fallback
- Problem-space category: component recognition / section structure gap with upstream source completeness fallback; unresolved semantics remain `unclassified`
- Open `unclassified` findings: visual regions may preserve appearance without explaining internal component semantics, asset identities, interactivity, or responsive intent.
- Evidence consumed:
  - `.planning/phases/attribute-experiment-03-residual-mismatch-after-nested-content/RESIDUAL_ATTRIBUTION.md`
  - `examples/experiment-03-synkra/artifacts/experiment-03-multipage-generation-visual-evidence/generation-visual-evidence-report.json`
  - `examples/experiment-03-synkra/artifacts/design-ir/pages/*.json`
  - `examples/experiment-03-synkra/artifacts/experiment-03-provider-source-preparation/source/figma-selected-nodes.json`
- Allowed implementation claim: a bounded visual-region fallback seam was implemented and measured for Experiment 03.
- Forbidden implementation claim: stable mismatch reduction, generator promotion, accepted baseline replacement, global generator improvement, component recognition solved, final Experiment 03 acceptance.
- Promotion evidence required: separate promotion-readiness change with cross-evidence, non-overfit rationale, source drift classification, and visual delta evidence.

## Generator Capability Work Mode

- Mode: implementation-iteration
- Why this mode: this change may modify Design IR/source-understanding and `packages/project-generator/**` output behavior to implement a bounded fallback seam.
- Why other modes are excluded:
  - `promotion-readiness`: this change implements behavior rather than only evaluating archived evidence.
  - `baseline-sync`: this change must not update accepted baselines.
  - `discovery-probe`: the candidate has already been selected by archived residual attribution; this is implementation, not ranking exploration.
- Allowed actions:
  - Add explicit visual-region fallback facts/artifacts for selected high-residual empty sections.
  - Render fallback regions deterministically only when semantic content is absent or below the contract threshold.
  - Record visual/source evidence and delta against the current blocked Experiment 03 evidence.
- Forbidden actions:
  - Full-page screenshot substitution.
  - Broad layout compiler rewrite.
  - Experiment-specific hard-coded page/node conditionals in generator defaults.
  - Accepted baseline updates.
  - Promotion or stable mismatch-reduction claims.
- Required evidence gates:
  - Source provenance for every visual-region fallback.
  - Generated project artifacts and source manifest.
  - Browser render evidence.
  - Target/generated screenshots.
  - Visual diff/mismatch report for every configured Experiment 03 page/viewport.
  - Source drift classification.
  - OpenSpec validation, Agent Fabric doctor/generate check, and focused tests.
- Allowed claims: bounded fallback implementation exists; visual evidence was produced; specific measured deltas may be reported as implementation evidence only.
- Forbidden claims: promotion, accepted baseline replacement, stable mismatch reduction, global generator improvement, final Experiment 03 pass.
- Output-affecting: yes
- Visual Diff Hard Gate: required
- Stop/split conditions:
  - Stop if fallback requires replacing whole pages with screenshots.
  - Stop if provider/section assets cannot be produced deterministically from existing artifacts or a user-run token command.
  - Stop if fallback starts hiding unresolved semantic gaps instead of labeling them.
  - Stop if source drift includes unrelated semantic or high-impact `unclassified` drift.
  - Stop if the implementation needs a broad generator layout rewrite.

## Goals

- Preserve visible high-residual empty/sparse Experiment 03 sections using source-backed visual-region fallback evidence.
- Represent fallback regions with source node/page/viewport provenance, bounds, confidence, and degraded semantic status.
- Render those regions deterministically in generated Synkra output only where semantic generation lacks sufficient facts.
- Produce a fresh 14-target Experiment 03 visual evidence matrix and delta against current blocked evidence.
- Keep this as an implementation-iteration result, not promotion or baseline acceptance.

## Non-Goals

- Pixel-perfect Experiment 03 completion.
- Full Design System/component compiler.
- Full asset/vector extraction pipeline.
- Full-page screenshot rendering.
- Accepted baseline replacement.
- Stable mismatch-reduction, generator promotion, or global generator-improvement claim.
- Manual edits to generated page source.

## Proposed Change

Add a bounded visual-region fallback pipeline:

1. Characterize high-residual empty/sparse sections from existing Experiment 03 visual attribution and Design IR/source artifacts.
2. Produce or reference section-level visual-region artifacts for selected sections with source node id, page route, viewport, bounds, artifact path/hash, confidence, and fallback reason.
3. Extend Design IR-compatible output to carry those fallback facts as explicit degraded visual evidence, not semantic component facts.
4. Extend project generation to render fallback visual regions through a deterministic, bounded fallback path when semantic section content is absent.
5. Regenerate Experiment 03 output and visual evidence for all configured targets.
6. Record visual delta and residual attribution without claiming promotion, accepted baseline replacement, or stable mismatch reduction.

## Capabilities

### New Capabilities

- None.

### Modified Capabilities

- `experiment-03-synkra-design-system-multipage`: add explicit visual-region fallback evidence expectations for high-residual empty/sparse sections.
- `figma-to-design-ir-generation-quality`: add a degraded visual-region fallback contract for source-backed sections where semantic extraction is incomplete.

## Minimum Slice Rationale

This is the smallest safe slice because current evidence shows many visible sections are empty or sparse after nested content recovery. Improving layout or typography cannot recover missing visual facts. A full component compiler or image/vector pipeline is broader and less certain. A bounded section-level fallback can test whether preserving source-backed visible regions materially reduces the largest current mismatch bucket while keeping provenance and degraded semantics explicit.

Broader work is deferred until this seam proves whether visual-region facts help the Experiment 03 visual matrix and residual distribution.

Stop, split, or re-scope if the only feasible implementation is full-page screenshots, hidden manual output edits, or broad generator rewrites.

## Affected Projects

- `packages/design-understanding/**`: may add modular visual-region fallback extraction/IR enrichment logic.
- `packages/project-generator/**`: may add modular deterministic fallback rendering logic; do not expand `index.ts` with large implementation blocks.
- `packages/verification-loop/**`: may add evidence-preserving transparent provider baseline masking so non-design transparent canvas pixels do not dominate visual mismatch scoring.
- `run-experiment-03-workflow.mjs`: may be updated only to wire/report fallback evidence and visual delta.
- `examples/experiment-03-synkra/**`: generated artifacts/evidence may be refreshed; accepted baselines must remain unchanged.
- `.planning/phases/add-experiment-03-section-visual-region-fallback/**`: records GSD execution evidence.
- `openspec/changes/add-experiment-03-section-visual-region-fallback/**`: owns durable requirement deltas.

## Success Criteria

- Selected high-residual empty/sparse sections have source-backed visual-region fallback records with provenance, bounds, confidence, and artifact references.
- Generated output uses fallback regions only under explicit degraded semantics and preserves legacy behavior when fallback facts are absent.
- Fresh Experiment 03 generation evidence exists for all configured page/viewport targets with command, timestamp, target/generated screenshots, visual diff report, threshold, result, and generated source manifest.
- Visual delta against the current blocked Experiment 03 matrix is recorded and not inflated into promotion or stable improvement claims.
- Transparent provider baseline pixels, if present, are excluded from mismatch scoring with comparable/ignored pixel counts recorded in visual evidence.
- No accepted baselines, accepted screenshots, or promoted generator specs are updated.
- Focused tests and project workflow checks pass, or blockers are recorded with fail-closed next steps.

## Issue Analysis Governance

- Required: yes
- Reason: this change is created because of a non-trivial Visual Diff Hard Gate blocker and capability selection risk.
- Problem Type: Visual Diff Gate Blocker, Evidence Gap, Capability Direction Risk, Source Completeness Gap.
- Affected Gate: Visual Diff Hard Gate, Capability Effect Gate, Archive Gate, Workflow Routing Gate.
- Allowed Claims: bounded visual-region fallback implementation and measured Experiment 03 evidence/delta.
- Forbidden Claims: stable mismatch reduction, accepted baseline replacement, generator promotion, global generator improvement, final Experiment 03 acceptance.

## Visual Diff Hard Gate

- Required: yes
- Reason: this is output-affecting generator/source-understanding work and any completion claim requires fresh browser-rendered visual evidence.
- Required evidence when `yes`: generated project artifacts, browser render evidence, target and generated screenshots, visual diff or mismatch report, threshold, viewport, command, timestamp, and artifact paths for every Experiment 03 configured target.
- Blocking rule: skipped, pending, blocked, unavailable, deferred, or follow-up visual diff evidence blocks handoff completion, ready-to-archive, capability completion, promotion, and mismatch-improvement claims.

## Drift Expectations

- Architecture docs expected to change: only if this establishes a durable visual-first/degraded visual-region Design IR contract beyond Experiment 03.
- OpenSpec specs expected to change: `experiment-03-synkra-design-system-multipage` and `figma-to-design-ir-generation-quality` deltas.
- Agent required reads expected to change: not expected.
- Evidence or baseline expected to change: Experiment 03 generated evidence may change; accepted baselines must not change.

## Open Questions

- Whether existing provider artifacts contain enough image/render data for section crops without a fresh Figma token-backed export. If not, implementation must stop and provide exact user-run commands.
