# Proposal: add-typography-stabilization-probe-mode

## Problem

`run-first-governed-capability-discovery-probe-batch` consumed the archived governed probe runner, but all candidate-specific probes failed closed with `unsupported-intervention-mode`. The batch still cannot rank candidates because no output-affecting candidate intervention produced visual diff evidence or source-drift classification.

The smallest safe unblocker is not to implement or promote a generator capability. It is to add exactly one deterministic governed probe intervention mode for `typography-stabilization-probe`, so the active probe batch can collect real Typography candidate evidence through `npm run probe:governed` without hand-editing accepted evidence or default generator behavior.

## Goals

- Add one supported runner intervention mode: `typography-stabilization-probe`.
- Keep the implementation scoped to `delivery-runner` governed probe tooling and isolated probe artifacts.
- Apply a deterministic, bounded, typography-only generated-source intervention under the manifest artifact root.
- Record source diff classification as expected typography capability drift when the intervention applies.
- Produce browser render evidence, generated screenshot, visual diff report, threshold, viewport, timestamp, and result through `npm run probe:governed`.
- Feed the result back into `run-first-governed-capability-discovery-probe-batch` as candidate-ranking evidence only.

## Non-Goals

- Do not modify `packages/project-generator/**` default behavior.
- Do not implement or promote Typography Stabilization as a generator capability.
- Do not change accepted baselines, accepted generated source, accepted screenshots, or promoted specs.
- Do not add Layout Stack or Responsive Constraints intervention modes in this change.
- Do not claim stable visual mismatch reduction from a single probe.

## Proposed Change

Extend the governed probe runner with a focused intervention module for `typography-stabilization-probe`. The module should operate only inside the manifest `generatedProjectRoot` and artifact root. It should make a deterministic typography-only source change that is easy to diff and classify, such as injecting a scoped CSS/font-rendering stabilization block or tightening line-height/font-smoothing declarations in generated CSS when the target file exists.

The runner report must distinguish:

- intervention applied vs unsupported or not applicable,
- expected typography drift vs unrelated/unclassified drift,
- visual diff pass/fail vs missing evidence,
- allowed candidate-ranking claims vs forbidden implementation/promotion/baseline claims.

## Success Criteria

- `openspec validate add-typography-stabilization-probe-mode --strict` passes.
- Targeted delivery-runner tests prove `typography-stabilization-probe` applies only under isolated generated project roots and records expected typography drift.
- Unsupported non-typography modes still fail closed.
- `npm run probe:governed -- --manifest <typography manifest>` produces a report with source diff classification, browser screenshot, visual diff report, threshold, viewport, timestamp, and result when local dependencies/browser permissions are available.
- `run-first-governed-capability-discovery-probe-batch` receives Typography probe evidence but does not mark the capability selected unless evidence supports ranking.

## Open Questions

- Which deterministic typography intervention has the lowest risk of broad semantic drift for the current generated output?
- Should the probe compare against Experiment 01 accepted visual baseline only, or also run a secondary Experiment 02 typography control in a later change?
