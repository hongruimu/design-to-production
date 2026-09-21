# Summary: assess-exp03-fallback-retirement-impact-and-next-slice

## Outcome

Completed a planning-only `promotion-readiness` assessment of the archived Experiment 03 fallback-retirement slice.

- Work mode: `promotion-readiness`.
- Output-affecting: no.
- Scope: planning, OpenSpec, GSD evidence, and architecture roadmap only.
- Handoff state: ready for completion check/write.

## What Was Assessed

- Archived fallback retirement retired 7 desktop-width announcement/cookie/banner-like Text/Action fallback regions.
- Generated output still contains 96 `visual-region-fallback` nodes.
- Archived visual evidence passed 14/14 targets with max mismatch `0.007827812643958012` under threshold `0.01`.
- Mobile/small-width fallback retirement remains deferred because prior evidence showed visual threshold failures before the fail-closed fix.
- `internal component semantics unavailable` remains the dominant source-understanding blocker across fallback-backed sections.

## Decision

Selected next safe OpenSpec candidate: `extract-exp03-internal-component-semantics-for-fallback-sections`.

Recommended boundary:

- Work mode: `implementation-iteration`.
- Primary scope: `packages/design-understanding/**`.
- No `packages/project-generator/**` changes in the next extraction slice unless split into a separate downstream generator change.

## Why This Is Next

Internal component semantics are upstream of safe DOM/CSS generation for most remaining fallback-backed sections. Extracting them first keeps the system deterministic, source-backed, and less dependent on visual-region raster fallback without jumping straight into a broad layout compiler rewrite or unsafe mobile fallback retirement.

## Evidence Files

- Assessment: `.planning/phases/assess-exp03-fallback-retirement-impact-and-next-slice/FALLBACK_RETIREMENT_IMPACT_ASSESSMENT.md`.
- Verification: `.planning/phases/assess-exp03-fallback-retirement-impact-and-next-slice/VERIFICATION.md`.
- Roadmap update: `docs/architecture/project-generator-system-roadmap.md`.

## Claim Boundary

Allowed:

- Bounded post-retirement impact assessment exists.
- Next safe candidate is selected from archived evidence.

Forbidden:

- Stable mismatch reduction.
- Generator promotion.
- Accepted baseline replacement.
- Final broad Experiment 03 acceptance.
- Global project-generator improvement.
- Universal semantic generation quality.
