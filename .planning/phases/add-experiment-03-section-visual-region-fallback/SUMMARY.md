# Summary: add-experiment-03-section-visual-region-fallback

## Outcome

Completed the bounded Experiment 03 section visual-region fallback implementation iteration.

- Safe state: `ready-to-archive` after Agent Fabric handoff completion sync.
- Work mode: `implementation-iteration`.
- Visual Diff Hard Gate: passed for all 14 configured Experiment 03 page/viewport targets.
- Promotion authorized: no.
- Accepted baseline replacement authorized: no.
- Stable mismatch reduction claim authorized: no.

## Completed

- Added source-backed degraded visual-region fallback facts for empty and sparse sections in Design IR.
- Added deterministic generator rendering for visual-region fallback facts without full-page screenshot substitution.
- Preserved legacy generator behavior when fallback facts are absent.
- Prevented desktop responsive constraints from rewriting already-mobile source-coordinate frames.
- Expanded fallback-only pages/sections to provider render canvas dimensions when Figma rendered PNGs exceed frame bounds.
- Added transparent provider-baseline masking in the visual comparison loop, with comparable and ignored pixel counts recorded in evidence.
- Preserved generated dependency state across Experiment 03 regeneration when `package.json` is unchanged.

## Evidence

- Focused tests passed: `node --experimental-strip-types --test packages/design-understanding/test/design-ir-v0.test.ts packages/project-generator/test/nextjs-generator.test.ts packages/verification-loop/test/visual-comparison-evidence.test.ts packages/verification-loop/test/verification-report.test.ts` with 87/87 tests passing.
- Source consumption passed: `npm run workflow:experiment-03:consume-source`.
- Final visual evidence passed: `npm run workflow:experiment-03:generate-visual-evidence` at run `experiment-03-2026-09-10T03:08:04.014Z`.
- Final visual matrix: 14 targets, 14 passed, 0 blocked.
- Highest final mismatch ratios: `about-mobile=0.007827812643958012`, `changelog-mobile=0.00410300171204388`, `blog-mobile=0.0034201717362829284`, all under threshold `0.01`.
- Generated-source drift classification: `expected-experiment-03-generated-output`, no blockers.

## Changed Files

- `packages/design-understanding/src/index.ts`
- `packages/design-understanding/src/nested-content.ts`
- `packages/design-understanding/src/png-dimensions.ts`
- `packages/design-understanding/src/visual-region-fallback.ts`
- `packages/project-generator/src/index.ts`
- `packages/project-generator/src/nested-content.ts`
- `packages/project-generator/src/responsive-constraints.ts`
- `packages/project-generator/src/responsive-css.ts`
- `packages/project-generator/src/visual-region-fallback.ts`
- `packages/verification-loop/src/types.ts`
- `packages/verification-loop/src/verification-report.ts`
- `packages/verification-loop/src/visual-comparison.ts`
- `run-experiment-03-workflow.mjs`
- `openspec/changes/add-experiment-03-section-visual-region-fallback/**`
- `.planning/phases/add-experiment-03-section-visual-region-fallback/**`

## Decision Boundary

This change proves the scoped implementation-iteration completed with passing Experiment 03 visual evidence. It does not prove generator promotion, accepted baseline replacement, stable mismatch reduction, global generator improvement, or final Experiment 03 product acceptance beyond this governed change.

## Next Safe Action

Archive `add-experiment-03-section-visual-region-fallback` when the user explicitly asks for archive.
