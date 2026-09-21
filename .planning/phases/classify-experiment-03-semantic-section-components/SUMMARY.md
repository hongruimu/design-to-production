---
phase: classify-experiment-03-semantic-section-components
plan: 01
subsystem: design-understanding
tags: [design-ir, semantic-coverage, experiment-03, raster-fallback]
requires:
  - phase: assess-experiment-03-post-pass-fallback-reliance-and-next-capability
    provides: fallback-heavy Experiment 03 baseline and next source-understanding slice
provides:
  - Source-backed semantic section classification contract
  - Semantic coverage and raster fallback metrics in Design IR
  - Experiment 03 semantic/fallback evidence for next generator work
affects: [project-generator, experiment-03, semantic-code-generation-acceptance]
actuals:
  tokens: 0
  tasks: 3
  commits: 1
tech-stack:
  added: []
  patterns:
    - Modular semantic classification and evidence summarization under design-understanding
key-files:
  created:
    - packages/design-understanding/src/semantic-section-classification.ts
    - packages/design-understanding/src/semantic-section-evidence.ts
    - packages/design-understanding/test/semantic-section-evidence.test.ts
    - .planning/phases/classify-experiment-03-semantic-section-components/SEMANTIC_CLASSIFICATION_EVIDENCE.md
    - .planning/phases/classify-experiment-03-semantic-section-components/VERIFICATION.md
  modified:
    - packages/design-understanding/src/index.ts
    - packages/design-understanding/test/semantic-section-classification.test.ts
    - examples/experiment-03-synkra/artifacts/design-ir/source-consumption-report.json
key-decisions:
  - "Keep semantic classification in design-understanding and do not compile it in project-generator in this change."
  - "Treat visual-region fallback as degraded evidence and exclude it from semantic success metrics."
patterns-established:
  - "Design IR semantic facts remain optional for backwards compatibility."
  - "Semantic coverage is measured separately from visual diff and raster fallback budget."
requirements-completed:
  - figma-to-design-ir-generation-quality
  - semantic-code-generation-acceptance
coverage:
  - id: semantic-classification-contract
    description: "Source-backed semantic section/component facts and asset-vs-raster classification are implemented."
    requirement: figma-to-design-ir-generation-quality
    verification:
      - kind: unit
        ref: "node --test --experimental-strip-types packages/design-understanding/test/semantic-section-classification.test.ts packages/design-understanding/test/semantic-section-evidence.test.ts"
        status: pass
    human_judgment: false
  - id: experiment-03-semantic-evidence
    description: "Experiment 03 source-consumption artifacts include semantic coverage and fallback metrics."
    requirement: semantic-code-generation-acceptance
    verification:
      - kind: integration
        ref: "npm run workflow:experiment-03:consume-source"
        status: pass
    human_judgment: false
duration: 45min
completed: 2026-09-14
status: complete
---

# Phase classify-experiment-03-semantic-section-components Summary

Source-backed Design IR semantic classification now records what is real DOM/component evidence and what is still degraded raster fallback.

## Performance

- **Duration:** 45min
- **Started:** 2026-09-14
- **Completed:** 2026-09-14
- **Tasks:** 3
- **Files modified:** 8

## Accomplishments

- Added a focused semantic section classification module for section roles, component kinds, text hierarchy, action labels, assets, repeat groups, provenance, confidence, ambiguity, and `unclassified` findings.
- Added semantic coverage evidence that reports section coverage, text DOM readiness, component recognition, asset-vs-raster counts, fallback ratio, and fallback budget status.
- Refreshed Experiment 03 source-consumption evidence and confirmed the current result remains fallback-heavy rather than semantically accepted.

## Task Commits

- RED test commit already exists: `553ec8a`.
- Remaining implementation is intentionally left uncommitted because the user did not explicitly approve additional commits during `Advance`.

## Files Created/Modified

- `packages/design-understanding/src/semantic-section-classification.ts` - Semantic facts and asset classification seam.
- `packages/design-understanding/src/semantic-section-evidence.ts` - Semantic coverage and fallback budget summary.
- `packages/design-understanding/src/index.ts` - Narrow exports and Design IR coverage wiring.
- `packages/design-understanding/test/semantic-section-classification.test.ts` - Classification behavior tests.
- `packages/design-understanding/test/semantic-section-evidence.test.ts` - Coverage summary tests.
- `.planning/phases/classify-experiment-03-semantic-section-components/SEMANTIC_CLASSIFICATION_EVIDENCE.md` - Phase evidence and claim boundaries.
- `.planning/phases/classify-experiment-03-semantic-section-components/VERIFICATION.md` - Verification commands and results.

## Decisions Made

- Keep `packages/project-generator/**` untouched until a later downstream generator compilation change.
- Do not treat Experiment 03 visual-region fallback as semantic generation success.
- Record `budget-not-established` for fallback budget so semantic acceptance fails closed until a later budget requirement is defined.

## Deviations from Plan

- GSD executor attempted per-task commit workflow and paused on protected `main`; implementation continued without adding further commits to respect the repository instruction not to commit unless explicitly requested.

## Issues Encountered

- Initial implementation exposed semantic types but did not populate `coverage.semantic`; this was fixed by adding `semantic-section-evidence.ts` and wiring `coverageFromSections`.

## User Setup Required

None.

## Next Phase Readiness

- Next safe work can choose a downstream generator slice that consumes `DesignIrSection.semantic` only after preserving Visual Diff Hard Gate and semantic/fallback budgets.
- This phase does not prove stable mismatch reduction, promotion, or accepted baseline replacement.

---
*Phase: classify-experiment-03-semantic-section-components*
*Completed: 2026-09-14*
