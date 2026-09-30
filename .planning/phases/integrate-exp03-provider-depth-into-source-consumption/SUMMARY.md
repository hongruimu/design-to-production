---
phase: integrate-exp03-provider-depth-into-source-consumption
plan: 01
subsystem: source-adapters/design-understanding
tags: [figma, provider-depth, source-consumption, design-ir, experiment-03]
requires:
  - phase: recover-exp03-provider-component-definition-depth-evidence
    provides: provider-depth summary with 20 recovered nodes, 854 descendants, and 180 text descendants
provides:
  - source-adapter provider-depth consumption record contract
  - design-understanding provider-depth source-consumption metrics and decision helper
  - Experiment 03 provider-depth consumption decision: go-generator-slice
affects: [generator-capability-selection, experiment-03, project-generator-roadmap]
actuals:
  tokens: 55687
  tasks: 3
  commits: 3
tech-stack:
  added: []
  patterns:
    - deterministic provider-depth summary normalization
    - source-consumption decision helpers that reject visual fallback as semantic source evidence
key-files:
  created:
    - .planning/phases/integrate-exp03-provider-depth-into-source-consumption/PROVIDER_DEPTH_CONSUMPTION_DECISION.md
    - .planning/phases/integrate-exp03-provider-depth-into-source-consumption/VERIFICATION.md
    - examples/experiment-03-synkra/artifacts/design-ir/provider-depth-consumption-decision.json
  modified:
    - packages/source-adapters/src/figma-provider-depth-evidence.ts
    - packages/source-adapters/src/index.ts
    - packages/source-adapters/test/figma-provider-depth-evidence.test.ts
    - packages/design-understanding/src/provider-depth-recovery.ts
    - packages/design-understanding/src/index.ts
    - packages/design-understanding/test/provider-depth-recovery.test.ts
    - examples/experiment-03-synkra/artifacts/design-ir/source-consumption-report.json
    - docs/architecture/project-generator-system-roadmap.md
    - openspec/changes/integrate-exp03-provider-depth-into-source-consumption/tasks.md
key-decisions:
  - "Selected exactly one outcome: go-generator-slice."
  - "Selected hero as the bounded downstream generator-slice candidate."
  - "Kept Header/Footer out of the next candidate because archived provider-depth evidence does not cover those families."
patterns-established:
  - "Provider-depth evidence is normalized into secret-safe consumption records before Design IR metrics consume it."
  - "Visual-region fallback evidence is rejected as provider-depth semantic source evidence."
requirements-completed:
  - figma-api-source-baseline
  - figma-to-design-ir-generation-quality
  - generator-capability-selection
coverage:
  - id: D1
    description: "Source-adapter provider-depth summaries normalize into secret-safe consumption records with provenance and blocker states."
    requirement: figma-api-source-baseline
    verification:
      - kind: unit
        ref: "node --test --experimental-strip-types packages/source-adapters/test/figma-provider-depth-evidence.test.ts"
        status: pass
    human_judgment: false
  - id: D2
    description: "Design-understanding provider-depth metrics report before/after source-consumption movement and family readiness while rejecting visual fallback evidence."
    requirement: figma-to-design-ir-generation-quality
    verification:
      - kind: unit
        ref: "node --test --experimental-strip-types packages/design-understanding/test/provider-depth-recovery.test.ts packages/design-understanding/test/semantic-section-evidence.test.ts"
        status: pass
    human_judgment: false
  - id: D3
    description: "Experiment 03 provider-depth decision selects exactly one outcome and gates the next candidate."
    requirement: generator-capability-selection
    verification:
      - kind: integration
        ref: "npm run workflow:experiment-03:consume-source"
        status: pass
      - kind: other
        ref: "openspec validate integrate-exp03-provider-depth-into-source-consumption --strict"
        status: pass
    human_judgment: false
duration: 15min
completed: 2026-09-30
status: complete
---

# Phase integrate-exp03-provider-depth-into-source-consumption Plan 01: Provider Depth Consumption Summary

**Provider-depth source evidence now feeds source-consumption metrics and selects Hero as the bounded next generator-slice candidate.**

## Performance

- **Duration:** 15 min
- **Started:** 2026-09-30T06:50:00Z
- **Completed:** 2026-09-30T07:05:58Z
- **Tasks:** 3
- **Files modified:** 12

## Accomplishments

- Added source-adapter provider-depth consumption records with provenance, raw input locators, blocker reasons, and secret-safe user-run commands.
- Added design-understanding provider-depth source-consumption metrics with before/after deltas, family readiness, and exactly-one decision selection.
- Refreshed Experiment 03 source-consumption evidence and wrote `provider-depth-consumption-decision.json` with `go-generator-slice` / `hero`.
- Updated the project-generator roadmap to name the next bounded Hero candidate and preserve forbidden-claim boundaries.

## Task Commits

1. **Task 1/2 RED:** `f50a8a5` (test) provider-depth consumption contract tests.
2. **Task 1/2 GREEN:** `708b4ef` (feat) provider-depth consumption seam and initial decision report.
3. **Task 3:** `c2dbfc1` (feat) provider-depth decision evidence and roadmap update.

## Files Created/Modified

- `packages/source-adapters/src/figma-provider-depth-evidence.ts` - Adds provider-depth consumption records, provenance normalization, blocker classification, and secret-safe provider command guidance.
- `packages/source-adapters/src/index.ts` - Exports the provider-depth consumption API and types.
- `packages/source-adapters/test/figma-provider-depth-evidence.test.ts` - Covers archived summary normalization, provider-access blockers, and secret safety.
- `packages/design-understanding/src/provider-depth-recovery.ts` - Adds provider-depth source-consumption metrics, family readiness, decision outcomes, and visual-fallback rejection.
- `packages/design-understanding/src/index.ts` - Exports the provider-depth source-consumption API and types.
- `packages/design-understanding/test/provider-depth-recovery.test.ts` - Covers provider-depth before/after metrics, Hero readiness, and visual fallback separation.
- `examples/experiment-03-synkra/artifacts/design-ir/source-consumption-report.json` - Records the refreshed source-consumption run and provider-depth consumption block.
- `examples/experiment-03-synkra/artifacts/design-ir/provider-depth-consumption-decision.json` - Records the machine-readable `go-generator-slice` decision.
- `.planning/phases/integrate-exp03-provider-depth-into-source-consumption/PROVIDER_DEPTH_CONSUMPTION_DECISION.md` - Records the human-readable decision evidence.
- `.planning/phases/integrate-exp03-provider-depth-into-source-consumption/VERIFICATION.md` - Records command evidence and architecture drift checks.
- `docs/architecture/project-generator-system-roadmap.md` - Updates the roadmap to route the next candidate to a bounded Hero generator slice.
- `openspec/changes/integrate-exp03-provider-depth-into-source-consumption/tasks.md` - Marks completed OpenSpec task evidence.

## Decisions Made

- Selected `go-generator-slice` as the only final outcome.
- Selected `hero` as the bounded downstream generator-slice candidate because provider-depth evidence exposes 3 Hero sections with 258 descendants, 61 text descendants, 51 component facts, 3 action facts, and 1 asset fact.
- Left Header and Footer out of the next candidate because the archived provider-depth summary does not cover those families.

## Deviations from Plan

None - plan executed within the documented fallback path: the workflow was run as the closest deterministic source-consumption command, then the committed archived provider-depth summary was evaluated through the new package-level consumption helpers.

## Known Stubs

None.

## Threat Flags

None.

## Issues Encountered

- The existing workflow rewrites `source-consumption-report.json` without provider-depth helper output, so the final provider-depth block was reapplied from deterministic helper output after the workflow run.
- The artifact directory is gitignored; the two explicitly allowed evidence JSON files were force-staged by path only.

## User Setup Required

None - archived provider-depth summary evidence was sufficient; no provider token or raw provider JSON was required.

## Next Phase Readiness

- Next safe delivery point: plan a separate output-affecting Hero generator slice with a fresh Visual Diff Hard Gate and source-drift classification.
- Blockers: none for this phase. Downstream generator implementation must not proceed without its own scoped plan and visual evidence.

## Self-Check: PASSED

- Files verified present: `PROVIDER_DEPTH_CONSUMPTION_DECISION.md`, `VERIFICATION.md`, `SUMMARY.md`, `source-consumption-report.json`, and `provider-depth-consumption-decision.json`.
- Commits verified present: `f50a8a5`, `708b4ef`, and `c2dbfc1`.

---
*Phase: integrate-exp03-provider-depth-into-source-consumption*
*Completed: 2026-09-30*
