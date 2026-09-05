# Summary

## Completed

- Added focused region residual attribution tooling in `packages/verification-loop/src/region-residual-attribution.ts`.
- Added report contract types in `packages/verification-loop/src/types.ts` and exported the new public API through `packages/verification-loop/src/index.ts` without moving implementation into `index.ts`.
- Added focused tests for scaled region mapping, component hints, and missing-bounds `unclassified` behavior.
- Generated `.planning/phases/add-region-level-residual-attribution-evidence/region-residual-attribution-report.json` from existing Experiment 02 visual artifacts.
- Recorded interpretation and claim boundaries in `.planning/phases/add-region-level-residual-attribution-evidence/REGION_RESIDUAL_ATTRIBUTION.md`.
- Completed the OpenSpec task checklist after verification evidence was recorded.

## Evidence Result

- Total mismatch pixels: `17,534`.
- Attributed region mismatch pixels: `17,534`.
- Unattributed mismatch pixels: `0`.
- Regions analyzed: `10`.
- Components analyzed: `164`.
- Top residual regions: Pricing, Features, Social proof, Testimonials, FAQ.
- Evidence-only candidate hints concentrate around repeated/grid-like sections, but this phase does not select Layout Stack or any other capability.

## Decisions

- The implementation seam belongs in `packages/verification-loop/**` because it analyzes visual evidence and does not orchestrate delivery or generate projects.
- Derived attribution reports are written under the GSD phase path, not into accepted evidence or generated artifact baselines.
- `images` entries without source bounds are treated as references, not standalone bounded components, when bounded `assets` already carry visual-region ownership.
- Candidate hints remain evidence-only and intentionally preserve `Unclassified` when section-kind ownership is not deterministic.

## Claim Boundaries

- Allowed claim: region/component-level residual attribution evidence is produced from existing visual artifacts.
- Allowed claim: the report can be used as evidence-only input for a later governed capability scoring/selection change.
- Forbidden claim: stable mismatch reduction.
- Forbidden claim: generated output improvement.
- Forbidden claim: capability selection, implementation, promotion, or global generator improvement.
- Forbidden claim: accepted baseline replacement.
- Forbidden claim: this report satisfies a future output-affecting Visual Diff Hard Gate.

## Next Safe State

- Handoff completion can be checked after recorded evidence.
- If handoff completion passes, the next safe state is `ready-to-archive`.
