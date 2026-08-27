# Design: add-visual-refinement-daily-runner

## Overview

This change adds a semi-automated daily handoff runner for Experiment 01. It sits above the existing visual refinement contract evaluator and ledger writer. The runner does not perform source ingest, project generation, browser verification, or code repair; it consumes existing artifacts and tells the next human or agent where to start.

## Contracts

- API contract: `packages/delivery-runner` exposes a helper that accepts existing artifact paths and returns a handoff summary.
- CLI contract: a project-local script runs the helper for Experiment 01 artifacts and prints JSON to stdout.
- Data contract: the output references existing contract evaluation fields and ledger paths; it does not extend `VisualRefinementLoopContractV0`.
- Runtime instruction contract: future slices use `ownerPhase`, `ownerPackage`, and `decision.action` as the starting point.

## Approach

1. Add a daily handoff helper in `packages/delivery-runner`, close to existing Experiment 01 visual refinement helpers.
2. Reuse `evaluateExperiment01VisualRefinementArtifacts` for artifact evaluation.
3. Derive `ownerPackage` and `recommendedNextStep` from the existing gate decision.
4. Add a top-level `run-experiment-01-daily-runner.mjs` that defaults to `examples/experiment-01-cruip-simple-light/artifacts/delivery-report.json` and writes `artifacts/visual-refinement-loop/evaluation.json`.
5. Keep ledger writing opt-in through environment variables or explicit script options so routine inspection does not create noisy history.
6. Update handoff documentation with the command and expected output fields.

## Alternatives Considered

- Add a new autonomous repair loop: rejected because the current goal is decision handoff, not unattended code modification.
- Add a generic multi-experiment CLI now: deferred until another experiment needs the same runner contract.
- Put phase logic into lower-level packages: rejected because the archived contract keeps phase ownership in `delivery-runner`.

## Risks

- Risk: The runner becomes another wrapper that agents ignore.
  - Mitigation: Print the exact next-step fields in machine-readable output and document it as the daily starting point.
- Risk: Ledger output becomes noisy.
  - Mitigation: Keep ledger writing optional and explicit.
- Risk: A path inference breaks for future artifact layouts.
  - Mitigation: Accept explicit artifact paths where needed and keep Experiment 01 defaults local to the script.

## Rollout

- Migration: none; existing workflow output remains compatible.
- Compatibility: no contract schema version change.
- Fallback: operators can still run the full delivery workflow directly and inspect `visual-refinement-loop/evaluation.json`.
