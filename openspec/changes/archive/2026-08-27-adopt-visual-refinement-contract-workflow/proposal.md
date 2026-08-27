## Why

The visual refinement methodology and the `VisualRefinementLoopContract` now exist, but day-to-day visual refinement can still bypass the contract unless the workflow and agent handoff make it the default decision surface. Without adoption, teams may continue to inspect screenshots manually, choose repair slices ad hoc, and lose iteration history in conversation instead of durable evidence.

This change makes the existing contract operational in routine visual refinement work. It does not redefine the contract or add a generic loop framework; it makes workflow outputs, agent prompts, and review handoffs consume the current contract artifacts by default.

## What Changes

- Make the project-local Experiment 01 workflow surface the visual refinement contract evaluation as the default next-step evidence.
- Add a repeatable workflow entrypoint or helper that reads current delivery artifacts, writes a contract evaluation, writes or appends an iteration ledger entry, and prints the recommended next decision.
- Add agent-facing guidance so future visual refinement slices start from `gateEvaluation.ownerPhase` and `gateEvaluation.decision` instead of jumping to pixel polish.
- Add tests proving the workflow can consume existing artifacts without rerunning source ingest and can produce deterministic adoption output.
- Keep the existing `VisualRefinementLoopContractV0` shape stable; any contract schema changes require a separate change.

## Capabilities

### New Capabilities
- None.

### Modified Capabilities
- `visual-refinement-loop-contract`: Add requirements for default workflow adoption of the existing contract evaluation and ledger outputs.

## Impact

- Primary project boundary: `packages/delivery-runner`.
- Supporting touch points: `run-experiment-01-workflow.mjs` and project documentation or agent handoff notes.
- No lower-level package should import `delivery-runner` or understand loop phases.
- No business page output should be hand-edited.
- No autonomous repair agent, LangGraph, Temporal, or hosted scheduler is introduced.
