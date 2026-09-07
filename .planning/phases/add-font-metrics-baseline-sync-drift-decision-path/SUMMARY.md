# Summary: add-font-metrics-baseline-sync-drift-decision-path

## Outcome

Implemented a scoped, fail-closed generated-source drift decision path for Font Metrics baseline-sync replay candidates.

## Changes

- Added `packages/delivery-runner/src/generated-source-baseline-sync-drift-decision.ts` for explicit decision parsing, validation, and application.
- Wired candidate result generation to read `reports/generated-source-baseline-sync-drift-decision.json` or an explicit report path.
- Extended generated-source comparator reports with an applied baseline-sync decision marker.
- Updated generated-source policy so baseline-sync status becomes `current` only when non-blocking drift is explicitly authorized.
- Added tests for valid scoped decisions and invalid fail-closed cases.

## Boundaries Preserved

- No `packages/project-generator/**` edits.
- No accepted baseline, accepted evidence, or generated accepted artifact mutation.
- No global weakening of `semantic-output-drift`.
- No default generator behavior change.

## Allowed Claims

- The Font Metrics baseline-sync drift decision path exists.
- The path is scoped to `font-metrics-fallback`, `font-metrics-baseline-candidate`, experiment id, run id, roots, changed paths, and evidence references.
- Invalid or missing decisions fail closed.

## Forbidden Claims

- Do not claim accepted baseline replacement.
- Do not claim Font Metrics promotion.
- Do not claim stable mismatch reduction.
- Do not claim holdout readiness.
- Do not claim global generator improvement.

## Next Safe Point

Ready for handoff completion check and archive decision after OpenSpec tasks are marked complete.
