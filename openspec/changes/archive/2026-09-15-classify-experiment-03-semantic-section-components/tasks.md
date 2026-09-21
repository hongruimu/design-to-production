# Tasks: classify-experiment-03-semantic-section-components

## Change Guardrails

- [x] Preserve source-of-truth ownership: OpenSpec requirements, GSD evidence, `design-understanding` implementation, no `project-generator` changes unless split.
- [x] Confirm this is source-understanding-first and does not treat fallback imagery as semantic proof.
- [x] Verify forbidden behavior has checks: no accepted baseline, threshold, provider artifact, or hand-edited generated app changes.
- [x] Check relevant docs/specs before implementation.
- [x] Back completion claims with fresh verification evidence.
- [x] Classify Visual Diff Hard Gate as required for output-affecting evidence.
- [x] Apply issue analysis governance for fallback/semantic gate impact.

## Generator Capability Work Mode

- [x] Declare mode `implementation-iteration`.
- [x] Record why promotion-readiness, baseline-sync, and discovery-probe are excluded.
- [x] Record allowed/forbidden actions, required gates, allowed/forbidden claims, output-affecting status, and split conditions.
- [x] Keep implementation completion, semantic acceptance, promotion, baseline replacement, and mismatch reduction separate.
- [x] Stop and split if `packages/project-generator/**` changes are required.

## Issue Analysis Governance

- [x] Classify the issue as Acceptance Gap, Evidence Gap, Implementation Gap, and possible Architecture Drift.
- [x] Map affected gates: Semantic Coverage Gate, Raster Fallback Budget, Visual Diff Hard Gate, Capability Effect Gate, Workflow Routing Gate.
- [x] Record observed evidence from `SEMANTIC_CODE_GENERATION_GATE.md` and `POST_PASS_FALLBACK_RELIANCE.md`.
- [x] Record root cause or `Unclassified`, adversarial objections, decision, minimal fix, durable fix, and verification evidence.
- [x] Record allowed and forbidden claims.

## Decision Governance

- [x] Confirm decision context selects source-understanding-first semantic classification.
- [x] Map selected capability to content/semantics, component recognition, asset-vs-raster, layout intent, and `unclassified` categories.
- [x] Ensure high-impact `unclassified` findings block semantic acceptance and promotion.
- [x] Evaluate visual safety, semantic coverage, capability effect, promotion, baseline replacement, and final acceptance separately.
- [x] Avoid hard-coding Experiment 03 source ids except as provenance.

## Characterize

- [x] Inventory Experiment 03 Design IR/source artifacts and choose a bounded high-value section/component subset.
- [x] Record current semantic coverage, text DOM readiness, component recognition, asset-vs-raster classification, fallback ratio, and `unclassified` baseline.
- [x] Identify implementation files under `packages/design-understanding/**` and existing patterns.
- [x] Confirm protected scopes are not silently crossed.
- [x] Record source evidence limitations and unsupported regions.

## Select

- [x] Confirm the smallest implementation seam and why broader section coverage is deferred.
- [x] Record rejected alternatives: generator-side inference, fallback promotion, broad rewrite, baseline update, visual-only improvement.
- [x] Define stop/split conditions for project-generator needs, insufficient source evidence, or blocked visual evidence.

## Contract

- [x] Implement or update Design IR semantic evidence contract for section role, component kind, text hierarchy, action/button labels, asset references, repeat/list groups, layout intent, provenance, confidence, ambiguity, and `unclassified` findings.
- [x] Define coverage evidence fields and artifact paths.
- [x] Preserve backwards compatibility and degraded fallback behavior.
- [x] Run `openspec validate classify-experiment-03-semantic-section-components --strict`.

## Implementation

- [x] Implement focused `packages/design-understanding/**` modules; do not dump broad logic into `index.ts`.
- [x] Add/update tests or fixture checks for semantic classification.
- [x] Update Experiment 03 Design IR/source-consumption workflow evidence as needed.
- [x] Do not edit `packages/project-generator/**`, accepted baselines, provider artifacts, thresholds, or generated app by hand.

## Verification

- [x] Run targeted tests for changed `design-understanding` code.
- [x] Run Experiment 03 source-consumption/Design IR evidence workflow.
- [x] If generated output changes, run Experiment 03 visual evidence and record target/generated screenshots, visual diff, threshold, viewport, command, timestamp, result, and artifact paths.
- [x] Run OpenSpec status/validation, Agent Fabric doctor/generate checks, and protected-scope checks.
- [x] Record semantic coverage and fallback ratio movement without claiming stable mismatch reduction or promotion.

## Architecture Drift Check

- [x] Confirm architecture docs and OpenSpec specs match implemented behavior or update docs.
- [x] Confirm `AGENTS.md` required reads still match registry or regenerate runtime instructions.
- [x] Confirm Semantic Coverage Gate and Raster Fallback Budget are not bypassed.
- [x] Confirm Visual Diff Hard Gate remains required for output-affecting changes.
- [x] Confirm skipped checks include reasons.
