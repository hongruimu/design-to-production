# Design: compile-exp03-announcement-text-action-semantics

## Overview

This change is the first downstream compile slice after `extract-exp03-fallback-section-text-dom-semantics`. It turns selected source-backed text/action facts from fallback-backed Experiment 03 announcement/cookie/banner-like sections into real DOM/CSS, while keeping unsupported semantics on legacy fallback.

This is output-affecting generator work, so implementation cannot complete without Visual Diff Hard Gate evidence and semantic/raster fallback evidence.

## Five-Step Loop

### 1. Characterize

- Read archived extraction evidence at `.planning/phases/extract-exp03-fallback-section-text-dom-semantics/TEXT_DOM_SEMANTIC_EXTRACTION.md`.
- Inspect refreshed Experiment 03 Design IR page artifacts under `examples/experiment-03-synkra/artifacts/design-ir/pages/*.json`.
- Identify candidate announcement/cookie/banner-like sections with `semantic.textHierarchy`, `semantic.actionLabels`, or button-like `semantic.components`.
- Record current evidence: section semantic coverage `7/110`, text DOM readiness `42/49`, component recognition `49/49`, fallback reliance `103/110`.

### 2. Select

- Choose one supported section family predicate, expected to be announcement/cookie/banner-like sections with explicit source-backed text/action facts.
- Select the smallest `packages/project-generator/**` seam that can compile those facts without a broad layout compiler rewrite.
- Reject sections requiring source-understanding changes, provider refresh, broad layout stack inference, asset/vector recognition, or page-template semantics.

### 3. Contract

- Add `project-generator-text-action-semantics` as a new capability contract.
- Define allowed inputs: explicit text hierarchy, action labels, semantic components, source bounds or safe placement metadata, provenance, confidence, ambiguity, and fallback facts.
- Define unsupported behavior: preserve legacy fallback and record degraded/unsupported/`unclassified` reason.
- Define evidence: Visual Diff Hard Gate, Semantic Coverage Gate, Raster Fallback Budget, generated-source drift classification, generated source manifest, and protected claims.

### 4. Compile

- Implement focused modules under `packages/project-generator/**`; do not dump broad logic into `index.ts`.
- Preserve public generator entrypoints and legacy fallback behavior for sections outside the predicate.
- Add targeted tests for supported text/action facts, unsupported fallback preservation, no benchmark-specific keying, and report evidence.
- Generate Experiment 03 output through existing workflow entrypoints, not by hand-editing generated app business code.

### 5. Prove

- Run targeted project-generator tests.
- Run Experiment 03 generation/visual evidence workflow.
- Record generated project artifacts, browser render evidence, target/generated screenshots, visual diff report, thresholds, viewports, command, timestamp, and result.
- Record semantic/fallback movement separately from visual diff safety.
- Run OpenSpec validation, Agent Fabric doctor/generate checks, protected-scope checks, and generated-source drift classification.

## Work Mode

- Mode: `implementation-iteration`.
- Why: this change modifies `packages/project-generator/**` and output generation behavior in a bounded slice.
- Output-affecting: yes.
- Visual Diff Hard Gate: required.
- Forbidden claims: promotion, stable mismatch reduction, accepted baseline replacement, final broad Experiment 03 acceptance, global generator improvement, or universal semantic generation success.

## Implementation Boundary

Allowed:

- `packages/project-generator/**` focused modules and tests.
- Experiment 03 generated output and visual evidence produced by existing workflow commands.
- GSD/OpenSpec phase evidence.

Forbidden unless split:

- `packages/design-understanding/**`.
- `packages/source-adapters/**` and provider source refresh/mutation.
- Accepted baselines/screenshots/generated source.
- Visual threshold changes.
- Hand edits to generated app business code.
- Broad layout compiler rewrite.

## Evidence Outputs

Implementation should produce at least:

- `.planning/phases/compile-exp03-announcement-text-action-semantics/TEXT_ACTION_SEMANTIC_COMPILE.md`
- `.planning/phases/compile-exp03-announcement-text-action-semantics/VERIFICATION.md`
- `.planning/phases/compile-exp03-announcement-text-action-semantics/SUMMARY.md`

## Architecture Drift Control

- Update `docs/architecture/project-generator-system-roadmap.md` only after implementation evidence exists.
- Do not update agent runtime instructions unless a stable workflow rule changes.
- Do not change accepted baselines in this implementation-iteration change.

## Risks

- Risk: visual diff regresses because real DOM/CSS cannot yet match raster fallback.
  - Mitigation: Visual Diff Hard Gate blocks completion; stop at `effect-evidence-required` rather than relaxing thresholds.
- Risk: generator overfits to Experiment 03 identifiers.
  - Mitigation: require predicate based only on Design IR facts and add test coverage for no benchmark-specific keying.
- Risk: semantic metrics are overstated by raster fallback.
  - Mitigation: report semantic DOM/CSS coverage separately from raster fallback ratio; unresolved fallback remains degraded.
- Risk: scope expands into layout stack or source-understanding work.
  - Mitigation: stop/split if section placement cannot be compiled from existing Design IR facts.

## Rollout

- Migration: none.
- Compatibility: unsupported sections use legacy fallback.
- Fallback: unresolved regions remain deterministic fallback with degraded evidence.
