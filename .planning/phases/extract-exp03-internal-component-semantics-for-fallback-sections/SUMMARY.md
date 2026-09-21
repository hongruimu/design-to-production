# Summary: extract-exp03-internal-component-semantics-for-fallback-sections

## Outcome

Implemented a bounded upstream source-understanding seam that extracts source-backed internal component semantics for covered Experiment 03 fallback-backed sections.

## What Changed

- Added `extractInternalComponentSemantics()` as a focused module under `packages/design-understanding/src/internal-component-semantics.ts`.
- Extended Design IR `sourceNode` references with bounded child summaries needed for deterministic semantic extraction.
- Merged extracted internal component facts into fallback-backed section semantic facts without promoting them to source-backed sections.
- Preserved unsupported or empty fallback sections as `unclassified`.
- Updated semantic coverage denominator logic so coverage ratios cannot exceed 1.0 after new semantic facts are added.

## Evidence

- `npm --prefix packages/design-understanding test` passed with 41/41 tests.
- `npm run workflow:experiment-03:consume-source` passed and refreshed Experiment 03 Design IR/source-consumption evidence.
- Refreshed evidence records 28 internal components, 14 internal text facts, and 14 action labels, with 75 `internal component semantics unavailable` findings remaining.

## Current Safe Delivery Point

This change is ready for handoff completion once OpenSpec/Fabric drift checks pass. It should archive as upstream semantic extraction evidence only.

## Next Candidate

Recommended next candidate: `assess-exp03-internal-component-semantics-impact-and-next-slice`.

Purpose: evaluate whether the newly extracted internal component facts are sufficient for a downstream semantic generator slice or whether another source-understanding slice is needed first.

## Explicit Non-Claims

This change does not claim raster fallback reduction, visual mismatch improvement, stable mismatch reduction, generator promotion, accepted baseline replacement, final broad Experiment 03 acceptance, or global project-generator improvement.
