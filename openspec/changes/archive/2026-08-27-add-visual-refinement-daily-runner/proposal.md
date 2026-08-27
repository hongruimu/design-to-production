# Proposal: add-visual-refinement-daily-runner

## Problem

The visual refinement contract is now produced by the delivery workflow, but daily follow-up work still requires humans or agents to manually remember which artifact to inspect, how to interpret the contract decision, and what package boundary to start from. This leaves room for agents to skip the contract and return to ad hoc screenshot-driven edits.

## Goals

- Provide a semi-automated local daily runner that evaluates the latest Experiment 01 artifacts without refetching Figma or regenerating the website.
- Print a compact, machine-readable handoff containing the evaluation path, owner phase, owner package, decision, evidence paths, and recommended next step.
- Optionally write a visual refinement ledger entry for the evaluated state when the result should guide future work.
- Keep the runner as a decision and handoff surface, not an autonomous code-repair loop.

## Non-Goals

- Do not modify generated business page output.
- Do not auto-edit code, auto-run repair agents, or auto-open/close OpenSpec changes.
- Do not introduce a workflow runtime such as LangGraph, Temporal, or a scheduler.
- Do not change the existing `VisualRefinementLoopContractV0` schema.
- Do not require a Figma token for evaluating existing artifacts.

## Proposed Change

Add a project-local daily runner path for Experiment 01 visual refinement. The runner consumes the current delivery report and related artifacts, writes or reuses the visual refinement evaluation artifact, derives the next owner package and recommended next step from `gateEvaluation.ownerPhase` and `gateEvaluation.decision`, and prints a JSON handoff suitable for humans or future project agents.

## Affected Projects

- Project: `packages/delivery-runner`
- Reason: owns orchestration, contract evaluation, handoff, and ledger behavior.
- Boundary impact: remains inside delivery-runner; lower-level packages continue to emit evidence only and do not import loop contracts.

Supporting touch points:

- `run-experiment-01-daily-runner.mjs` or equivalent repo-local entrypoint for operators.
- `docs/experiments/visual-refinement-contract-workflow-handoff.md` for usage documentation.

## Success Criteria

- A local command can evaluate existing Experiment 01 delivery artifacts without source ingest, project generation, build, screenshot capture, or diff recomputation.
- The command prints machine-readable JSON with `evaluationPath`, `ownerPhase`, `ownerPackage`, `decision`, `evidencePaths`, and `recommendedNextStep`.
- The command can optionally write a ledger entry with secret-safe output.
- Rollback, human-review, open-new-change, stop/archive, and continue decisions produce distinct recommendations.
- Relevant `packages/delivery-runner` tests, workflow syntax checks, OpenSpec validation, and Agent Fabric verification pass.

## Open Questions

- Should the daily runner eventually become a subcommand of `packages/delivery-runner/src/cli.ts`, or remain a top-level experiment script until more experiments exist?
