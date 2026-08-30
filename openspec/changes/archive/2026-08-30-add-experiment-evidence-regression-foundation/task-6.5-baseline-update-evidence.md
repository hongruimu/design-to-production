# Task 6.5 Baseline-update Evidence

Date: 2026-08-28

Status: implementation and local verification complete.

## Update-eligibility Semantics

- Baseline update accepts only `cached-source` or `provider-refresh` candidate runs with a non-empty operator reason.
- Coverage, runtime, responsive, maintainability, visual, and terminal-decision checks must pass or be not applicable.
- Generated-source hash drift is allowed when the candidate declares generated-source evidence and downstream quality gates pass.
- Cached-source candidates must preserve the accepted source id, source mode, source artifact hash, and baseline hash.
- Provider-refresh candidates may change source artifact and baseline hashes only when the candidate manifest, delivery source record, and report evidence identities agree on the new identity.
- Comparison reports persist a separate `updateEligibility` result so ordinary regression comparison may report source or generated-source drift without incorrectly blocking an explicit reviewed baseline replacement.

## Transaction Safety

- Baseline update consumes existing candidate evidence and performs no provider access.
- The updater requires explicit update eligibility, stages the complete accepted root, verifies hashes and secret safety, preserves the previous manifest under history, and restores the previous accepted root if activation fails.
- Archive check, cached-source regeneration, and provider refresh remain non-accepting operations.

## Verification

- `node --test --experimental-strip-types packages/delivery-runner/test/experiment-candidate-update-eligibility.test.ts packages/delivery-runner/test/experiment-cached-source-result.test.ts packages/delivery-runner/test/experiment-provider-refresh-result.test.ts packages/delivery-runner/test/experiment-baseline-update-manifest.test.ts packages/delivery-runner/test/experiment-baseline-update.test.ts`
  - Result: 16 tests passed.
  - Verified reviewed generated-source drift is update-eligible.
  - Verified internally consistent provider-refresh source drift is update-eligible.
  - Verified quality failures, cached-source source drift, and inconsistent provider report identities are rejected.
  - Verified an update-eligible comparison may retain ordinary `failed` status for reviewed source identity drift.
- `npm --prefix packages/delivery-runner test`
  - Result: 190 tests passed.
- `npm run baseline:all`
  - Result: passed for Experiment 01 and Experiment 02 in read-only archive-check mode.
  - Experiment 02 preserved mismatch ratio `0.009114063539587491` against the `0.01` product gate.
- `openspec validate add-experiment-evidence-regression-foundation --strict`
  - Result: passed.
- `./node_modules/.bin/agent-fabric verify --target .`
  - Result: passed.
- `node --check run-experiment-baseline-update.mjs`
  - Result: passed.
- `git diff --check`
  - Result: passed.
- `git status --short -- examples/experiment-01-cruip-simple-light/evidence/accepted examples/experiment-02-generalization-challenge/evidence/accepted`
  - Result: no accepted-evidence changes.

No Figma token was read or required for this verification.
