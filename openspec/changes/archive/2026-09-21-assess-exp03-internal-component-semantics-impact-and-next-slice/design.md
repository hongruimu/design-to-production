# Design: assess-exp03-internal-component-semantics-impact-and-next-slice

## Overview

This change delivers a planning-only assessment that consumes the archived `extract-exp03-internal-component-semantics-for-fallback-sections` evidence and decides the next safe semantic-generation/project-generator slice. The design deliberately separates evidence interpretation from implementation so that source-understanding progress is not mistaken for generated output success.

The assessment should produce a GSD evidence artifact, update the roadmap, and leave implementation to a later explicit change.

## Five-Step Loop

### 1. Characterize

- Current behavior, evidence, or baseline: archived internal-component semantics evidence records 14 Experiment 03 Design IR page/viewport artifacts, 110 sections, 7 source-backed sections, 103 degraded/fallback-backed sections, 28 internal components, 14 internal text facts, 14 action labels, 0 internal asset classifications, 75 remaining `internal component semantics unavailable` findings, component recognition `77/77`, and text DOM readiness `56/63`.
- Problem boundary: decide whether this evidence is sufficient for a downstream generator compile slice or whether the next step should remain upstream/source-understanding or blocked.
- Known unknowns or `unclassified` items: high remaining fallback reliance, remaining internal-component unavailability, no internal asset classification movement, and unclear compile-readiness breadth across non-announcement sections.

### 2. Select

- Selected smallest safe slice: assessment-only next-slice decision; no package implementation.
- Alternatives rejected: direct generator implementation, direct fallback retirement, baseline sync, discovery probe, provider refresh, broad layout compiler rewrite, and visual-only optimization.
- Selection evidence: archived GSD phase artifacts, refreshed Design IR/source-consumption reports, roadmap constraints, and current `generator-capability-selection` spec requirements.

### 3. Contract

- API, CLI, schema, artifact, or documentation contract changes: add an OpenSpec delta requiring post-internal-component-semantics assessment before next slice selection; produce a GSD assessment artifact with candidate scoring and decision.
- Compatibility and migration expectations: no runtime API, package, generated app, baseline, or provider artifact changes.
- Unsupported, degraded, or legacy behavior: unsupported facts remain `unclassified`; fallback-heavy visual pass remains degraded evidence, not semantic success.

### 4. Compile

- Implementation seam or documentation landing point: GSD assessment files under `.planning/phases/assess-exp03-internal-component-semantics-impact-and-next-slice/`, OpenSpec change artifacts, and `docs/architecture/project-generator-system-roadmap.md` Next OpenSpec Candidate update.
- Fallback or rollback path: if evidence is insufficient, record `more-evidence-required`, `unclassified-blocked`, or `split-required` rather than selecting implementation.
- Module boundaries and ownership: OpenSpec owns requirement contract; GSD owns evidence and decision; architecture roadmap owns durable next-step direction; no `packages/**` ownership is touched.

### 5. Prove

- Verification commands or skipped-check rationale: run OpenSpec validation/status, Agent Fabric doctor/generate checks, handoff checks, and `git diff --check`.
- Evidence to capture: source evidence references, current metrics, candidate scoring table, rejected alternatives, allowed/forbidden claims, and architecture drift check.
- Visual diff hard gate: not-applicable; generated output cannot change. Any later output-affecting implementation selected by this assessment must satisfy Visual Diff Hard Gate with generation, browser render, target screenshot, generated screenshot, visual diff/mismatch report, threshold, viewport, command, timestamp, and artifact paths.
- Regression, holdout, or hard-guard expectations: do not use this assessment as implementation, visual delta, holdout, promotion, or baseline-sync evidence.

## Generator Capability Work Mode

- Mode: promotion-readiness
- Why this mode: it evaluates archived evidence and decides next safe action while preserving implementation/promotion/baseline boundaries.
- Why other modes are excluded: implementation-iteration is excluded because no `packages/**` edits are allowed; baseline-sync is excluded because no baselines change; discovery-probe is excluded because no isolated interventions or candidate probes run.
- Mode-specific design constraints: planning-only, evidence-citing, one primary decision outcome, explicit rejected alternatives, no package/output mutation.
- Evidence gates this design must satisfy: archived evidence review, Semantic Coverage Gate interpretation, Raster Fallback Budget interpretation, Visual Diff Hard Gate boundary, generated-source drift boundary, `unclassified` blocker review, candidate scoring, and architecture drift check.
- Claims this design intentionally does not make: implementation completion, promotion, stable mismatch reduction, accepted baseline replacement, final broad Experiment 03 acceptance, visual improvement, raster fallback reduction, or global generator improvement.
- Stop/split conditions: package edits, page generation, visual evidence regeneration, provider refresh/token access, baseline mutation, threshold edits, discovery probes, or broad implementation decisions.

## Issue Analysis Governance

- Trigger conditions: evidence sufficiency, claim boundaries, residual blockers, routing, or gate interpretation affect the selected next slice.
- Problem types: evidence sufficiency, generator capability selection, semantic coverage interpretation, fallback budget interpretation, `unclassified` blocker handling, claim-boundary governance.
- Affected gates: Semantic Coverage Gate, Raster Fallback Budget, Visual Diff Hard Gate boundary, generated-source drift boundary, and next-slice selection gate.
- Ownership routing: OpenSpec records durable selection requirements, GSD records assessment evidence, architecture roadmap records the durable next candidate, Agent Fabric validates bridge/drift.
- Allowed claims: assessment exists and identifies the next action.
- Forbidden claims: implementation, generated-output change, promotion, stable mismatch reduction, accepted baseline replacement, final broad Experiment 03 acceptance, fallback reduction, visual improvement, or global generator improvement.

## Contracts

- API or CLI contract: no runtime API/CLI changes; use existing OpenSpec/GSD/Fabric workflow commands.
- Data contract: assessment artifact must cite the archived evidence paths and record metrics, candidates, decision outcome, allowed claims, forbidden claims, and next candidate.
- Runtime instruction contract: no agent registry or runtime instruction changes expected.

## Architecture Drift Control

- Relevant architecture docs reviewed: `docs/architecture/project-generator-system-roadmap.md`, `docs/architecture/project-generator.md`, and `docs/architecture/project-generator-capability-system-adversarial-review.md` when executing the assessment.
- Architecture docs requiring updates: `docs/architecture/project-generator-system-roadmap.md` Next OpenSpec Candidate after the decision.
- OpenSpec specs requiring updates: `generator-capability-selection` delta only.
- Agent registry or required reads requiring updates: none expected.
- Evidence, baseline, or artifact policy requiring updates: GSD assessment evidence only; no baselines or generated evidence artifacts.
- Effect drift status: non-output-affecting; no visual/mismatch effect claims allowed.
- Accepted drift, if any, with reason and follow-up: none expected; if evidence is insufficient, record blocker and follow-up.

## Alternatives Considered

- Option: directly implement downstream project-generator compile of internal component facts.
- Trade-off: faster implementation but risks using narrow facts as broad compile-readiness and bypassing assessment gates.

- Option: continue upstream extraction without assessment.
- Trade-off: may improve Design IR but could ignore a sufficiently small downstream opportunity.

- Option: run discovery probes.
- Trade-off: useful when candidates are unclear, but current task first needs archived evidence assessment and may select a deterministic follow-up without probes.

- Option: baseline sync or promotion-readiness for previous visual pass.
- Trade-off: not relevant because this change does not prove stable visual improvement or accepted baseline readiness.

## Risks

- Risk: assessment becomes a disguised implementation plan.
- Mitigation: tasks forbid `packages/**`, generated output, provider artifacts, baselines, screenshots, and thresholds.

- Risk: source-understanding progress is overstated as semantic generation success.
- Mitigation: forbidden claims explicitly block fallback reduction, visual improvement, promotion, baseline replacement, final acceptance, and global improvement.

- Risk: remaining `unclassified` findings are ignored to force a candidate.
- Mitigation: spec requires `more-evidence-required`, `unclassified-blocked`, or `split-required` when blockers can change candidate selection.

## Rollout

- Migration: none.
- Compatibility: no runtime or data contract mutation; all effects are planning/evidence artifacts.
- Fallback: if no safe implementation candidate exists, record `more-evidence-required`, `unclassified-blocked`, or `split-required` and update roadmap accordingly.
