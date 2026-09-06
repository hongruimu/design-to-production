# Layout Stack Implementation

## Scope

- Change: `implement-layout-stack-repeated-section-composition`
- Capability: `Layout Stack / Repeated Section Composition`
- Project boundary: `packages/project-generator/**`
- Status: implemented as a bounded first slice, not promoted.

## Implemented Seam

- Added `packages/project-generator/src/layout-stack.ts` for predicate/report logic.
- Added `packages/project-generator/src/layout-stack-css.ts` for CSS emission.
- Wired `layoutStackReport` through `GeneratedProject` and `ProjectGenerationStageResult` in `packages/project-generator/src/index.ts`.
- Added generated section/content classes only when `layoutStackAppliesToSection(...)` returns true.
- Preserved legacy fallback for unsupported kinds, missing bounds, ambiguous layouts, insufficient repetition, or non page-coordinate rendering.

## Predicate

Layout Stack applies only when all first-slice conditions hold:

- page-coordinate layout is active;
- section kind is one of `pricing`, `feature-section`, or `testimonial`;
- section has source bounds;
- section has no layout ambiguities;
- section has at least four bounded children and at least two repeated signals.

## Experiment 02 Applied Sections

Generated candidate: `examples/experiment-02-generalization-challenge/artifacts/candidates/layout-stack-impl-exp02c/generated/app`.

- `Features` / `feature-section`: applied.
- `Testimonials` / `testimonial`: applied.
- `Pricing` / `pricing`: applied.
- `Social proof`, `FAQ`, `Hero`, `Footer`, and other sections: legacy fallback / outside first slice.

## Source Drift Classification

- `app/page.tsx`: expected capability drift from Layout Stack classes on supported repeated sections.
- `app/globals.css`: expected capability drift from `.section-layout-stack-content` CSS.
- `package.json` and `package-lock.json`: dependency/runtime drift introduced by the Experiment 02 workflow `npm install` path (`playwright` and transitive lockfile versions changed). This is not caused by Layout Stack implementation logic and does not justify baseline replacement.

## Capability Effect Gate

- Safety: passed within covered Experiment 02 visual threshold.
- Delta: neutral versus previous `responsive-constraints-impl-exp02c` candidate; total mismatch pixels remained `17534`, delta `0`.
- Capability effect: implemented and observable in generated source, but visual effect is neutral in this covered run.
- Promotion: not claimed.
- Accepted baseline replacement: not claimed.
