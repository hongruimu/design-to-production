# Retire Fallback Implementation Evidence

## Work Mode

- Mode: `implementation-iteration`.
- Output-affecting: yes.
- Scope: `packages/project-generator/**` plus generated Experiment 03 evidence.
- Other modes excluded: not `promotion-readiness`, not `baseline-sync`, not `discovery-probe`.

## Starting Evidence Consumed

- Selection decision: `.planning/phases/assess-exp03-text-action-semantic-compile-impact-and-next-slice/TEXT_ACTION_COMPILE_IMPACT_ASSESSMENT.md`.
- Prior compile evidence: `.planning/phases/compile-exp03-announcement-text-action-semantics/TEXT_ACTION_SEMANTIC_COMPILE.md`.
- Prior Text/Action compile metrics: 28 announcement/cookie/banner-like sections emitted real DOM/CSS overlays, 28 text facts, 14 action facts.
- Prior Experiment 03 visual matrix: 14/14 targets passed, max mismatch `0.007827812643958012` under threshold `0.01`.
- Prior raster fallback reliance: `103/110` sections retained `visual-region-fallback`.

## Implementation

- Added focused module: `packages/project-generator/src/text-action-fallback-retirement.ts`.
- Wired `project-generator` to compute `textActionFallbackRetirementReport` after Text/Action Semantics support classification.
- Rendering now omits `visual-region-fallback` only when the section passes the retirement predicate.
- Generated asset collection now skips visual-region fallback assets for retired sections.
- Existing fallback rendering remains unchanged for unsupported, unsafe, incomplete, ambiguous, or out-of-scope sections.

## Retirement Predicate

A section can retire visual-region fallback only when all of the following are true:

- The section already satisfies Text/Action Semantics support.
- It has source-backed text/action facts.
- Every supported fact has matching nested content with source or relative bounds.
- Section visual style is simple and source-backed.
- Source bounds are desktop-wide (`width >= 768`) to avoid mobile visual-risk discovered during verification.
- No unsupported semantic component labels remain outside covered text/action facts.
- The decision does not use experiment id, file key, node id, page name, route name, or screenshot-only observations.

## Issue Analysis: Mobile Visual Diff Regression

Problem: Initial fallback retirement applied to mobile announcement bars and failed Visual Diff Hard Gate.
Problem Type: `Implementation Defect` + `Evidence Gap`.
Affected Gate: Visual Diff Hard Gate, Semantic Coverage Gate, Raster Fallback Budget, Archive Gate.
Evidence Observed: elevated visual run `experiment-03-2026-09-20T12-58-44-547Z` completed browser capture but blocked on about-mobile mismatch `0.0158` and blog-mobile mismatch `0.0122`, both above threshold `0.01`.
First-Principles Impact: removing a raster fallback is only safe when the replacement DOM/CSS is visually equivalent enough for the configured page/viewport matrix; semantic improvement cannot bypass visual safety.
Root Cause: the first predicate allowed mobile-width sections where the source-backed text/action facts did not recreate enough top-bar visual detail and spacing to remain under threshold.
Adversarial Objections: a threshold pass on desktop does not prove mobile safety; retaining mobile fallback reduces semantic movement; weakening the threshold would bypass the core gate.
Decision: fail closed for small-width source sections by preserving fallback when source bounds width is below `768`.
Minimal Fix: add `small-viewport-visual-risk` as an unsafe preservation reason in the retirement predicate.
Durable Fix: future mobile fallback retirement needs its own source-backed layout/style capability rather than inheriting desktop retirement.
Verification Evidence: targeted test `preserves mobile announcement fallback when retirement would be visually unsafe` passes; rerun `experiment-03-2026-09-20T13-01-52-318Z` passed Visual Diff Hard Gate for 14/14 targets.
Allowed Claims: desktop-width supported announcement/cookie/banner sections can retire raster fallback in this implementation iteration.
Forbidden Claims: no promotion, stable mismatch reduction, accepted baseline replacement, final broad Experiment 03 acceptance, global generator improvement, or universal semantic generation quality.

## Current Effect Evidence

- Latest visual run: `experiment-03-2026-09-20T13-01-52-318Z`.
- Visual status: `visual-evidence-passed`.
- Visual targets: 14/14 passed.
- Max mismatch: `0.007827812643958012` on about-mobile, under threshold `0.01`.
- Retired generated sections: `7` desktop announcement/cookie/banner-like sections.
- Current generated `visual-region-fallback` nodes: `96`.
- Current generated Text/Action semantic nodes: `42`.
- Interpreted fallback movement: from prior `103/110` fallback-backed sections to current `96/110` generated fallback nodes for the configured Experiment 03 output; this is bounded fallback retirement evidence, not stable mismatch reduction or promotion.

## Source Drift Classification

- Classification: expected capability drift.
- Reason: generated page source and generated asset manifest changed because supported desktop-width Text/Action sections omit their `visual-region-fallback` raster UI regions and fallback asset files.
- Dependency drift: none expected from this change.
- Baseline mutation: none; accepted baselines/screenshots/source were not updated.
- Unexpected semantic drift: none observed in targeted tests or current generated source inspection.

## Claim Boundaries

Allowed:

- Bounded fallback retirement implementation exists for covered desktop-width announcement/cookie/banner-like Text/Action sections.
- Legacy fallback preservation remains active for mobile/small-width and unsupported sections.
- Fresh Experiment 03 visual evidence passed for the configured matrix.

Forbidden:

- Stable mismatch reduction.
- Generator promotion.
- Accepted baseline replacement.
- Final broad Experiment 03 acceptance.
- Global project-generator improvement.
- Universal semantic generation quality.
