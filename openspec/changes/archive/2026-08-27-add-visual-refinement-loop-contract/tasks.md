## 1. Contract Shape

- [x] 1.1 Add failing `packages/delivery-runner` tests for `VisualRefinementLoopContractV0` shape, supported phases, evidence groups, and decision actions, then verify the targeted test fails before implementation.
- [x] 1.2 Implement the minimal contract types/helpers in `packages/delivery-runner` and verify the targeted contract shape tests pass.

## 2. Evidence Projection

- [x] 2.1 Add failing tests proving delivery and verification reports project source, structure, text, asset, runtime, visual, and handoff evidence into the loop evidence model.
- [x] 2.2 Implement pure evidence projection from existing report objects without changing lower-level package dependencies, then verify `cd packages/delivery-runner && npm test -- --test-name-pattern "visual refinement evidence"` passes.
- [x] 2.3 Add tests proving tokens/secrets are omitted from projected evidence and ledger output, then verify the targeted tests pass.

## 3. Phase Gate Evaluation

- [x] 3.1 Add failing tests for phase gate decisions covering missing workflow artifacts, fallback source evidence, incomplete section coverage, failed/deferred assets, broken asset requests, failed visual diff, active review gate, stale final evidence, and accepted `polish-stop` readiness.
- [x] 3.2 Implement deterministic phase gate evaluation and decision outputs, then verify the targeted gate tests pass.
- [x] 3.3 Add regression coverage proving a downstream polish recommendation is not emitted while an earlier-phase blocker still exists.

## 4. Iteration Ledger

- [x] 4.1 Add failing tests for writing a machine-readable iteration ledger entry with phase, iteration number, artifact hashes, mismatch before/after, owner package, files changed, tests run, decision, evidence paths, and timestamp.
- [x] 4.2 Implement the ledger writer under the configured artifact root and verify the ledger tests pass.
- [x] 4.3 Add tests for negative probe decisions such as `rollback-change` and disabled-by-default evidence, then verify they pass.

## 5. Experiment 01 Evaluation Output

- [x] 5.1 Add failing tests proving Experiment 01 artifacts can be evaluated into a visual refinement loop result without rerunning source ingest.
- [x] 5.2 Wire an optional Experiment 01 loop evaluation output path into `run-experiment-01-workflow.mjs` without changing generated business page logic.
- [x] 5.3 Verify `node --experimental-strip-types --check ./run-experiment-01-workflow.mjs` and the relevant `packages/delivery-runner` tests pass.

## 6. Final Validation

- [x] 6.1 Run `openspec validate add-visual-refinement-loop-contract --strict` and verify the change is valid.
- [x] 6.2 Run `./node_modules/.bin/agent-fabric verify --target .` and verify Agent Fabric metadata remains valid.
- [x] 6.3 Resolve or explicitly disposition the existing `packages/delivery-runner && npm test` provider-asset full-suite failure before marking this change ready for archive.
  - Resolution: `cd packages/delivery-runner && npm test` now passes. The provider-asset failure was fixed in `packages/project-generator` by rendering full-section visual-region node exports when the section has no semantic text/button content, while preserving the guard that skips such exports over semantic section content.
