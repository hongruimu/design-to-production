# Summary: classify-generated-source-drift-for-candidate-gates

## Result

- Added focused generated-source drift and policy modules under `packages/delivery-runner/src/`.
- Updated candidate evaluation to report `baselineComparisonStatus`, `baselineSyncStatus`, `strictGeneratedSourceStatus`, `candidateGeneratedSourceStatus`, `candidateGateStatus`, `generatedSourceDrift`, `allowedClaims`, and `forbiddenClaims`.
- Preserved strict generated-source hash replay for `archive-check` and clean-checkout use cases.
- Allowed implementation candidates to pass only when generated-source drift is explicitly classified as non-blocking, each drift item records evidence and owner, and all required candidate gates pass.
- Blocked semantic, unclassified, under-evidenced, or missing generated-source drift.
- Hardened baseline update so stale comparison schema, missing sync status, or deferred baseline sync cannot be used as accepted baseline replacement.

## Files Changed

- `packages/delivery-runner/src/generated-source-drift.ts`
- `packages/delivery-runner/src/generated-source-policy.ts`
- `packages/delivery-runner/src/experiment-candidate-evaluation.ts`
- `packages/delivery-runner/src/experiment-candidate-update-eligibility.ts`
- `packages/delivery-runner/src/experiment-baseline-update-manifest.ts`
- `packages/delivery-runner/src/experiment-candidate-result.ts`
- `packages/delivery-runner/test/experiment-baseline-update.test.ts`
- `packages/delivery-runner/test/experiment-candidate-evaluation.test.ts`
- `packages/delivery-runner/test/experiment-candidate-update-eligibility.test.ts`
- `packages/delivery-runner/test/experiment-baseline-update-manifest.test.ts`
- `packages/delivery-runner/test/experiment-cached-source-result.test.ts`
- `packages/delivery-runner/test/experiment-provider-refresh-result.test.ts`
- `docs/experiments/experiment-evidence-operations.md`
- `docs/architecture/project-generator-system-roadmap.md`

## Next Safe State

- Handoff completion is written after validation passes.
- Next safe state is `ready-to-archive`; archive still requires the user to explicitly trigger Archive.
