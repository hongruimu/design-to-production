# Proposal: select-next-generator-capability-after-font-metrics

## Problem

`project-generator` has completed the first bounded capability seam, `Font Metrics and Fallback`, but that seam was archived as `implementation-complete-not-promoted`: visual safety exists for covered Experiment 01/02 evidence, Experiment 01 improved, Experiment 02 was neutral, generated-source baseline replacement was deferred, and stable capability promotion was intentionally not claimed.

The roadmap still needs a safe next requirement before implementing another generator capability. Jumping directly into `Layout Stack`, `Responsive Constraints`, or another output-affecting change would risk mixing unresolved typography baseline decisions with new visual deltas, weakening capability-effect attribution and making mismatch improvement claims unreliable.

## Change Classification

- Risk level: medium
- Change type: contract | verification | workflow
- Minimum loop applicability: Characterize reviews Font Metrics evidence, residual mismatch, baseline status, and `unclassified` findings; Select scores the next candidate capability or returns `no-selection`; Contract defines the next-capability decision record and evidence requirements; Compile updates OpenSpec/docs/planning artifacts only, with no `packages/**` business code; Prove validates the decision contract, roadmap alignment, runtime drift, and non-output scope.

## Visual Diff Hard Gate

- Required: not-applicable
- Reason: this change is planning-only and cannot alter generated page output; it does not modify `packages/**`, generated artifacts, screenshots, accepted baselines, or experiment evidence.

## Affected Foundations

- Layered problem space plus `unclassified`: required; residual mismatches must map to the thirteen-layer problem space or remain explicitly `unclassified` with blocking/non-blocking rationale.
- Authoritative Design IR contract: required for any selected follow-up capability; the decision must identify required Design IR facts, confidence, provenance, ambiguity, and unsupported/degraded behavior expectations.
- Deterministic generator compilation seam: required for selected implementation follow-up; this change selects or rejects the next seam but does not implement it.
- Visual evidence and regression acceptance: required as decision input and follow-up contract; this change must distinguish visual safety, visual delta, capability effect, baseline sync, promotion, and allowed/forbidden claims.

## Decision Context

- Applies to generator capability governance: yes
- Source decision change: `openspec/changes/archive/2026-09-03-implement-font-metrics-fallback-capability/`
- Decision status: provisional
- Candidate capability: next capability candidate to be selected by this change; likely candidates include `Layout Stack`, `Responsive Constraints`, `Asset and Vector Handling`, `Token and Theme Emission`, and continued Typography stabilization.
- Problem-space category: to be determined by residual mismatch attribution across the thirteen generator problem-space categories.
- Open `unclassified` findings: unknown until residual evidence is reviewed; high-impact `unclassified` findings must block selection or be explicitly scoped out.
- Evidence consumed: Font Metrics archived OpenSpec artifacts, Font Metrics GSD summary/verification, existing Experiment 01/02 visual evidence, `docs/architecture/project-generator-system-roadmap.md`, `docs/architecture/project-generator-capability-system-adversarial-review.md`, and `docs/architecture/project-generator.md`.
- Allowed implementation claim: this change may select, defer, or reject the next generator capability based on documented evidence and scoring.
- Forbidden implementation claim: this change does not implement a generator capability, does not modify generated page output, does not claim mismatch reduction, and does not promote Font Metrics or any next capability to stable behavior.
- Promotion evidence required: not applicable for this selection change; the selected follow-up implementation must require browser render evidence, visual diff, visual delta, capability effect, regression or holdout rationale, baseline-sync decision, and architecture drift check.

## Goals

- Reconcile the post-Font Metrics state before selecting another output-affecting generator capability.
- Attribute residual visual mismatch and generation gaps to owner stages and thirteen-layer generator categories, preserving `unclassified` findings.
- Score candidate next capabilities with the approved weighted criteria and evidence references.
- Produce a decision record: selected next capability, deferred candidates, killed candidates, or `no-selection` with blockers.
- Update roadmap wording so it no longer treats Font Metrics as the next candidate after it has already been implemented.

## Non-Goals

- Do not modify `packages/**` business code.
- Do not implement `Layout Stack`, `Responsive Constraints`, typography promotion, or any generator behavior in this change.
- Do not update accepted generated-source baselines without an explicit baseline-sync decision.
- Do not claim visual mismatch improvement, stable capability promotion, or universal generalization.
- Do not introduce a full capability registry platform or broad generator rewrite.

## Proposed Change

Create a planning-only capability-selection change that formalizes the post-Font Metrics decision gate. The change will define the required evidence review, attribution record, scorecard, baseline-sync handling, decision states, and follow-up contract for the next generator capability implementation.

The expected outcome is one of:

- `selected`: one next generator capability is selected with follow-up implementation requirements.
- `deferred`: candidate scoring shows evidence is insufficient and lists specific evidence to collect.
- `no-selection`: high-impact `unclassified` findings or baseline instability block safe selection.

## Capabilities

### New Capabilities
- `generator-capability-selection-post-font-metrics`: Defines the post-Font Metrics selection contract for choosing, deferring, or rejecting the next generator capability slice.

### Modified Capabilities
- `generator-capability-selection`: Clarifies that future capability selection after an implemented seam must consume prior capability evidence, baseline-sync status, and promotion boundaries before selecting a new output-affecting capability.

## Minimum Slice Rationale

- Why this is the smallest safe change: it selects or blocks the next capability without touching generated output, avoiding attribution contamination before implementation begins.
- Why broader work is deferred: Layout Stack, Responsive Constraints, asset handling, token emission, baseline replacement, and Font Metrics promotion each need separate implementation or promotion changes with visual evidence.
- What would make this change stop, split, or be re-scoped: missing Font Metrics evidence, unavailable visual reports, unresolved high-impact `unclassified` findings, or evidence showing the next problem belongs outside `project-generator`.

## Affected Projects

- Project: `project-generator`
- Reason: this selects the next generator capability implementation candidate and defines its future evidence contract.
- Boundary impact: planning/spec/docs only; no `packages/project-generator/**` code changes are authorized by this initialization.

## Success Criteria

- Font Metrics post-state is explicitly recorded as implemented but not promoted, with baseline-sync status and claim boundaries.
- Residual mismatch attribution records identify owner stage, problem-space category, candidate capability, confidence, evidence, impact, and status.
- Candidate scoring compares at least Layout Stack, Responsive Constraints, Asset and Vector Handling, Token and Theme Emission, and Typography stabilization.
- The decision is recorded as `selected`, `deferred`, or `no-selection`, with rejected alternatives and follow-up requirements.
- Roadmap docs are updated or explicitly confirmed so the next OpenSpec candidate matches the post-Font Metrics state.
- Visual evidence gating is explicitly `not-applicable` for this planning-only change, with follow-up requirements for any selected output-affecting implementation.

## Issue Analysis Governance

- Required: yes
- Reason: this change exists to prevent a non-trivial workflow and evidence issue: selecting the next generator capability without preserving baseline, delta, capability-effect, promotion, and `unclassified` boundaries.
- Problem Type: Requirement Gap + Evidence Gap + Architecture Drift.
- Affected Gate: Workflow Routing Gate, Baseline Sync Gate, Delta Gate, Capability Effect Gate, Promotion Gate.
- Allowed Claims: a next capability decision can be made only within the evidence recorded by this change.
- Forbidden Claims: selection does not imply implementation completion, visual improvement, baseline replacement, or stable promotion.

## Visual Diff Hard Gate

- Required: no
- Reason: this is a planning-only capability-selection change and does not modify `packages/project-generator/**` or generated page output.
- Follow-up: any selected output-affecting implementation change must pass Visual Diff Hard Gate before handoff completion, ready-to-archive, mismatch-improvement claims, or promotion claims.

## Drift Expectations

- Architecture docs: likely update `docs/architecture/project-generator-system-roadmap.md` to replace stale “next Font Metrics” wording with the selected/deferred post-Font Metrics decision.
- OpenSpec specs: add a post-Font Metrics selection contract and optionally update the existing generator capability selection contract.
- Agent required reads: no change expected unless roadmap or architecture source paths change.
- Evidence/baselines: no baseline files should change; evidence references and baseline-sync status should be recorded.
- Runtime instructions: no runtime generation change expected unless workflow registry changes are needed.

## Open Questions

- Which exact visual report artifacts should be treated as the authoritative residual mismatch input for scoring?
- Is generated-source baseline replacement for Font Metrics accepted, rejected, or still deferred before selecting the next capability?
- Should `Layout Stack` be allowed as the next implementation candidate if typography remains only `implementation-complete-not-promoted`?
