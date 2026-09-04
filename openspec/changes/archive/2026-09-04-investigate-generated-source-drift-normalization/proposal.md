# Proposal: investigate-generated-source-drift-normalization

## Problem

The residual mismatch and baseline-readiness assessment ended with `split-investigation`: generated-source baseline drift is mixed and cannot yet be accepted as harmless. Experiment 02 drift appears mostly metadata/path and package-lock related, but Experiment 01 drift includes semantic generated source and CSS changes in addition to metadata and dependency drift.

Without a governed generated-source drift normalization contract, the project cannot tell whether a generated-source hash change is deterministic metadata noise, dependency lock churn, expected capability output, or unrelated semantic generator behavior. Accepting baselines in that state could hide regressions and make future visual delta or capability-effect claims unreliable.

## Change Classification

- Risk level: medium
- Change type: verification | contract | workflow
- Minimum loop applicability: Characterize generated-source drift classes from accepted and candidate outputs; Select a normalization and decision policy; Contract defines allowed, ignored, normalized, accepted, and blocking drift classes; Compile produces OpenSpec/GSD/docs artifacts only; Prove validates specs, handoff, drift checks, and non-output boundaries.

## Affected Foundations

- Layered problem space plus `unclassified`: required; semantic source drift must be mapped to owner stage and generator category, while unclear drift remains `unclassified`.
- Authoritative Design IR contract: relevant; drift caused by source metadata paths or missing IR facts must not be confused with generator compile behavior.
- Deterministic generator compilation seam: required as a future constraint; this change defines how generated-source evidence should distinguish deterministic compiler output from non-semantic noise.
- Visual evidence and regression acceptance: required; generated-source baseline acceptance must not replace browser visual evidence or hide unrelated output changes.

## Decision Context

- Applies to generator capability governance: yes
- Source decision change: `openspec/changes/archive/2026-09-04-assess-residual-mismatch-baseline-readiness/`
- Decision status: no-selection
- Candidate capability: generated-source drift normalization investigation, not an output-affecting generator capability.
- Problem-space category: Framework adapter emission, Typography and text layout, Layout primitives, Responsive behavior, and `unclassified` until drift classes are separated.
- Open `unclassified` findings: Experiment 01 generated-source drift mixes metadata, dependencies, responsive CSS, decorations, ordering, transform removal, and typography-related changes.
- Evidence consumed: accepted generated source, Font Metrics candidate generated source, baseline-comparison reports, residual-readiness report, roadmap, and existing experiment verification evidence.
- Allowed implementation claim: this change may define drift classification and baseline-sync decision rules.
- Forbidden implementation claim: this change does not modify `project-generator`, generated output, accepted baselines, screenshots, or experiment evidence; it does not claim mismatch reduction, baseline replacement, or capability promotion.
- Promotion evidence required: not applicable for this investigation; future output-affecting changes still require fresh browser visual evidence.

## Goals

- Classify generated-source drift into deterministic metadata/path drift, dependency lock drift, expected capability output drift, and semantic unrelated output drift.
- Define which drift classes can be ignored, normalized, accepted in a baseline update, or treated as blockers.
- Define a baseline-sync decision record that separates source-hash readiness from visual threshold pass/fail.
- Produce a rule that preserves future visual delta attribution and capability-effect claims.
- Decide whether the next capability-selection change can proceed, or whether a narrower implementation/tooling change is needed first.

## Non-Goals

- Do not modify `packages/**` business code.
- Do not change hash algorithms, baseline manifests, accepted generated source, screenshots, visual reports, or experiment evidence in this change.
- Do not implement Layout Stack, Typography stabilization, Responsive Constraints, or any output-affecting generator behavior.
- Do not claim generated-source drift is accepted until the investigation proves the accepted drift class and scope.
- Do not use visual pass/fail alone as proof that generated-source baseline replacement is safe.

## Proposed Change

Create a planning/evidence investigation change that defines the generated-source drift normalization contract. The output will be a drift taxonomy, assessment method, decision record shape, allowed/forbidden baseline-sync claims, and follow-up recommendation.

## Capabilities

### New Capabilities

- `generated-source-drift-normalization`: Defines how generated-source hash drift is classified, normalized, accepted, blocked, or split before baseline replacement or output capability selection.

### Modified Capabilities

- `residual-mismatch-baseline-readiness`: Clarifies that a `split-investigation` readiness result should route to generated-source drift normalization before selecting another output-affecting capability.

## Minimum Slice Rationale

- Why this is the smallest safe change: it addresses the exact blocker from the residual-readiness report without changing runtime behavior.
- Why broader work is deferred: implementing normalization code or updating baselines before the policy is clear could encode the wrong acceptance criteria.
- What would make this change stop, split, or be re-scoped: missing accepted/candidate source trees, inability to classify semantic source drift, conflict with existing baseline manifest semantics, or discovery that the issue belongs to delivery-runner/verification-loop rather than generator governance.

## Affected Projects

- Project: `project-generator` governance and `delivery-runner` / `verification-loop` evidence policy.
- Reason: generated-source hash drift controls when generator output can be accepted as a new baseline and when visual deltas remain attributable.
- Boundary impact: OpenSpec artifacts, GSD phase artifacts, and roadmap/docs only; no `packages/**` or `examples/**` writes are authorized by initialization.

## Success Criteria

- Drift taxonomy distinguishes metadata/path drift, dependency lock drift, expected capability drift, semantic unrelated drift, and `unclassified` drift.
- Decision policy defines `ignore`, `normalize`, `accept`, `reject`, and `split-investigation` outcomes with required evidence.
- Baseline-sync readiness is explicitly separate from visual safety and update eligibility.
- The next safe action is recorded: proceed to capability selection, implement normalization tooling, split ownership, or preserve blockers.
- OpenSpec validation, Agent Fabric doctor, generated runtime check, and package/example no-change boundary checks pass.

## Issue Analysis Governance

- Required: yes
- Reason: this change addresses a baseline-sync and evidence sufficiency issue that can affect future completion, promotion, visual delta, and capability-effect claims.
- Problem Type: Baseline Sync Gate + Evidence Sufficiency + Capability Effect Attribution.
- Affected Gate: Baseline Sync Gate, Delta Gate, Capability Effect Gate, Promotion Gate, Archive Gate, and future visual evidence gate.
- Allowed Claims: generated-source drift classes and baseline-sync decision rules are defined.
- Forbidden Claims: no baseline replacement, output improvement, capability implementation, or promotion is claimed by this planning-only change.

## Visual Diff Hard Gate

- Required: not-applicable
- Reason: this requirement initialization is planning/evidence-only and cannot alter generated page output; it does not modify `packages/**`, generated artifacts, screenshots, accepted baselines, or experiment evidence.
- Required evidence when `yes`: generated project artifacts, browser render evidence, target and generated screenshots, visual diff or mismatch report, threshold, viewport, command, timestamp, and artifact paths.
- Blocking rule: skipped, pending, blocked, unavailable, deferred, or follow-up visual diff evidence blocks handoff completion, ready-to-archive, capability completion, promotion, and mismatch-improvement claims for any later output-affecting implementation.

## Drift Expectations

- Architecture docs expected to change: maybe; update roadmap only if the investigation changes next-step sequencing.
- OpenSpec specs expected to change: yes; add `generated-source-drift-normalization` and modify `residual-mismatch-baseline-readiness` routing behavior.
- Agent required reads expected to change: no.
- Evidence or baseline expected to change: no accepted evidence or baseline files should change; reports may reference existing evidence.

## Open Questions

- None for initialization. Execution may discover that normalization needs implementation in a later change, but this change only defines the contract and readiness decision.
