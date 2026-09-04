# Proposal: assess-residual-mismatch-baseline-readiness

## Problem

The post-Font Metrics selection review ended with `no-output-capability-selected`. Font Metrics is implemented but not promoted, Experiment 01 improved slightly, Experiment 02 stayed neutral, generated-source baseline synchronization is deferred, and the remaining visual mismatch is still high-impact `unclassified` because current evidence is aggregate full-page evidence rather than residual region attribution.

The project therefore cannot safely choose `Layout Stack`, `Responsive Constraints`, `Asset and Vector Handling`, `Token and Theme Emission`, Typography stabilization, or another output-affecting `project-generator` capability yet. Doing so would mix unresolved baseline drift with new visual deltas and make future capability-effect claims unreliable.

## Change Classification

- Risk level: medium
- Change type: verification | contract | workflow
- Minimum loop applicability: Characterize residual visual mismatch, generated-source hash drift, and available artifacts; Select classifies findings into owner stages, thirteen-layer categories, or `unclassified`; Contract defines the attribution and baseline-readiness decision record; Compile produces evidence/planning artifacts only, with no business-code edits; Prove validates the report, claim boundaries, and workflow drift checks.

## Affected Foundations

- Layered problem space plus `unclassified`: required; every residual finding must be mapped to an owner stage and problem-space category or remain explicitly `unclassified` with blocking status.
- Authoritative Design IR contract: required as an assessment input; findings must distinguish missing IR facts from generator compile issues and downstream verification artifacts.
- Deterministic generator compilation seam: not implemented in this change; this change determines whether enough evidence exists to select a later seam.
- Visual evidence and regression acceptance: required as assessment input; this change analyzes existing visual/diff/source evidence and defines the next implementation evidence contract, but does not alter generated output.

## Decision Context

- Applies to generator capability governance: yes
- Source decision change: `openspec/changes/archive/2026-09-04-select-next-generator-capability-after-font-metrics/`
- Decision status: no-selection
- Candidate capability: residual mismatch attribution and baseline-sync readiness assessment, not an output-affecting generator capability.
- Problem-space category: multiple or `unclassified` until evidence classifies residuals.
- Open `unclassified` findings: remaining Experiment 01/02 mismatch and generated-source baseline hash drift from the post-Font Metrics review.
- Evidence consumed: Font Metrics visual delta/effect evidence, post-Font Metrics selection report, Experiment 01/02 accepted and candidate verification reports, screenshots, diff artifacts, generated-source comparison output, and architecture roadmap.
- Allowed implementation claim: this change may classify residuals, decide baseline-sync readiness, and decide whether the next output-affecting capability may be selected.
- Forbidden implementation claim: this change does not modify `project-generator`, does not change generated page output, does not approve baseline replacement by itself, and does not claim mismatch reduction or capability promotion.
- Promotion evidence required: not applicable for this assessment; any later output-affecting implementation still requires fresh browser and visual-diff evidence.

## Goals

- Produce a residual mismatch attribution report for Experiment 01 and Experiment 02 after Font Metrics.
- Decide generated-source baseline-sync readiness: accept, reject, or split investigation.
- Refresh the candidate scorecard using residual attribution evidence rather than intuition.
- Decide whether a next output-affecting capability can be selected, or record remaining `unclassified` blockers.
- Preserve claim boundaries between assessment, implementation, visual improvement, baseline replacement, and capability promotion.

## Non-Goals

- Do not modify `packages/**` business code.
- Do not implement Layout Stack, Responsive Constraints, asset/vector handling, token emission, Typography stabilization, or any generator behavior.
- Do not update accepted baselines, screenshots, or generated experiment evidence in this change.
- Do not claim visual mismatch improvement, stable capability promotion, or baseline replacement.
- Do not require provider credentials or Figma API access unless execution discovers a missing local artifact and explicitly records the user-run command needed.

## Proposed Change

Create a planning/evidence assessment change that consumes the post-Font Metrics decision and produces a follow-up-ready readiness decision. The assessment records residual visual findings, owner-stage attribution, thirteen-layer problem-space categories, baseline-sync status, candidate scorecard changes, allowed/forbidden claims, and the exact next safe action.

## Capabilities

### New Capabilities

- `residual-mismatch-baseline-readiness`: Defines the evidence contract for classifying residual mismatch and deciding generated-source baseline readiness before selecting another output-affecting generator capability.

### Modified Capabilities

- `generator-capability-selection-post-font-metrics`: Clarifies that post-Font Metrics selection may proceed only after residual attribution and baseline-readiness assessment resolves or preserves blockers.

## Minimum Slice Rationale

- Why this is the smallest safe change: the previous change explicitly blocked output capability selection on residual attribution and baseline readiness; this change addresses only that blocker.
- Why broader work is deferred: generator implementation would contaminate attribution before the existing evidence gap is resolved.
- What would make this change stop, split, or be re-scoped: missing accepted/candidate artifacts, inability to separate generated-source drift from visual safety, high-impact residuals that cannot be classified, or findings owned by another project boundary.

## Affected Projects

- Project: `project-generator` governance and verification planning.
- Reason: the decision controls whether the next output-affecting generator capability can be safely selected.
- Boundary impact: OpenSpec artifacts, GSD phase artifacts, and architecture/planning docs only; no `packages/**` or `examples/**` writes are authorized by initialization.

## Success Criteria

- Residual findings for Experiment 01 and Experiment 02 are recorded with owner stage, problem-space category or `unclassified`, evidence paths, confidence, impact, and blocking status.
- Generated-source baseline-sync readiness is decided as `accept`, `reject`, or `split-investigation`, with rationale and claim boundaries.
- Candidate scorecard is refreshed from the residual attribution evidence.
- The final decision is one of `ready-to-select-output-capability`, `no-selection`, or `split-investigation`.
- All OpenSpec, GSD, roadmap, and runtime drift checks pass.

## Issue Analysis Governance

- Required: yes
- Reason: this change addresses a non-trivial evidence sufficiency issue affecting capability selection, baseline sync, promotion boundaries, and future mismatch-improvement claims.
- Problem Type: Evidence Gap + Baseline Sync Gate + Capability Selection Gate.
- Affected Gate: Baseline Sync Gate, Delta Gate, Capability Effect Gate, Promotion Gate, and future output implementation visual evidence gate.
- Allowed Claims: this change may decide readiness and evidence sufficiency for choosing the next capability.
- Forbidden Claims: this change does not implement a capability, improve visual output, promote Font Metrics, or replace accepted baselines.

## Visual Diff Hard Gate

- Required: not-applicable
- Reason: this requirement initialization is planning/evidence-only and cannot alter generated page output; it does not modify `packages/**`, generated artifacts, screenshots, accepted baselines, or experiment evidence.
- Required evidence when `yes`: generated project artifacts, browser render evidence, target and generated screenshots, visual diff or mismatch report, threshold, viewport, command, timestamp, and artifact paths.
- Blocking rule: skipped, pending, blocked, unavailable, deferred, or follow-up visual diff evidence blocks handoff completion, ready-to-archive, capability completion, promotion, and mismatch-improvement claims for any later output-affecting implementation.

## Drift Expectations

- Architecture docs expected to change: maybe; update roadmap only if the assessment decision changes next-step wording.
- OpenSpec specs expected to change: yes; add `residual-mismatch-baseline-readiness` and modify post-Font Metrics selection contract.
- Agent required reads expected to change: no.
- Evidence or baseline expected to change: no accepted evidence or baseline files should change; new assessment reports may reference existing evidence.

## Open Questions

- None for initialization. Execution may discover missing local artifacts and must then record exact user-run commands or split the investigation.
