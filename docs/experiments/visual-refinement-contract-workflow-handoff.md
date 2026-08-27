# Visual Refinement Contract Workflow Handoff

This guide explains how routine Experiment 01 visual refinement slices should consume the existing visual refinement loop contract. It does not redefine the contract schema; the source of truth is `openspec/specs/visual-refinement-loop-contract/spec.md` and the implementation exports in `packages/delivery-runner/src/visual-refinement-loop.ts`.

## Start From The Contract Decision

Every follow-up slice starts by reading the latest `visual-refinement-loop/evaluation.json` produced by the workflow or by the artifact evaluation helper.

Use these fields as the control surface:

- `gateEvaluation.ownerPhase`: the phase that owns the current blocker or stop decision.
- `gateEvaluation.decision.action`: the next action for the agent or operator.
- `gateEvaluation.decision.reason`: the human-readable reason for that action.
- `contract.artifacts`: the evidence paths that should be inspected before changing code.
- `contract.evidence`: the projected source, structure, asset, runtime, visual, and handoff evidence.

Do not start a repair slice from arbitrary screenshot tweaks. Inspect the referenced delivery report, verification report, screenshot, diff, and source artifacts first, then choose the package boundary from the owner phase.

## Owner Phase To Package Boundary

Use the owner phase to choose the first package to inspect:

- `workflow-readiness`: `packages/delivery-runner`
- `source-completeness`: `packages/source-adapters`
- `structure-coverage`: `packages/design-understanding`
- `asset-coverage`: `packages/project-generator`, with source export evidence checked in `packages/source-adapters` when provider exports failed
- `layout-geometry`: `packages/project-generator`
- `text-typography`: `packages/design-understanding` first, then `packages/project-generator` if IR already contains the needed typography intent
- `runtime-viewport`: `packages/verification-loop` or `packages/agent-environment`
- `polish-stop`: `packages/delivery-runner` for stop/archive evidence, or the package identified by the remaining evidence gap

Lower-level packages should produce evidence and generated output. They should not import `delivery-runner` or implement loop phase logic.

## Decision Handling

Use `gateEvaluation.decision.action` exactly as the handoff decision:

- `continue-same-phase`: stay in the same OpenSpec change and implement the smallest targeted repair in the owner package.
- `advance-phase`: keep the same change, move attention to `decision.nextPhase`, and add fresh evidence for that phase.
- `rollback-change`: stop forward implementation, revert or disable the worsening change, then rerun evaluation before new work.
- `request-human-review`: pause code changes and ask for review with the evaluation path, screenshot path, diff path, and reason.
- `open-new-change`: stop broadening the current change; write or promote a separate OpenSpec change for the new scope.
- `stop-and-archive`: run final validation, record ledger evidence when useful, then archive the active OpenSpec change.

Do not silently continue implementation when the decision is `rollback-change`, `request-human-review`, `open-new-change`, or `stop-and-archive`.

## Daily Evaluation Flow

For routine visual refinement work, prefer the semi-automated daily runner:

```bash
node --experimental-strip-types ./run-experiment-01-daily-runner.mjs
```

The runner does not refetch Figma, regenerate the website, rebuild the app, capture a new screenshot, or recompute the diff. It reads the current `delivery-report.json` and related artifact paths, writes a fresh `visual-refinement-loop/evaluation.json`, and prints a JSON handoff.

Use environment variables when you need non-default paths or rollback context:

```bash
EXPERIMENT_01_DELIVERY_REPORT_PATH=examples/experiment-01-cruip-simple-light/artifacts/delivery-report.json \
VISUAL_REFINEMENT_LOOP_OUTPUT_PATH=examples/experiment-01-cruip-simple-light/artifacts/visual-refinement-loop/evaluation.json \
VISUAL_REFINEMENT_PREVIOUS_MISMATCH_RATIO=0.008 \
VISUAL_REFINEMENT_WRITE_LEDGER=1 \
node --experimental-strip-types ./run-experiment-01-daily-runner.mjs
```

The output fields are:

- `evaluationPath`: the generated or refreshed contract evaluation file.
- `ownerPhase`: the visual refinement phase that owns the next action.
- `ownerPackage`: the package boundary to inspect first.
- `decision`: the gate decision to follow.
- `evidencePaths`: source, Design IR, generated project, verification, diff, delivery, and deployment evidence references.
- `recommendedNextStep`: a human-readable instruction for the next project-agent slice.
- `ledgerPath`: present only when ledger writing is explicitly enabled.

After reading the daily runner output:

1. Run the delivery workflow or evaluate the existing artifact set.
2. Read the machine-readable output path for `visualRefinementLoop.evaluationPath`.
3. Open the evaluation JSON and inspect `gateEvaluation.ownerPhase` and `gateEvaluation.decision`.
4. Inspect evidence files from `contract.artifacts` before editing code.
5. Keep the implementation slice inside the owner package boundary unless the evidence requires an explicit cross-package split.
6. Add a targeted regression test before changing production behavior.
7. Rerun the smallest relevant verification command.
8. Write a ledger entry for meaningful evaluations or repair slices when the result should guide future work.

The workflow output should surface the evaluation path and decision so humans and agents do not need to infer the next action from raw mismatch numbers alone.

Minimal local artifact evaluation snippet:

```bash
node --experimental-strip-types --input-type=module -e "
  import { evaluateExperiment01VisualRefinementArtifacts } from './packages/delivery-runner/src/index.ts';

  const result = await evaluateExperiment01VisualRefinementArtifacts({
    deliveryReportPath: 'examples/experiment-01-cruip-simple-light/artifacts/delivery-report.json',
    outputPath: 'examples/experiment-01-cruip-simple-light/artifacts/visual-refinement-loop/evaluation.json'
  });

  console.log(JSON.stringify({
    evaluationPath: result.path,
    ownerPhase: result.evaluation.gateEvaluation.ownerPhase,
    decision: result.evaluation.gateEvaluation.decision
  }, null, 2));
"
```

## Ledger Guidance

A ledger entry is useful when an evaluation becomes the accepted starting point for the next repair slice, or when a probe result should not be repeated.

Record:

- owner phase and owner package
- decision action and reason
- evidence paths from the contract artifacts
- tests run and their status
- mismatch before and after when known
- disabled negative probes without secrets

Never include access tokens, authorization headers, API keys, passwords, or raw secret-bearing request metadata in the ledger.
