# Summary: retire-exp03-announcement-cookie-banner-raster-fallback

## Outcome

Implemented a bounded `project-generator` fallback-retirement seam for desktop-width announcement/cookie/banner-like Text/Action sections.

- Work mode: `implementation-iteration`.
- Output-affecting: yes.
- Scope: `packages/project-generator/**`.
- Visual Diff Hard Gate: passed for Experiment 03 configured matrix.
- Handoff state: ready for completion check/write.

## What Changed

- Added `packages/project-generator/src/text-action-fallback-retirement.ts`.
- Extended Text/Action Semantics reporting with `fallbackRetirement` evidence.
- Updated rendering so supported retired sections omit `visual-region-fallback` raster UI regions.
- Updated generated asset collection so retired fallback assets are not copied.
- Added tests for successful retirement, mobile visual-risk preservation, fallback preservation, and no benchmark-specific keying through existing fixtures.

## Evidence

- `npm --prefix packages/project-generator test`: 49/49 passed.
- `npm run workflow:experiment-03:generate-visual-evidence`: passed with run id `experiment-03-2026-09-20T13-01-52-318Z`.
- Visual targets: 14/14 passed.
- Max mismatch: `0.007827812643958012` under threshold `0.01`.
- Retired generated sections: `7` desktop announcement/cookie/banner-like sections.
- Current generated `visual-region-fallback` nodes: `96`.
- Current generated Text/Action semantic nodes: `42`.

## Issue Handled

An initial implementation retired mobile announcement bars and failed Visual Diff Hard Gate on about-mobile and blog-mobile. The fix was to fail closed for small-width source bounds with `small-viewport-visual-risk`, preserving mobile fallback until a dedicated mobile/layout/style capability exists.

## Claim Boundary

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
