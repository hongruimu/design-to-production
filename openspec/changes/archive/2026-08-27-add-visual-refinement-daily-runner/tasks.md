## 1. Daily Runner Handoff Helper

- [x] 1.1 Add failing `packages/delivery-runner` tests for deriving owner package and recommended next step from existing evaluation decisions.
- [x] 1.2 Implement the minimal daily handoff helper in `packages/delivery-runner` without changing the visual refinement contract schema.

## 2. Experiment 01 Local Entrypoint

- [x] 2.1 Add failing tests or syntax checks proving the Experiment 01 daily runner script can load existing artifacts and print machine-readable handoff output.
- [x] 2.2 Add `run-experiment-01-daily-runner.mjs` that evaluates current artifacts without source ingest, generation, build, screenshot, or diff work.
- [x] 2.3 Keep ledger writing opt-in and secret-safe.

## 3. Documentation

- [x] 3.1 Update visual refinement handoff documentation with the daily runner command and output fields.
- [x] 3.2 Document how to use the runner output to start the next project-agent slice.

## 4. Final Validation

- [x] 4.1 Run `openspec validate add-visual-refinement-daily-runner --strict`.
- [x] 4.2 Run relevant `packages/delivery-runner` tests and script syntax checks.
- [x] 4.3 Run `./node_modules/.bin/agent-fabric verify --target .`.
