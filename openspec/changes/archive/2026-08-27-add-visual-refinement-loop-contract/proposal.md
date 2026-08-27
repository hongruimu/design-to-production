## Why

Experiment 01 proved that visual fidelity improves fastest when each screenshot mismatch is assigned to a concrete pipeline layer and verified with fresh artifacts. That loop is still implicit, so future visual-refinement work risks becoming ad hoc screenshot tweaking or over-coupling to a specific agent/runtime framework.

## What Changes

- Add a new `visual-refinement-loop-contract` capability that defines the business protocol for phased visual refinement.
- Define versioned contract concepts for target, phase, state, evidence, gate evaluation, decisions, and iteration ledger records.
- Keep the contract runtime-agnostic: it describes what the loop means, not whether it runs through a while loop, state machine, agent framework, or durable workflow engine.
- Make `packages/delivery-runner` the primary implementation boundary for the contract and evidence projection.
- Use existing delivery and verification reports as the source of truth for v0 evidence instead of changing lower-level package ownership.
- Treat Experiment 01 as the first consumer and validation target.
- Explicitly exclude autonomous repair agents, external loop frameworks, threshold changes, and hand-edited generated business output.

## Capabilities

**New Capabilities**

- `visual-refinement-loop-contract`

**Modified Capabilities**

- None.

## Impact

- Primary project: `packages/delivery-runner`.
- Read-only evidence producers: `packages/source-adapters`, `packages/design-understanding`, `packages/project-generator`, `packages/verification-loop`, `packages/deployment-adapters`.
- Experiment entrypoint: `run-experiment-01-workflow.mjs` may gain a contract evaluation output path, but not business-page logic.
- Artifacts: future workflow runs may write a loop evaluation or iteration ledger alongside existing delivery artifacts.
- Documentation: `docs/requirements/visual-refinement-loop-contract.md` and `docs/experiments/visual-fidelity-loop-methodology.md` define the motivation and operating model.
