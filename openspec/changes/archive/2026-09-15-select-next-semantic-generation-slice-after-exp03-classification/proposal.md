# Proposal: select-next-semantic-generation-slice-after-exp03-classification

## Problem

Experiment 03 now has explicit semantic/fallback evidence after `classify-experiment-03-semantic-section-components`, but the evidence still shows the page output is heavily fallback-assisted: section semantic coverage is 7/110, text DOM readiness is 0/14, component recognition is 7/49, and visual-region fallback reliance remains 103/110.

The project needs to choose the next smallest semantic-generation slice from this evidence before implementing more generator behavior. Without a governed selection step, the next implementation could drift into a broad rewrite, visual-only polishing, fallback promotion, baseline replacement, or an ungrounded mismatch-improvement claim.

## Change Classification

- Risk level: low
- Change type: contract | verification | planning
- Minimum loop applicability: Characterize the archived Experiment 03 semantic/fallback metrics; Select exactly one next slice or return a blocked decision; Contract the decision fields and allowed claims; Compile decision evidence only in OpenSpec/GSD artifacts; Prove with OpenSpec/Fabric validation, protected-scope checks, and explicit Visual Diff Hard Gate non-applicability.

## Affected Foundations

- Layered problem space plus `unclassified`: consumes source-backed semantic metrics and unresolved fallback findings to choose the next problem-space slice instead of hiding uncertainty.
- Authoritative Design IR contract: treats `DesignIrSection.semantic` and `DesignIrCoverage.semantic` as decision inputs, not as proof that downstream code generation has improved.
- Deterministic generator compilation seam: selects one future seam but does not implement or mutate `project-generator` in this change.
- Visual evidence and regression acceptance: keeps visual safety, semantic coverage, fallback budget, promotion, baseline replacement, and stable mismatch reduction as separate claims.

## Decision Context

- Applies to generator capability governance: yes
- Source decision change: archived `classify-experiment-03-semantic-section-components`
- Decision status: provisional
- Candidate capability: to be selected by this change from a bounded candidate pool
- Problem-space category: semantic coverage; text DOM readiness; component recognition; asset-vs-raster distinction; layout composition; `unclassified`
- Open `unclassified` findings: 103/110 fallback-backed Experiment 03 sections remain degraded/unclassified for semantic acceptance.
- Evidence consumed: `.planning/phases/classify-experiment-03-semantic-section-components/SEMANTIC_CLASSIFICATION_EVIDENCE.md`, `.planning/phases/classify-experiment-03-semantic-section-components/VERIFICATION.md`, archived Experiment 03 visual evidence, and `docs/architecture/project-generator-system-roadmap.md`.
- Allowed implementation claim: none; this is planning/selection only.
- Forbidden implementation claim: generator promotion, accepted baseline replacement, stable mismatch reduction, final broad Experiment 03 acceptance, global generator improvement, or output improvement.
- Promotion evidence required: separate later promotion-readiness change with cross-design/holdout evidence, Visual Diff Gate, Semantic Coverage Gate, Raster Fallback Budget, generated-source drift classification, and explicit promotion decision.

## Generator Capability Work Mode

- Mode: promotion-readiness
- Why this mode: the change evaluates archived evidence to choose, defer, or block the next generator/source-understanding capability slice without editing business code.
- Why other modes are excluded: implementation-iteration would change code; baseline-sync would update accepted artifacts; discovery-probe would run isolated experiments rather than decide from archived classification evidence.
- Allowed actions: read archived evidence, score candidate slices, record a selection/defer/more-evidence-required decision, update OpenSpec/GSD planning artifacts, and update roadmap/planning docs if needed.
- Forbidden actions: modify `packages/**`, regenerate pages, change generated output, update accepted baselines, update provider artifacts, change visual thresholds, hand-edit generated app code, or claim promotion/stable mismatch reduction/final acceptance.
- Required evidence gates: candidate scoring matrix, metric baseline citation, rejected alternatives, allowed/forbidden claims, Visual Diff Hard Gate non-applicability, Semantic Coverage Gate impact expectation, Raster Fallback Budget impact expectation, protected-scope check, OpenSpec/Fabric validation.
- Allowed claims: one next slice is selected, deferred, or blocked with evidence; implementation remains pending.
- Forbidden claims: capability implemented, generated output improved, stable mismatch reduced, promotion ready, accepted baseline replaced, final broad Experiment 03 accepted, or global generator improved.
- Output-affecting: no
- Visual Diff Hard Gate: not-applicable
- Stop/split conditions: stop if evidence cannot rank candidates; split if implementation or probe evidence is required; create a later implementation or discovery-probe change instead of folding it into this selection change.

## Goals

- Select exactly one next minimal semantic-generation slice, or return `more-evidence-required` / `unclassified-blocked` if evidence cannot justify a selection.
- Use the archived baseline metrics: section semantic coverage 7/110, text DOM readiness 0/14, component recognition 7/49, fallback reliance 103/110.
- Compare at least four candidate classes: upstream semantic extraction, downstream semantic rendering for source-backed sections, asset-vs-raster reduction, and bounded layout/component recognition.
- Record expected metric movement and claim boundaries for the selected follow-up.

## Non-Goals

- Do not modify `packages/**`.
- Do not generate pages or visual evidence.
- Do not update accepted baselines, screenshots, generated source, provider artifacts, or visual thresholds.
- Do not claim promotion, stable mismatch reduction, accepted baseline replacement, final broad Experiment 03 acceptance, or global project-generator improvement.

## Proposed Change

Create an OpenSpec/GSD selection change that consumes the archived Experiment 03 semantic classification evidence and produces a decision artifact for the next smallest semantic-generation slice. The decision must rank candidates by semantic coverage impact, fallback-budget impact, implementation boundary, Visual Diff risk, determinism, and whether the slice can be verified without broad rewrite.

## Capabilities

### New Capabilities

- None.

### Modified Capabilities

- `generator-capability-selection`: add requirements for post-semantic-classification slice selection and candidate decision evidence.

## Minimum Slice Rationale

- Why this is the smallest safe change: selecting the next slice before implementation prevents broad rewrite, fallback promotion, and visual-only optimization drift.
- Why broader work is deferred: implementation requires a separate work mode and fresh gates once the selected seam is known.
- What would make this change stop, split, or be re-scoped: insufficient evidence to rank candidates, need for new visual/probe evidence, or need to modify `packages/**`.

## Affected Projects

- Project: workflow/planning and generator strategy
- Reason: this change selects the next generator/source-understanding slice from archived evidence.
- Boundary impact: no package implementation boundary is crossed.

## Success Criteria

- A decision artifact ranks candidate slices and selects exactly one next safe follow-up or records a fail-closed blocked decision.
- OpenSpec delta spec records selection contract and claim boundaries.
- GSD evidence cites metrics, rejected alternatives, allowed/forbidden claims, and next safe change.
- OpenSpec/Fabric validation passes.
- Protected-scope checks confirm no `packages/**`, generated output, baselines, provider artifacts, or thresholds were changed.

## Issue Analysis Governance

- Required: yes
- Reason: this change addresses an evidence sufficiency and workflow routing issue affecting semantic gates, promotion boundaries, and future capability selection.
- Problem Type: Evidence Gap + Workflow Routing Gate + Capability Selection Gate
- Affected Gate: Semantic Coverage Gate, Raster Fallback Budget, Visual Diff Hard Gate boundary, Promotion Gate, Baseline Sync Gate
- Allowed Claims: selection/defer/blocked decision only.
- Forbidden Claims: implementation complete, promotion, stable mismatch reduction, accepted baseline replacement, final broad acceptance, global improvement.

## Visual Diff Hard Gate

- Required: no
- Reason: this selection change does not modify generated page output or claim visual-fidelity/mismatch improvement.
- Required evidence when `yes`: not applicable for this change; a later output-affecting implementation must provide generated project artifacts, browser render evidence, target/generated screenshots, visual diff report, threshold, viewport, command, timestamp, and artifact paths.
- Blocking rule: if this change starts generating output or making mismatch-improvement claims, stop and split into an implementation/probe change with Visual Diff Hard Gate.

## Drift Expectations

- Architecture docs expected to change: maybe `docs/architecture/project-generator-system-roadmap.md` after decision, to record the selected next implementation candidate.
- OpenSpec specs expected to change: `openspec/specs/generator-capability-selection/spec.md` via delta.
- Agent required reads expected to change: no.
- Evidence or baseline expected to change: phase-scoped GSD decision evidence only; no accepted evidence or baselines.

## Open Questions

- None.
