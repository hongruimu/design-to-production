# Proposal: assess-exp03-internal-component-semantics-impact-and-next-slice

## Why

Experiment 03 now has a newly archived upstream source-understanding slice: `extract-exp03-internal-component-semantics-for-fallback-sections`. That slice added bounded internal component facts to Design IR evidence, but it did not change generated output and still left substantial fallback reliance and unresolved `unclassified` findings.

Before starting another `project-generator` implementation, the system needs a governed assessment that decides whether the new facts are sufficient for a downstream semantic-generation slice, whether another upstream extraction slice is safer, or whether selection must stop as `more-evidence-required` / `unclassified-blocked`.

## What Changes

This change creates a planning-only assessment contract for post-internal-component-semantics evidence. It consumes archived Experiment 03 source-consumption evidence, scores the practical compile-readiness of the extracted facts, records rejected alternatives, and updates the roadmap with the next real OpenSpec candidate.

It must not edit `packages/**`, generate pages, refresh provider artifacts, update accepted baselines, or claim promotion, stable mismatch reduction, accepted baseline replacement, final broad Experiment 03 acceptance, or global generator improvement.

## Problem

The previous extraction produced measurable upstream semantic movement: 28 internal components, 14 internal text facts, 14 action labels, 0 internal asset classifications, and 75 remaining `internal component semantics unavailable` findings across 110 Experiment 03 sections. This is useful, but not automatically enough to justify a downstream generator implementation.

If the project jumps directly into generator work, it may optimize a narrow or misleading subset, reintroduce screenshot-driven assumptions, or confuse source-understanding progress with actual semantic code-generation success.

## Change Classification

- Risk level: low
- Change type: verification | contract | documentation
- Minimum loop applicability: Characterize archived internal-component semantic evidence, Select one next safe outcome, Contract the assessment criteria and decision fields, Compile only planning/evidence artifacts, and Prove with OpenSpec/Fabric validation and no package/output drift.

## Affected Foundations

- Layered problem space plus `unclassified`: classifies whether remaining blockers are downstream compile-readiness gaps, upstream source-understanding gaps, asset/style/layout gaps, or `unclassified` blockers.
- Authoritative Design IR contract: evaluates whether current Design IR internal-component facts are sufficient for a follow-up generator slice without adding new Design IR fields.
- Deterministic generator compilation seam: decides whether a future deterministic compile seam is safe to implement and what exact fact family it may consume.
- Visual evidence and regression acceptance: treats visual evidence as a future gate for output-affecting work; this assessment itself does not generate visual evidence.

## Decision Context

- Applies to generator capability governance: yes
- Source decision change: `archive/2026-09-21-extract-exp03-internal-component-semantics-for-fallback-sections`
- Decision status: provisional
- Candidate capability: to be selected by this assessment, or explicitly returned as `more-evidence-required` / `unclassified-blocked`
- Problem-space category: semantic-generation slice selection / source-understanding impact assessment / generator capability selection
- Open `unclassified` findings: 75 remaining `internal component semantics unavailable` findings, 0 internal asset classifications, unchanged fallback-backed section count of 103/110, and any unsupported layout/style/asset semantics discovered during assessment
- Evidence consumed: `.planning/phases/extract-exp03-internal-component-semantics-for-fallback-sections/INTERNAL_COMPONENT_SEMANTICS.md`, `VERIFICATION.md`, `SUMMARY.md`, refreshed Experiment 03 Design IR/source-consumption artifacts, and current roadmap/spec constraints
- Allowed implementation claim: none; this is planning-only
- Forbidden implementation claim: package implementation, generated-output change, raster fallback reduction, visual mismatch improvement, stable mismatch reduction, promotion, accepted baseline replacement, final broad Experiment 03 acceptance, or global generator improvement
- Promotion evidence required: any later promotion requires separate promotion-readiness evidence, Visual Diff Hard Gate, Semantic Coverage Gate, Raster Fallback Budget, generated-source drift classification, holdout/cross-design evidence, and baseline-sync decision where relevant

## Generator Capability Work Mode

- Mode: promotion-readiness
- Why this mode: the change evaluates archived capability/source-understanding evidence and decides the next safe action without implementation or baseline mutation.
- Why other modes are excluded: `implementation-iteration` is excluded because no package or generated output changes are allowed; `baseline-sync` is excluded because no accepted baseline changes are allowed; `discovery-probe` is excluded because this consumes archived evidence rather than running isolated candidate interventions.
- Allowed actions: read archived evidence, classify coverage and residual blockers, score candidate next slices, update OpenSpec/GSD/architecture planning artifacts, and produce a follow-up-ready decision.
- Forbidden actions: edit `packages/**`, generated app output, provider artifacts, accepted baselines, screenshots/source, thresholds, or runtime generator behavior.
- Required evidence gates: archived evidence review, Semantic Coverage Gate interpretation, Raster Fallback Budget interpretation, Visual Diff Hard Gate boundary, source-drift boundary, `unclassified` blocker review, candidate scoring, rejected alternatives, and architecture drift check.
- Allowed claims: a post-internal-component-semantics impact assessment exists and selects or blocks the next safe slice.
- Forbidden claims: implementation completion, promotion, stable mismatch reduction, accepted baseline replacement, final broad Experiment 03 acceptance, visual improvement, raster fallback reduction, or global generator improvement.
- Output-affecting: no
- Visual Diff Hard Gate: not-applicable for this assessment; required for any later output-affecting implementation selected by this change.
- Stop/split conditions: stop if assessment requires package edits, page generation, visual evidence regeneration, provider refresh/token access, baseline mutation, threshold changes, or ad hoc probes.

## Goals

- Assess whether archived internal-component semantic extraction evidence is sufficient to choose a next downstream semantic-generation/project-generator slice.
- Quantify practical movement in semantic coverage, text/action readiness, internal component recognition, asset classification, fallback reliance, and remaining `unclassified` findings.
- Decide exactly one next safe outcome: `select-for-implementation`, `more-evidence-required`, `unclassified-blocked`, or `split-required`.
- Update `docs/architecture/project-generator-system-roadmap.md` so the Next OpenSpec Candidate reflects the current real next step.

## Non-Goals

- Do not edit `packages/**`.
- Do not generate pages, screenshots, visual diffs, or provider/Figma artifacts.
- Do not update accepted baselines, accepted screenshots, generated source, manifests, thresholds, or provider artifacts.
- Do not claim stable mismatch reduction, promotion, accepted baseline replacement, final broad Experiment 03 acceptance, visual improvement, fallback reduction, or global generator improvement.
- Do not implement the selected follow-up slice in this change.

## Proposed Change

Create a planning-only post-extraction assessment. The assessment will consume archived internal-component semantics evidence, compare extracted facts against remaining fallback reliance and `unclassified` findings, rank candidate next slices, and record a follow-up-ready decision in GSD evidence and the architecture roadmap. The OpenSpec delta strengthens `generator-capability-selection` so future post-internal-component extraction decisions cannot skip semantic coverage, raster fallback, compile-readiness, visual safety boundary, and claim-boundary checks.

## Capabilities

### New Capabilities

- None.

### Modified Capabilities

- `generator-capability-selection`: require post-internal-component-semantics impact assessment before selecting the next semantic-generation or project-generator slice.

## Minimum Slice Rationale

- Why this is the smallest safe change: it only assesses archived evidence and updates planning/decision artifacts before any new output-affecting implementation.
- Why broader work is deferred: downstream generator compilation, additional upstream extraction, discovery probes, baseline sync, and promotion each require separate work modes and evidence gates.
- What would make this change stop, split, or be re-scoped: needing package edits, new screenshots, provider/token access, threshold changes, baseline mutation, candidate probe outputs, or broad generator rewrite decisions.

## Affected Projects

- Project: project-generator
- Reason: determines the next semantic-generation/project-generator capability slice from Experiment 03 evidence.
- Boundary impact: planning/evidence only; no `packages/project-generator/**` or other `packages/**` edits in this change.

## Success Criteria

- The assessment records the extracted internal-component metrics, remaining `unclassified` findings, fallback reliance, and compile-readiness interpretation.
- The assessment scores candidate next slices and records rejected alternatives.
- The assessment exits with exactly one of `select-for-implementation`, `more-evidence-required`, `unclassified-blocked`, or `split-required`.
- `docs/architecture/project-generator-system-roadmap.md` names the current real next OpenSpec candidate after this assessment.
- OpenSpec validation, Agent Fabric doctor/generate checks, handoff checks, and `git diff --check` pass.
- No `packages/**`, generated output, provider artifacts, accepted baselines, screenshots/source, or thresholds are changed.

## Issue Analysis Governance

- Required: yes
- Reason: this change analyzes evidence sufficiency, claim boundaries, residual blockers, and next workflow routing after semantic extraction.
- Problem Type: evidence sufficiency / generator capability selection / claim-boundary governance
- Affected Gate: Semantic Coverage Gate, Raster Fallback Budget, Visual Diff Hard Gate interpretation, generated-source drift boundary, and next-slice selection gate
- Allowed Claims: bounded post-internal-component-semantics assessment exists and identifies the next action
- Forbidden Claims: package implementation, generated-output change, stable mismatch reduction, promotion, accepted baseline replacement, final broad Experiment 03 acceptance, fallback reduction, visual improvement, or global generator improvement

## Visual Diff Hard Gate

- Required: no
- Reason: this change is non-output-affecting and only consumes archived evidence; generated page output cannot change.
- Required evidence when `yes`: N/A.
- Blocking rule: if the assessment discovers missing or inconsistent visual evidence needed for a downstream output-affecting selection, it must return `more-evidence-required` rather than proceed to implementation or claim readiness.

## Drift Expectations

- Architecture docs expected to change: `docs/architecture/project-generator-system-roadmap.md` should update `Next OpenSpec Candidate` after the assessment decision.
- OpenSpec specs expected to change: `generator-capability-selection` delta only.
- Agent required reads expected to change: no runtime instruction changes expected.
- Evidence or baseline expected to change: GSD assessment artifacts only; no accepted baselines, generated evidence artifacts, provider artifacts, screenshots, or thresholds.

## Open Questions

- None; if archived evidence is insufficient, the assessment must return `more-evidence-required`, `unclassified-blocked`, or `split-required` instead of broadening scope.
