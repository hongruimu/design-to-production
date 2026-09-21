# Design: extract-exp03-internal-component-semantics-for-fallback-sections

## Overview

This change implements a bounded `design-understanding` seam for source-backed internal component semantics in fallback-backed sections. The seam should inspect existing Figma-derived node structure and Design IR section evidence, classify supported internal child structures into semantic component facts, and preserve unresolved cases as `unclassified` with provenance and reasons. It must not touch the downstream `project-generator` or generated page output.

## Five-Step Loop

### 1. Characterize

- Current behavior, evidence, or baseline: Experiment 03 has 110 Design IR sections, 103 fallback-backed sections, 96 generated fallback nodes after 7 desktop fallback retirements, and high-volume `internal component semantics unavailable` findings.
- Problem boundary: source-understanding lacks enough internal component facts for downstream generator compilation to safely replace raster fallback in most sections.
- Known unknowns or `unclassified` items: unsupported internal component structures, ambiguous layout/style semantics, asset/vector intent, and mobile-specific layout/style risk.

### 2. Select

- Selected smallest safe slice: upstream internal component semantic extraction for fallback-backed Experiment 03 sections.
- Alternatives rejected: immediate generator compilation, mobile fallback retirement, broad layout compiler rewrite, provider refresh, visual threshold changes, baseline sync, or discovery probe.
- Selection evidence: archived `assess-exp03-fallback-retirement-impact-and-next-slice` selected this candidate because internal component semantics are the highest-volume blocker and are upstream of safe DOM/CSS generation.

### 3. Contract

- API, CLI, schema, artifact, or documentation contract changes: Design IR/source-consumption evidence must expose internal component groups, text roles, action roles, asset/vector hints, layout intent, provenance, confidence, ambiguity, and unresolved `unclassified` findings for fallback-backed sections where source children support classification.
- Compatibility and migration expectations: existing Design IR consumers must continue working; new semantic fields or facts must be additive and optional for unsupported sections.
- Unsupported, degraded, or legacy behavior: when classification is unsafe, keep existing degraded fallback semantics and record why internal structure remains `unclassified`.

### 4. Compile

- Implementation seam or documentation landing point: focused modules under `packages/design-understanding/**`, plus tests and Experiment 03 Design IR/source-consumption evidence.
- Fallback or rollback path: unsupported internal structures stay on existing degraded fallback semantics; downstream generator behavior remains unchanged.
- Module boundaries and ownership: `design-understanding` owns semantic inference; `project-generator` remains protected and unchanged.

### 5. Prove

- Verification commands: targeted design-understanding tests, source-consumption workflow using existing source artifacts, `openspec validate extract-exp03-internal-component-semantics-for-fallback-sections --strict`, Agent Fabric checks, protected-scope checks, and `git diff --check`.
- Evidence required: before/after source-consumption evidence showing component recognition, text/action readiness, section semantic coverage, asset-vs-raster/internal component classification, and remaining `unclassified` findings.
- Claims allowed: bounded Design IR internal-component semantic extraction exists for covered fallback-backed sections.
- Claims forbidden: generated output changed, raster fallback reduced, Visual Diff improvement, stable mismatch reduction, promotion, accepted baseline replacement, final broad Experiment 03 acceptance, or global generator improvement.

## Proposed Implementation Shape

- Add or extend a focused internal-component semantic extraction module under `packages/design-understanding/src/**` rather than growing broad logic in `index.ts`.
- Reuse source-backed child facts from existing Figma node/source artifacts and current Design IR section structures.
- Emit additive facts that downstream generator can later consume, for example:
  - internal component group identity and kind,
  - text hierarchy and role facts,
  - action/button-like facts,
  - asset/vector/decorative hints,
  - layout intent hints,
  - provenance and source node ids,
  - confidence and ambiguity,
  - explicit unresolved `unclassified` reasons.
- Update source-consumption or semantic evidence reporting so the change is measurable without page generation.

## Risks And Mitigations

- Risk: classification overfits Experiment 03 node names. Mitigation: use source structure, node type, bounds, text/action facts, and provenance as evidence; node names may support confidence but cannot be the only determinant.
- Risk: downstream generator behavior changes accidentally. Mitigation: protect `packages/project-generator/**` and do not run page generation as completion evidence.
- Risk: semantic coverage is over-claimed. Mitigation: unsupported structures remain `unclassified`; success criteria require remaining blockers to be reported.
- Risk: visual pass is treated as proof. Mitigation: Visual Diff Hard Gate is not applicable for this non-output change and cannot authorize mismatch claims.

## Rollout

- Initialize OpenSpec artifacts and Agent Fabric handoff.
- Plan execution through GSD.
- Implement in `packages/design-understanding/**` only.
- Refresh source-consumption evidence from existing source artifacts if required by the plan.
- Archive only after OpenSpec/GSD/Fabric checks and protected-scope verification pass.

## Open Questions

- None. Any unsupported internal component family discovered during execution should remain `unclassified` or become a follow-up candidate rather than broadening this slice.
