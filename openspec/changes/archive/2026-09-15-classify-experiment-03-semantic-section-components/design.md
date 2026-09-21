# Design: classify-experiment-03-semantic-section-components

## Overview

Implement a bounded source-understanding slice that turns selected Experiment 03 Figma/source evidence into explicit Design IR semantic section and component facts. This change should reduce reliance on raster fallback by improving upstream semantic evidence, not by making `project-generator` infer semantics from images.

The implementation must stay inside `packages/design-understanding/**` unless it is split. If TypeScript package files are changed, implementation should use focused modules rather than adding broad logic to `index.ts`.

## Five-Step Loop

### 1. Characterize

- Current behavior, evidence, or baseline: Experiment 03 visual evidence passes but 103/110 sections are visual-region fallback-backed.
- Problem boundary: semantic facts are missing upstream, so downstream generation cannot produce maintainable DOM/CSS/component structure.
- Known unknowns or `unclassified` items: exact section subset and confident component labels must be chosen from source evidence during execution; unsupported regions remain `unclassified`.

### 2. Select

- Selected smallest safe slice: classify a bounded set of high-value Experiment 03 section/component-like regions in `design-understanding`.
- Alternatives rejected: project-generator rewrite, baseline update, visual-only polish, fallback promotion, full Experiment 03 semantic acceptance.
- Selection evidence: semantic gate evidence, fallback reliance report, design-understanding ownership model, Design IR contract.

### 3. Contract

- API, CLI, schema, artifact, or documentation contract changes: Design IR/semantic evidence must expose section role, component kind, text hierarchy, action/button labels, asset references, repeat/list relationships, layout group intent, provenance, confidence, ambiguity, and `unclassified` findings.
- Compatibility and migration expectations: legacy Design IR consumers must continue to work; new facts should be additive where possible.
- Unsupported, degraded, or legacy behavior: fallback-backed or ambiguous regions remain degraded/unclassified and do not count as semantic success.

### 4. Compile

- Implementation seam or documentation landing point: focused modules in `packages/design-understanding/src/**` plus Experiment 03 workflow/evidence updates if needed.
- Fallback or rollback path: preserve existing source-consumption and visual-region fallback behavior as degraded fallback.
- Module boundaries and ownership: `design-understanding` owns classification; `project-generator` remains protected until a later change compiles explicit IR facts.

### 5. Prove

- Verification commands or skipped-check rationale: run relevant tests, Experiment 03 source-consumption/visual evidence commands when no credentials are required, OpenSpec validation, Agent Fabric checks, and protected-scope checks.
- Evidence to capture: semantic coverage metrics, fallback ratio movement, `unclassified` findings, generated-output Visual Diff Gate if output changes, source/generator boundary review.
- Visual diff hard gate: required if refreshed generated output is produced; missing or blocked visual evidence prevents handoff completion.
- Regression, holdout, or hard-guard expectations: no promotion, no baseline replacement, no stable mismatch-reduction claim.

## Generator Capability Work Mode

- Mode: implementation-iteration
- Why this mode: bounded source-understanding implementation may affect Design IR and generated output evidence.
- Why other modes are excluded: not promotion-readiness, not baseline-sync, not discovery-probe.
- Mode-specific design constraints: write first to `packages/design-understanding/**`, preserve `packages/project-generator/**`, keep fallback degraded, report semantic gate metrics.
- Evidence gates this design must satisfy: Semantic Coverage Gate, Raster Fallback Budget reporting, Visual Diff Hard Gate for output, OpenSpec/Fabric validation, protected-scope checks.
- Claims this design intentionally does not make: promotion, stable mismatch reduction, accepted baseline replacement, final broad Experiment 03 acceptance, global generator improvement.
- Stop/split conditions: split if `project-generator` changes are needed, if source evidence is insufficient, if provider token commands are needed, or if visual evidence cannot be produced.

## Issue Analysis Governance

- Trigger conditions: fallback-heavy visual pass must be reduced through semantic code generation evidence.
- Problem types: Acceptance Gap, Evidence Gap, Implementation Gap, potential Architecture Drift.
- Affected gates: Semantic Coverage Gate, Raster Fallback Budget, Visual Diff Hard Gate, Capability Effect Gate, Workflow Routing Gate.
- Ownership routing: OpenSpec contract; GSD execution evidence; design-understanding implementation; architecture docs only if stable pattern changes.
- Allowed claims: bounded semantic classification implemented and measured.
- Forbidden claims: promotion, baseline replacement, stable mismatch reduction, final broad Experiment 03 acceptance, global improvement.

## Contracts

- API or CLI contract: no new public CLI required unless existing Experiment 03 workflow needs a semantic evidence mode.
- Data contract: metrics and Design IR facts listed in the delta spec must be emitted with provenance/confidence/ambiguity.
- Runtime instruction contract: no AGENTS.md change expected.

## Architecture Drift Control

- Relevant architecture docs reviewed: `design-understanding.md`, `design-ir.md`, `project-generator.md`, `project-generator-system-roadmap.md`, `semantic-code-generation-acceptance` spec.
- Architecture docs requiring updates: only if implementation creates stable new Design IR semantics not already documented.
- OpenSpec specs requiring updates: `figma-to-design-ir-generation-quality` delta spec.
- Agent registry or required reads requiring updates: not expected.
- Evidence, baseline, or artifact policy requiring updates: phase-scoped semantic evidence only; no accepted baseline changes.
- Effect drift status: output-affecting, so Visual Diff Gate is required if generated output is refreshed.
- Accepted drift, if any, with reason and follow-up: none planned.

## Alternatives Considered

- Option: implement generator-side recognition from fallback images.
- Trade-off: violates ownership; semantics belong in Design IR.

- Option: continue with visual-region fallback.
- Trade-off: preserves visual pass but fails semantic gate.

- Option: classify all Synkra sections at once.
- Trade-off: too broad; bounded high-value slice is safer.

## Risks

- Risk: labels become heuristic or experiment-specific.
- Mitigation: require source evidence, provenance, confidence, and no hard-coding by file/node/page identity except provenance.

- Risk: semantic coverage improves but visual diff regresses.
- Mitigation: Visual Diff Hard Gate remains required before completion.

- Risk: exact metrics are hard to compute.
- Mitigation: emit numerator/denominator and keep uncertain regions `unclassified`.

## Rollout

- Migration: additive Design IR facts where possible.
- Compatibility: legacy fallback remains degraded behavior.
- Fallback: if semantic classification cannot be proven, stop with `unclassified` evidence and select a smaller source-evidence slice.
