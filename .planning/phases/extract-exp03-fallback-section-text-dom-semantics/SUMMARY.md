# Summary

Implemented `extract-exp03-fallback-section-text-dom-semantics` as a source-understanding-only change.

## What Changed

- Added focused fallback text/action extraction in `packages/design-understanding/src/fallback-section-text-dom-semantics.ts`.
- Extended semantic facts to carry optional provenance, confidence, and ambiguity fields for extracted text/component facts.
- Updated semantic coverage summarization to count source-backed fallback text/action facts without promoting fallback-backed sections to full semantic coverage.
- Added targeted tests for fallback-backed text/action extraction and metric accounting.
- Refreshed Experiment 03 source-consumption Design IR evidence.

## Result

- Section semantic coverage stayed `7/110`.
- Text DOM readiness moved from `0/14` to `42/49` with the denominator expanded by newly surfaced nested source text facts.
- Component recognition moved from `7/49` to `49/49` for source-backed text/action facts.
- Visual-region fallback reliance stayed `103/110`.

## Boundary

- No `packages/project-generator/**` changes.
- No generated page output refresh.
- No accepted baseline, provider artifact, screenshot, or threshold changes.
- No visual mismatch, promotion, baseline replacement, final Experiment 03 acceptance, or global generator-improvement claim.

## Next Safe Step

Use the new Design IR facts in a later, explicitly output-affecting generator change that compiles a narrow fallback-backed text/action section family into real DOM/CSS and proves it with Visual Diff Hard Gate plus semantic/fallback-budget evidence.
