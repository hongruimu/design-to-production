# Task 6.3 Cached-source Regeneration Evidence

Date: 2026-08-28

## Implementation Verification

- `node --test --experimental-strip-types packages/delivery-runner/test/experiment-candidate-evaluation.test.ts packages/delivery-runner/test/experiment-candidate-artifacts.test.ts packages/delivery-runner/test/experiment-cached-source-result.test.ts`
  - Result: 16 tests passed.
- `npm --prefix packages/delivery-runner test`
  - Result: 148 tests passed.
- `node --check run-experiment-01-workflow.mjs`
  - Result: passed.
- `node --check run-experiment-02-workflow.mjs`
  - Result: passed.

## End-to-end Candidate Runs

### Experiment 01

- Command: `EXPERIMENT_01_RUN_ID=verify-6.3-exp01-network-20260828 npm run workflow:experiment-01:reuse-source`
- Candidate root: `examples/experiment-01-cruip-simple-light/artifacts/candidates/verify-6.3-exp01-network-20260828`
- Run manifest: `examples/experiment-01-cruip-simple-light/artifacts/candidates/verify-6.3-exp01-network-20260828/run-manifest.json`
- Comparison report: `examples/experiment-01-cruip-simple-light/artifacts/candidates/verify-6.3-exp01-network-20260828/reports/baseline-comparison.json`
- Downstream workflow result: passed build, browser render, screenshot, visual diff, and terminal evaluation.
- Candidate comparison result: failed at `generated-source`; source, coverage, runtime, visual, and terminal-decision gates passed, while responsive and maintainability were correctly marked not applicable.
- Accepted generated-source hash: `325c5a6930c5f8a44914f0b5f9a03d9c7a4c2c852d2b8a293606404a8ba15424`.
- Candidate generated-source hash: `0c7d436f53d800c548272a4316634e6bf6e4562fc23b2ac77d5bf227abaf7a8d`.

### Experiment 02

- Command: `EXPERIMENT_02_RUN_ID=verify-6.3-exp02-20260828 npm run workflow:experiment-02:reuse-source`
- Candidate root: `examples/experiment-02-generalization-challenge/artifacts/candidates/verify-6.3-exp02-20260828`
- Run manifest: `examples/experiment-02-generalization-challenge/artifacts/candidates/verify-6.3-exp02-20260828/run-manifest.json`
- Comparison report: `examples/experiment-02-generalization-challenge/artifacts/candidates/verify-6.3-exp02-20260828/reports/baseline-comparison.json`
- Downstream workflow result: passed build, browser render, desktop/mobile screenshot capture, responsive evidence, visual diff, maintainability, and terminal evaluation.
- Candidate comparison result: failed at `generated-source`; all other applicable accepted gates passed.
- Accepted generated-source hash: `94433a7e599242c326685eba05bfe44fd63747425c06f69234f2fc471882a282`.
- Candidate generated-source hash: `dd052d45f38f3f851ca4a4d0aa72df25bbc6d2307807f20090fa1e5116250386`.

The non-zero command exits are expected candidate regression outcomes, not workflow execution failures. Both runs wrote isolated, ignored candidate evidence and did not update accepted manifests or accepted artifacts.

## Read-only And Workflow Validation

- `npm run baseline:all`
  - Result: passed for Experiment 01 and Experiment 02 in read-only archive-check mode.
- `openspec validate add-experiment-evidence-regression-foundation --strict`
  - Result: passed.
- `./node_modules/.bin/agent-fabric verify --target .`
  - Result: passed.
- `git diff --check`
  - Result: passed.
- `git status --short -- examples/experiment-01-cruip-simple-light/evidence/accepted examples/experiment-02-generalization-challenge/evidence/accepted`
  - Result: no accepted-evidence changes.
