# Task 7 Final Verification Evidence

Date: 2026-08-28

No provider credentials were used or persisted during these checks.

## Operator Documentation

- Runbook: `docs/experiments/experiment-evidence-operations.md`
- Documented `npm run` commands checked against the root `package.json`: `10` found, `0` missing.
- Experiment 01 and Experiment 02 README/retrospective status now records durable archive readiness.

## Clean-checkout Verification

Command:

```bash
CLEAN_CHECKOUT_RUN_ID=verify-7.2-exp01-20260828-v3 CLEAN_CHECKOUT_KEEP=1 npm run verify:clean-checkout
```

Result:

- Exit code: `0`.
- Snapshot file count: `458` Git-visible files.
- Snapshot root: `/var/folders/v8/8179gq_x6b97wg5w5h37rzhr0000gp/T/design-to-production-clean-checkout-nzJ7vX`.
- `baseline:all`: passed inside the snapshot.
- Cached-source run id: `verify-7.2-exp01-20260828-v3`.
- Cached-source mode: `cached-source`.
- Candidate update eligibility: `eligible` with no blockers.
- Candidate run manifest: `examples/experiment-01-cruip-simple-light/artifacts/candidates/verify-7.2-exp01-20260828-v3/run-manifest.json` inside the retained snapshot.
- Candidate comparison: `examples/experiment-01-cruip-simple-light/artifacts/candidates/verify-7.2-exp01-20260828-v3/reports/baseline-comparison.json` inside the retained snapshot.

The cached-source workflow returned its documented comparison exit code `1` because the regenerated source tree hash differed from the accepted hash. The clean-checkout verifier accepted this only after confirming all product gates passed and `updateEligibility.status` was `eligible`.

## Package Tests

| Command | Result |
| --- | --- |
| `npm --prefix packages/source-adapters test` | `34` passed, `0` failed |
| `npm --prefix packages/agent-environment test` | `6` passed, `0` failed |
| `npm --prefix packages/verification-loop test` | `12` passed, `0` failed |
| `npm --prefix packages/delivery-runner test` | `197` passed, `0` failed |

Total: `249` passed, `0` failed.

## Baseline Commands

| Command | Result |
| --- | --- |
| `npm run baseline:experiment-01` | passed; `35` required artifacts verified, `0` optional missing |
| `npm run baseline:experiment-02` | passed; `58` required artifacts verified, `0` optional missing; mismatch `0.009114063539587491 <= 0.01` |
| `npm run baseline:all` | passed for Experiment 01 and Experiment 02 |

All baseline operations reported `archive-check`, read-only execution, provider access disabled, regeneration disabled, and accepted-evidence writes disabled.

## Project Validation

| Command | Result |
| --- | --- |
| `openspec validate add-experiment-evidence-regression-foundation --strict` | valid |
| `./node_modules/.bin/agent-fabric verify --target .` | passed; every reported registry, policy, wrapper, template, agent, and instruction check returned `OK` |
| `git diff --check` | passed |

## Non-blocking Installation Output

The generated Experiment 01 project dependency install reported two npm audit findings (`1` moderate and `1` high). The requested build, browser render, screenshot, visual comparison, archive checks, and update-eligibility verification still completed. Dependency remediation is outside this evidence-foundation change and must not be performed with an unreviewed forced upgrade.
