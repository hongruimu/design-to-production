# Verification: classify-generated-source-drift-for-candidate-gates

## Command Evidence

| Command | Status | Evidence |
| --- | --- | --- |
| `node --experimental-strip-types --test packages/delivery-runner/test/experiment-candidate-evaluation.test.ts packages/delivery-runner/test/experiment-candidate-update-eligibility.test.ts` | passed | Targeted evaluator and update-eligibility tests passed before baseline-update hardening. |
| `node --experimental-strip-types --test packages/delivery-runner/test/experiment-candidate-evaluation.test.ts packages/delivery-runner/test/experiment-candidate-update-eligibility.test.ts packages/delivery-runner/test/experiment-baseline-update-manifest.test.ts` | passed | Targeted evaluator, update-eligibility, and baseline-update manifest tests passed after baseline-update hardening. |
| `node --experimental-strip-types --test packages/delivery-runner/test/experiment-baseline-update.test.ts packages/delivery-runner/test/experiment-candidate-evaluation.test.ts packages/delivery-runner/test/experiment-cached-source-result.test.ts packages/delivery-runner/test/experiment-provider-refresh-result.test.ts` | passed | Targeted review fixes passed for explicit baseline sync, non-blocking drift evidence, expected-capability visual evidence, and v2 comparison report shape. |
| `npm run test:delivery-runner` | passed | 227 delivery-runner tests passed. |
| `npm run test:clean-checkout` | passed | 7 clean-checkout tests passed. |
| `npx openspec validate classify-generated-source-drift-for-candidate-gates --strict` | passed | Change validation passed. |
| `npx agent-fabric doctor --target .` | passed | Agent workflow doctor checks passed. |
| `npx agent-fabric generate --target . --runtime all --check` | passed | Generated runtime files are current. |
| `git diff --check` | passed | No whitespace errors were reported. |

## Evidence

- Non-blocking candidate classes covered: `expected-capability-drift`, `metadata-path-drift`, `dependency-drift`, and `format-only-drift`.
- Blocking candidate classes covered: `semantic-output-drift` and `unclassified`.
- Missing drift report evidence and per-item missing evidence remain blocking.
- Strict `archive-check` replay remains failed on generated-source hash mismatch even when a non-blocking drift report is present.
- Baseline update rejects stale comparison schema, missing `baselineSyncStatus`, and `baselineSyncStatus: deferred`.

## Visual Diff Hard Gate

- Visual Diff Hard Gate is not directly required for this change because it only changes delivery-runner gate/report semantics and does not modify generated page output.
- Output-affecting generator changes that use this policy still require fresh generated project artifacts, browser render evidence, target and generated screenshots, visual diff or mismatch report, threshold, viewport, command, timestamp, and passing result.

## Claim Boundaries

- Allowed: classified non-blocking drift may support candidate implementation completion when all required candidate gates pass.
- Forbidden: this change does not prove stable mismatch reduction, promotion, accepted baseline replacement, or global generator improvement.
