## 1. Baseline Manifest And Policy

- [x] 1.1 Define an Experiment 01 baseline manifest shape and verify it records source mode, coverage gates, runtime gates, visual gates, viewport assumptions, accepted decisions, artifact paths, and update notes.
- [x] 1.2 Add accepted Experiment 01 baseline fixture or manifest data and verify it reflects the latest token-backed `stop-and-archive` evidence.
- [x] 1.3 Document artifact policy and baseline update protocol and verify docs distinguish accepted evidence from local-only fallback/debug artifacts.

## 2. Local Regression Evaluator

- [x] 2.1 Implement a read-only Experiment 01 baseline evaluator in the delivery-runner boundary and verify accepted token-backed evidence passes.
- [x] 2.2 Verify manual fallback source evidence fails with a source completeness error and sanitized evidence paths.
- [x] 2.3 Verify text, structure, asset, runtime, visual, and daily-runner gate regressions fail with owner phase, owner package, reason, and evidence paths.

## 3. Artifact Safety And Consistency

- [x] 3.1 Add secret-pattern checks for accepted evidence files and verify token-like content fails without printing secret values.
- [x] 3.2 Add stale-or-mixed artifact detection and verify inconsistent source metadata, Design IR, verification report, delivery report, or daily-runner evaluation cannot pass acceptance.
- [x] 3.3 Add explicit baseline update mode or documented update command and verify normal check mode never overwrites accepted baseline expectations.

## 4. Workflow Entrypoint And Handoff

- [x] 4.1 Expose a project-local regression command or script and verify it exits zero on the accepted baseline and non-zero on fixture regressions.
- [x] 4.2 Reuse or invoke the daily runner evidence where appropriate and verify the accepted terminal decision is `stop-and-archive` or an explicitly accepted equivalent.
- [x] 4.3 Print or record an Experiment 02 readiness handoff when the baseline passes and verify no Experiment 02 change is created automatically.

## 5. Validation

- [x] 5.1 Run relevant `packages/delivery-runner` tests and verify all added baseline tests pass.
- [x] 5.2 Run related visual refinement daily runner tests and verify no existing handoff behavior regresses.
- [x] 5.3 Run `openspec validate stabilize-experiment-01-regression-baseline --strict` and verify the change is valid.
- [x] 5.4 Run `./node_modules/.bin/agent-fabric verify --target .` and verify Agent Fabric configuration remains valid.
