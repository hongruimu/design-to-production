## Context

`add-visual-refinement-loop-contract` defined the contract, evidence projection, gate evaluation, iteration ledger, and Experiment 01 evaluation writer. The remaining gap is adoption: routine visual refinement work must use those outputs as the default control surface.

## Goals / Non-Goals

**Goals:**

- Treat `visual-refinement-loop/evaluation.json` as the standard workflow decision artifact.
- Provide a deterministic local command/helper for evaluating existing delivery artifacts and writing a ledger entry without requiring source ingest.
- Make the next recommended owner phase and decision easy for agents and humans to see after a workflow run.
- Preserve contract schema stability; adoption consumes the contract rather than redefining it.

**Non-Goals:**

- Do not implement autonomous code repair.
- Do not introduce a new workflow engine or agent runtime framework.
- Do not change `VisualRefinementLoopContractV0` unless a separate contract-versioning change is opened.
- Do not alter visual thresholds to force acceptance.
- Do not hand-edit generated business output.

## Decisions

### Decision: Adoption lives in delivery-runner and workflow entrypoints

`delivery-runner` owns orchestration and already exports contract helpers. Adoption should add command/workflow ergonomics around those helpers rather than pushing loop concepts into lower-level packages.

### Decision: Evaluation can run from existing artifacts

Daily follow-up work often needs to inspect the latest delivery result before choosing the next slice. The adoption path should support evaluating current delivery artifacts without refetching Figma or regenerating the site.

### Decision: Ledger entries record meaningful iterations only

The ledger should record contract evaluations and intentional repair attempts, not every shell probe. Adoption should make ledger writing explicit and deterministic.

## Risks / Trade-offs

- If workflow adoption is too implicit, agents may keep bypassing the contract. Mitigate by printing the decision and artifact path in workflow output.
- If ledger writing happens too often, history becomes noisy. Mitigate by writing one entry per workflow evaluation or repair slice.
- If adoption mutates the contract shape, archived specs become unstable. Mitigate by treating contract changes as separate versioned changes.
