# Proposal: evaluate-generator-capabilities-promotion-readiness

## Problem

`project-generator` now has three implemented-but-not-promoted capability seams: `Font Metrics and Fallback`, `Responsive Constraints`, and `Layout Stack / Repeated Section Composition`.

Each implementation has some evidence, but none may currently claim stable mismatch reduction, accepted baseline replacement, capability promotion, or global generator improvement. Continuing to implement new output capabilities without a promotion/kill/defer decision risks accumulating seams whose value is unclear, whose evidence is not comparable, and whose baseline drift remains unresolved.

The project needs a planning-only readiness change that evaluates whether each implemented capability should be promoted, deferred, killed, sent to holdout evidence, or sent to baseline-sync/dependency-determinism work before further generator capability expansion.

## Change Classification

- **Type:** planning/evaluation and governance change.
- **Output-affecting:** no. This change must not edit generated output or `packages/**` business code.
- **Risk:** medium, because the decision can affect future generator roadmap and promotion claims.
- **Five-step loop:** required: Characterize → Select → Contract → Compile → Prove.
- **Visual Diff Hard Gate:** not applicable for this change because it does not change generated output; archived visual evidence must still be consumed as decision input.

## Goals

- Evaluate `Font Metrics and Fallback`, `Responsive Constraints`, and `Layout Stack / Repeated Section Composition` using the same promotion-readiness rubric.
- Produce one decision per capability: `promote`, `defer`, `kill`, `needs-holdout`, or `needs-baseline-sync`.
- Separate implementation completion, visual safety, visual delta, capability effect, baseline sync, holdout evidence, and promotion readiness.
- Identify what evidence is sufficient, missing, stale, contaminated, or blocked for each capability.
- Update the project-generator roadmap only if the evaluation changes the next safe system direction.
- Preserve strict claim boundaries: no stable mismatch reduction, accepted baseline replacement, promotion, or global generator improvement without sufficient evidence.

## Non-Goals

- Do not implement or modify `project-generator` capability code.
- Do not alter generated projects, accepted screenshots, accepted generated source, baseline manifests, or evidence files.
- Do not run new Figma provider refreshes unless a later execution plan explicitly requests user-held credentials.
- Do not select or implement the next output capability in this change.
- Do not promote a capability by assertion; promotion requires evidence defined by this change.

## Proposed Change

Add an accepted promotion-readiness evaluation contract for generator capabilities. The change will create a GSD evidence report that reviews archived Font Metrics, Responsive Constraints, and Layout Stack artifacts, applies a uniform readiness matrix, and returns a decision plus next action for each capability.

The output should drive the next roadmap step: promotion, defer, kill, holdout collection, baseline-sync/dependency determinism, or another evidence-gathering change.

## Affected Capabilities

### Modified Capabilities

- `generator-capability-selection`: extend selection governance to cover post-implementation promotion/kill/defer readiness decisions.

### Related Existing Capability Specs

- `project-generator-font-metrics-fallback`
- `project-generator-responsive-constraints`
- `project-generator-layout-stack`
- `generated-source-drift-normalization`
- `residual-mismatch-baseline-readiness`

## Success Criteria

- A promotion-readiness rubric exists and is applied uniformly to the three implemented seams.
- The evaluation consumes archived OpenSpec/GSD evidence rather than reinterpreting memory or ad hoc claims.
- Every capability receives a decision and a next safe action.
- Missing evidence is explicit and cannot be treated as neutral or successful.
- ROADMAP is updated only with planning/evaluation outcomes and next safe direction.
- No `packages/**` implementation files are changed.

## Claim Boundaries

Allowed claims after this change:

- A capability promotion-readiness evaluation was completed from archived evidence.
- The next safe action for each capability is identified.

Forbidden claims after this change:

- Stable mismatch reduction is proven.
- Any capability is promoted unless the readiness matrix proves all required promotion gates.
- Accepted baseline replacement is approved.
- Global `project-generator` quality improvement is proven.
