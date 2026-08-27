## 1. Artifact Evaluation Entry

- [x] 1.1 Add failing `packages/delivery-runner` tests for evaluating an existing Experiment 01 delivery artifact set without rerunning source ingest or project generation.
- [x] 1.2 Implement the minimal artifact evaluation helper/entrypoint in `packages/delivery-runner` and verify the targeted tests pass.

## 2. Default Workflow Adoption

- [x] 2.1 Add failing tests proving the local Experiment 01 workflow exposes the visual refinement evaluation path and recommended decision in its machine-readable output.
- [x] 2.2 Update `run-experiment-01-workflow.mjs` to treat contract evaluation output as a default workflow artifact without changing generated business page logic.
- [x] 2.3 Verify `node --experimental-strip-types --check ./run-experiment-01-workflow.mjs` and relevant `packages/delivery-runner` tests pass.

## 3. Iteration Ledger Adoption

- [x] 3.1 Add failing tests proving an evaluated workflow run can write a ledger entry with phase, owner package, decision, evidence paths, and tests run.
- [x] 3.2 Wire optional ledger output into the adoption entrypoint so daily visual refinement creates durable iteration history when requested.
- [x] 3.3 Verify ledger output omits secrets and disabled probe details remain disabled by default.

## 4. Agent Handoff Guidance

- [x] 4.1 Add documentation or agent-facing guidance explaining that future visual refinement slices must start from `gateEvaluation.ownerPhase` and `gateEvaluation.decision`.
- [x] 4.2 Document when to continue the same phase, rollback, request human review, open a new change, or stop/archive.
- [x] 4.3 Verify the guidance references existing contract artifacts rather than redefining contract schema.

## 5. Final Validation

- [x] 5.1 Run `openspec validate adopt-visual-refinement-contract-workflow --strict` and verify the change is valid.
- [x] 5.2 Run `./node_modules/.bin/agent-fabric verify --target .` and verify Agent Fabric metadata remains valid.
- [x] 5.3 Run relevant `packages/delivery-runner` and workflow syntax checks and record any unrelated test debt before archive.
