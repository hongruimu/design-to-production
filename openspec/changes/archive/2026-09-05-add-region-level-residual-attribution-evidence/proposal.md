# Proposal: add-region-level-residual-attribution-evidence

## Problem

The archived `attribute-residual-mismatch-after-responsive-constraints` change concluded `more-evidence-required`: current Experiment 02 post-Responsive evidence proves visual/responsive safety, but the remaining mismatch is only available as full-page/aggregate evidence. That prevents safe selection of Layout Stack or any other next output-affecting generator capability.

The project needs deterministic region/component-level residual attribution from existing visual diff artifacts so future generator capability decisions can be based on meaningful mismatch ownership rather than global mismatch ratios or intuition.

## Change Classification

- Risk level: medium
- Change type: verification | tooling | contract
- Minimum loop applicability: applies as evidence-tooling change: characterize existing diff artifacts, select the smallest attribution schema, contract report output, compile deterministic attribution tooling, and prove with existing visual artifacts without changing generated output.

## Affected Foundations

- Layered problem space plus `unclassified`: required; each region/component residual must map to an owner/category or remain explicit `unclassified`.
- Authoritative Design IR contract: required; attribution should relate regions/components to Design IR section/component/source bounds when available.
- Deterministic generator compilation seam: not modified; this change must not affect generator output.
- Visual evidence and regression acceptance: strengthened; visual diff evidence gains region/component attribution while preserving existing pass/fail visual reports.

## Decision Context

- Applies to generator capability governance: yes
- Source decision change: `attribute-residual-mismatch-after-responsive-constraints`
- Decision status: no-selection
- Candidate capability: none selected; this change creates evidence needed for later candidate selection
- Problem-space category: verification evidence granularity; downstream mappings may classify generator-owned categories or `unclassified`
- Open `unclassified` findings: post-Responsive residual mismatch cannot currently be mapped to section/component/category with enough confidence
- Evidence consumed: Experiment 02 accepted target screenshot, generated screenshot, visual diff report, Design IR section/component data, responsive report, baseline comparison, post-Responsive attribution report
- Allowed implementation claim: region/component-level residual attribution evidence is produced from existing visual artifacts
- Forbidden implementation claim: generated output changed, mismatch reduced, capability selected, capability promoted, accepted baseline replaced, global generator improved
- Promotion evidence required: not applicable; this is evidence tooling only and future promotion remains separate

## Goals

- Define deterministic region/component-level residual attribution output from existing visual diff artifacts.
- Attribute mismatch pixels to page sections and, where feasible, component/source bounds without changing generated output.
- Preserve unknown causes as `unclassified` instead of forcing them into Layout Stack or another generator candidate.
- Produce evidence that can feed the next capability selection scorecard.

## Non-Goals

- Do not implement Layout Stack, Typography, Asset, Token, or any generator capability.
- Do not edit generated project output, accepted screenshots, accepted baselines, or visual evidence artifacts.
- Do not change visual diff thresholds to make evidence pass.
- Do not claim mismatch reduction, promotion, or baseline replacement.
- Do not build a full visual inspection product; keep the first slice bounded to existing screenshots/diff artifacts and Design IR metadata.

## Proposed Change

Add a visual-refinement evidence contract for region/component-level residual attribution. The future implementation should read existing target/generated screenshots, visual diff or mismatch metadata, and Design IR/source bounds, then write a deterministic attribution report that summarizes residual mismatch by section/component with confidence, owner-stage hints, candidate capability hints, and `unclassified` status.

## Capabilities

### New Capabilities

- None.

### Modified Capabilities

- `visual-refinement-loop-contract`: add a region/component-level residual attribution evidence requirement.

## Minimum Slice Rationale

- Why this is the smallest safe change: it adds only an evidence-reporting seam needed to unblock capability selection.
- Why broader work is deferred: automated semantic root-cause classification, capability implementation, and promotion require later changes.
- What would make this change stop, split, or be re-scoped: missing screenshot/diff/Design IR inputs, inability to map section bounds, or discovery that attribution belongs in a different package boundary.

## Affected Projects

- Project: verification-loop or delivery-runner
- Reason: consumes visual diff artifacts and Design IR metadata to produce attribution evidence for workflow decisions.
- Boundary impact: future implementation may touch focused modules under `packages/verification-loop/**` or `packages/delivery-runner/**`; it must not touch `packages/project-generator/**` or generated output.

## Success Criteria

- OpenSpec artifacts define a bounded region/component-level attribution contract.
- The delta spec requires deterministic input paths, section/component mapping, report schema, `unclassified` handling, and no-output mutation.
- GSD handoff is created for the same phase id.
- ROADMAP records the active phase id.
- Initialization validation passes: `openspec validate add-region-level-residual-attribution-evidence --strict`, `agent-fabric doctor --target .`, `agent-fabric generate --target . --runtime all --check`, and `git diff --check`.

## Issue Analysis Governance

- Required: yes
- Reason: this change addresses evidence sufficiency and capability selection blockers.
- Problem Type: Evidence Sufficiency + Capability Selection Governance + Verification Granularity
- Affected Gate: Candidate Selection Gate, Visual Diff Hard Gate, Capability Effect Gate, Promotion Gate, Architecture Drift Gate
- Allowed Claims: requirement initialized; evidence-tooling work is ready for planning
- Forbidden Claims: generated output changed, mismatch reduced, capability selected, promotion, accepted baseline replacement, global generator improvement

## Visual Diff Hard Gate

- Required: no
- Reason: the change creates or plans evidence tooling that reads existing visual artifacts and must not affect generated page output. If future implementation changes only verification reports, Visual Diff Hard Gate remains not-applicable; if it changes generated output, it must be re-scoped.
- Required evidence when `yes`: N/A for this non-output change; future output-affecting generator changes still require generated project artifacts, browser render evidence, target and generated screenshots, visual diff or mismatch report, threshold, viewport, command, timestamp, and artifact paths.
- Blocking rule: region-level attribution evidence may support candidate selection, but cannot substitute for future Visual Diff Hard Gate evidence on output-affecting implementation changes.

## Drift Expectations

- Architecture docs expected to change: likely no, unless execution finds evidence architecture gaps.
- OpenSpec specs expected to change: yes, `visual-refinement-loop-contract` delta.
- Agent required reads expected to change: no.
- Evidence or baseline expected to change: no accepted evidence/baseline changes; future implementation may add derived attribution reports under candidate/phase artifact paths only.

## Open Questions

- Should the first implementation live in `packages/verification-loop` as visual analysis, or `packages/delivery-runner` as workflow report projection?
- Can component-level attribution be produced from current Design IR, or should the first slice be section-level with component-level marked `unclassified` when bounds are unavailable?
