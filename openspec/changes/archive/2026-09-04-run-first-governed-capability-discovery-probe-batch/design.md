# Design: run-first-governed-capability-discovery-probe-batch

## Overview

This change applies the governed discovery-probe workflow to the first bounded `project-generator` capability exploration batch. It is intentionally not a capability implementation or promotion change. Its output is evidence for choosing the next implementation target, not accepted generator behavior.

The batch compares three hypotheses: Typography stabilization, Layout Stack, and Responsive Constraints. Each probe must produce isolated generated artifacts, browser visual evidence, source drift classification, and a constrained conclusion.

## Five-Step Loop

### 1. Characterize

- Current behavior, evidence, or baseline: Font Metrics is implementation-complete-not-promoted; generated-source baseline sync remains blocked; direct next capability selection lacks isolated evidence.
- Problem boundary: candidate ranking through governed probes only.
- Known unknowns or `unclassified` items: Experiment 01 semantic source drift and dependency lock drift may affect attribution; probe evidence must classify or preserve these blockers.

### 2. Select

- Selected candidates: Typography stabilization, Layout Stack, and Responsive Constraints.
- Alternatives rejected for this batch: Asset and Vector Handling, Token and Theme Emission, and unbounded search, because current residual evidence more strongly points to text, layout, and responsive behavior.
- Selection evidence: architecture roadmap lists governed discovery probes as the next OpenSpec candidate after the workflow is in place.

### 3. Contract

- Probe record contract: candidate, category, hypothesis, expected affected regions, scope, artifact boundary, command, visual evidence, source diff classification, kill criteria, and exit decision.
- Evidence contract: generated project artifacts, browser render evidence, target screenshot, generated screenshot, visual diff or mismatch report, threshold, viewport, command, timestamp, and result.
- Claim contract: probe evidence can rank candidates only; it cannot claim implementation, promotion, baseline replacement, default behavior, or stable mismatch improvement.

### 4. Compile

- Implementation seam: future execution may use temporary or scoped probe adapters, flags, or generated outputs, but must keep default generator behavior and accepted evidence unchanged.
- TypeScript boundary: if future execution modifies `packages/**`, split changes into focused modules and do not expand package `index.ts` by default.
- Artifact boundary: write probe evidence only under `.planning/phases/run-first-governed-capability-discovery-probe-batch/` and candidate/probe artifact paths.

### 5. Prove

- Required verification: OpenSpec validation, Agent Fabric doctor/runtime checks, whitespace check, packages/examples accepted-evidence cleanliness, per-probe visual diff evidence, per-probe source diff classification, and final exit decision.
- Visual Diff Hard Gate required: yes for execution because the probe batch is expected to affect generated page output.
- Completion blocker: missing, skipped, unavailable, deferred, or follow-up visual evidence blocks handoff completion and candidate selection.

## Candidate Hypotheses

| Probe | Category | Hypothesis | Primary Evidence Needed | Kill Criteria |
| --- | --- | --- | --- | --- |
| Typography stabilization | Typography and text layout | Text metric or CSS stabilization reduces dominant text-region mismatch without unrelated source drift. | Visual delta on text-heavy regions, source diff limited to typography-related output, no accepted baseline writes. | No measurable visual improvement, unrelated layout/source drift dominates, or missing visual/source evidence. |
| Layout Stack | Layout primitives and component composition | Section flow and stacking improvements reduce residual mismatch in header/hero/section ordering and spacing. | Visual delta on structural regions, source diff limited to layout/stack behavior, no experiment-specific selectors. | Improvement is only fixture-specific, typography remains dominant, or source drift is unrelated/unclassified. |
| Responsive Constraints | Responsive behavior and geometry/constraints | Breakpoint and container constraints reduce desktop/mobile mismatch without hiding typography or layout regressions. | Desktop and mobile visual evidence, overflow checks, source diff limited to responsive rules. | Mobile/desktop evidence incomplete, no isolated effect, or responsive changes conflict with layout/typography attribution. |

## Probe Batch Exit Decision

The batch must end with exactly one decision:

- `select-for-implementation`: one candidate has the strongest isolated evidence and a safe follow-up implementation contract.
- `reject-candidates`: none of the candidates has enough evidence to justify implementation.
- `split-upstream-downstream`: evidence points to design-understanding, Design IR, verification-loop, source-adapters, or agent-environment rather than project-generator.
- `more-design-evidence-required`: Experiment 01/02 cannot rank candidates without another design or holdout.

## Anti-Bypass Rules

- No probe output can be written to `evidence/accepted`.
- No accepted baseline manifest can be updated.
- No probe can claim stable mismatch improvement.
- No probe can mark a capability implemented or promoted.
- No probe can complete without visual diff and source diff evidence.
- Unexpected semantic, dependency-unstable, or high-impact `unclassified` drift blocks `select-for-implementation` until routed.

## Open Questions Deferred

- Exact implementation mechanism for each probe: temporary adapter, feature flag, branch-local code, or existing generator option.
- Whether a holdout design is required before selecting a candidate.
- Whether dependency determinism must be solved before or after the first probe batch.
