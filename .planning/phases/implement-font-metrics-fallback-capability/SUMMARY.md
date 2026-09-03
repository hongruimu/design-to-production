# Summary

## Outcome

Implemented the `Font Metrics and Fallback` capability seam for `project-generator` and collected visual diff evidence for Experiment 01 and Experiment 02. Visual safety is proven for the covered experiments, visual delta is improved for Experiment 01 and neutral for Experiment 02, and capability promotion remains intentionally unclaimed.

## Changed Files

- `packages/project-generator/src/typography-capability.ts`
- `packages/project-generator/src/typography-css.ts`
- `packages/project-generator/src/index.ts`
- `packages/project-generator/test/nextjs-generator.test.ts`
- `packages/project-generator/README.md`
- `docs/architecture/project-generator.md`
- `.planning/phases/implement-font-metrics-fallback-capability/typography-characterization.md`
- `.planning/phases/implement-font-metrics-fallback-capability/VERIFICATION.md`
- `.planning/phases/implement-font-metrics-fallback-capability/SUMMARY.md`

## Implemented Behavior

- Added a focused typography capability seam that compiles explicit Design IR typography facts into React style entries.
- Added deterministic font fallback reporting for unavailable fonts.
- Added `unclassified` reporting for ambiguous typography facts.
- Moved CSS typography helpers for font stacks, numeric formatting, and `@font-face` emission into a focused module.
- Exposed `typographyReport` from `generateNextJsProject` without changing existing public entrypoint signatures.
- Preserved existing generated output compatibility for current tests.

## Evidence

- `node --experimental-strip-types --test packages/project-generator/test/nextjs-generator.test.ts` passed, 36/36 tests.
- `openspec validate implement-font-metrics-fallback-capability --strict` passed.
- `node --experimental-strip-types ../agent-fabric/src/cli.ts generate --target . --runtime all --check` passed.
- `node --experimental-strip-types ../agent-fabric/src/cli.ts doctor --target .` passed.
- `git diff --check` passed.
- Experiment 01 reuse-source workflow produced browser render and visual diff evidence at `examples/experiment-01-cruip-simple-light/artifacts/candidates/font-metrics-gate-exp01/artifacts/verification-report.json`; visual mismatch `0.008882187661577817` <= max `0.01`.
- Experiment 02 reuse-source workflow produced browser render and visual diff evidence at `examples/experiment-02-generalization-challenge/artifacts/candidates/font-metrics-gate-exp02/artifacts/verification-report.json`; visual mismatch `0.009114063539587491` <= max `0.01`.
- Both workflow wrapper commands exited `1` because baseline comparison failed at `generated-source` hash alignment; both comparison reports mark the candidates `eligible` for update.
- `.planning/phases/implement-font-metrics-fallback-capability/visual-delta-capability-effect.md` records visual delta, capability effect, baseline-sync deferral, allowed claims, and forbidden claims.

## Limitations

- Handoff completion is claimed only for the bounded implementation state `implementation-complete-not-promoted`.
- Ready-to-archive is allowed only if the archive preserves the no-promotion and no-baseline-replacement claim boundary.
- Stable capability promotion and mismatch improvement are not claimed.
- Accepted generated-source baselines are not synchronized in this change; the baseline replacement decision is deferred because visual safety alone is not sufficient proof of capability promotion.
- Capability evidence remains bounded to the covered Experiment 01 and Experiment 02 evidence; no universal mismatch-reduction claim is made.

## Current Safe State

- Status: `implementation-complete-not-promoted`.
- Reason: this output-affecting `project-generator` change has unit, contract, browser, screenshot, visual diff, visual delta, and capability effect evidence; generated-source baseline replacement and stable capability promotion are intentionally deferred.

## Drift Status

- Architecture docs updated for the new seam.
- OpenSpec delta spec remains valid, and its visual proof tasks are complete for bounded implementation handoff.
- Agent runtime files have no generated drift.
- Effect drift has visual evidence for the covered experiments; generated-source baseline drift is explicitly deferred and cannot support promotion claims.
- No cross-project package implementation was performed.
