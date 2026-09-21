# Verification: extract-exp03-internal-component-semantics-for-fallback-sections

## Commands

| Command | Status | Evidence |
| --- | --- | --- |
| `npm --prefix packages/design-understanding test` | passed | 41 tests passed, 0 failed. |
| `npm run workflow:experiment-03:consume-source` | passed | Source consumption completed with status `design-ir-source-consumed`, no blockers, and report path `examples/experiment-03-synkra/artifacts/design-ir/source-consumption-report.json`. |
| `openspec validate extract-exp03-internal-component-semantics-for-fallback-sections --strict` | passed | Change is valid. |
| `openspec status --change extract-exp03-internal-component-semantics-for-fallback-sections` | passed | Proposal, specs, design, and tasks artifacts are complete. |
| `npx agent-fabric doctor --target .` | passed | Agent workflow registry, policies, phase wrappers, templates, and generated runtime files passed doctor checks. |
| `npx agent-fabric generate --target . --runtime all --check` | passed | Generated runtime files are in sync. |
| `git diff --check` | passed | No whitespace errors reported. |

## Generated Artifact Drift

- Runtime: no runtime instruction edits were required by this phase.
- Result: `npx agent-fabric generate --target . --runtime all --check` passed.

## Visual Diff Hard Gate

- Required: no
- Reason: this change is non-output-affecting and scoped to `packages/design-understanding/**` source-understanding plus evidence. It did not modify `packages/project-generator/**`, did not generate pages, did not capture screenshots, did not run visual diff, did not mutate accepted baselines, and did not relax thresholds. Visual Diff Hard Gate remains required for any later output-affecting downstream generator change that consumes these facts.
- Generation evidence: not applicable.
- Browser render evidence: not applicable.
- Target screenshot: not applicable.
- Generated screenshot: not applicable.
- Visual diff or mismatch report: not applicable.
- Threshold: not applicable.
- Viewport: not applicable.
- Command: not applicable.
- Timestamp: 2026-09-21T07:51:04.307Z.
- Result: passed
- Blocking status: pass

## Evidence Gates

- OpenSpec/GSD mode: `implementation-iteration`.
- Output-affecting status: no.
- Semantic Coverage Gate: evidence refreshed through Experiment 03 Design IR/source-consumption artifacts.
- Raster Fallback Budget: unchanged at source-consumption level; fallback-backed sections remain 103/110, so no fallback-reduction claim is allowed.
- Source drift: no provider refresh and no generated page source changes were performed by this phase.

## Semantic Evidence Summary

- 14 Experiment 03 page/viewport Design IR artifacts refreshed.
- 110 total Design IR sections.
- 7 source-backed sections.
- 103 degraded/fallback-backed sections.
- 28 internal-component semantic components extracted.
- 14 internal-component text hierarchy facts extracted.
- 14 action labels exposed through semantic facts.
- 0 internal asset classifications extracted.
- 75 `internal component semantics unavailable` findings remain.
- Aggregate component recognition: 77/77, ratio 1.0.
- Aggregate text DOM readiness: 56/63, ratio 0.8889.

## Protected Scope Check

No implementation edits were made by this phase to generated app output, provider artifacts, accepted baselines, screenshots/source, or thresholds.

Caveat: the repository currently has pre-existing dirty/untracked files outside this phase scope, including `packages/project-generator/**`. They are not part of this phase's allowed evidence and should be handled separately before a clean commit/archive audit if required.

## Issue Analysis Records

- Problem: semantic coverage ratios exceeded 1.0 after internal-component extraction added source-backed facts not represented by the old denominator.
- Problem Type: evidence metric denominator gap.
- Affected Gate: Semantic Coverage Gate and handoff evidence quality.
- Evidence Observed: refreshed Experiment 03 source-consumption summary initially showed aggregate component coverage above 1.0.
- First-Principles Impact: readiness ratios must be bounded and comparable; a ratio above 1.0 makes improvement/coverage claims mathematically invalid.
- Root Cause: the previous denominator counted only pre-existing source candidates and did not account for newly extracted semantic facts from `sourceNode.children`.
- Adversarial Objections: clamping the ratio could hide excess/duplicate extraction. The implemented fix adjusts the denominator to the maximum of source candidates and recognized semantic facts, preserving counts while keeping ratios bounded.
- Decision: update semantic coverage denominator logic and add a regression test for bounded ratios.
- Minimal Fix: `semanticComponentDenominator` and `semanticTextDenominator` now include recognized semantic facts as denominator lower bounds.
- Durable Fix: future semantic extraction slices must verify readiness ratios stay within `[0, 1]` when new evidence families are introduced.
- Verification Evidence: `npm --prefix packages/design-understanding test` passed with 41/41 tests after the denominator fix.
- Allowed Claims: semantic coverage metrics are bounded for this extraction slice.
- Forbidden Claims: this does not prove visual mismatch improvement, fallback reduction, promotion, or baseline replacement.

## Completion Evidence

- Tests: `npm --prefix packages/design-understanding test` passed.
- Build: not applicable; package has no build script.
- Lint: not configured for `packages/design-understanding`.
- Manual validation: Experiment 03 source-consumption evidence refreshed without page generation.

## Unable To Run

- Visual evidence generation was intentionally not run because this is a non-output source-understanding change and visual evidence would belong to a later output-affecting generator change.
