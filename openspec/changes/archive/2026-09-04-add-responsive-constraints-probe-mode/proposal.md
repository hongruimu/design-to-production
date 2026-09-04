# Proposal: add-responsive-constraints-probe-mode

## Problem

`run-first-governed-capability-discovery-probe-batch` now has governed Typography and Layout Stack visual/source evidence, but Responsive Constraints remains `unsupported-intervention-mode`. The batch still cannot make a full three-candidate ranking without either comparable Responsive evidence or an explicit scope decision.

The smallest safe unblocker is to add exactly one deterministic governed probe intervention mode: `responsive-constraints-probe`. This must produce candidate-ranking evidence only and must not modify default `project-generator` behavior, accepted baselines, promoted specs, or stable capability state.

## Change Classification

- Risk level: high
- Change type: implementation + verification
- Minimum loop applicability: Characterize the remaining evidence gap, Select one responsive-only probe mode, Contract runner/report behavior, Compile inside delivery-runner probe tooling, Prove with visual/source evidence.

## Affected Foundations

- Layered problem space plus `unclassified`: maps to Responsive constraints, breakpoints, and container behavior; any broad layout, typography, asset, or semantic drift remains `unclassified` and blocks ranking.
- Authoritative Design IR contract: no Design IR schema change; the probe consumes existing generated artifacts and manifest facts.
- Deterministic generator compilation seam: no default generator seam change; intervention is isolated to governed probe artifacts under the manifest generated project root.
- Visual evidence and regression acceptance: Visual Diff Hard Gate is required before Responsive evidence can be used for candidate ranking.

## Decision Context

- Applies to generator capability governance: yes
- Source decision change: `run-first-governed-capability-discovery-probe-batch` requires comparable candidate evidence before ranking; Typography and Layout evidence now exist, Responsive remains missing.
- Decision status: provisional
- Candidate capability: Responsive Constraints
- Problem-space category: Responsive constraints, breakpoints, and container behavior
- Open `unclassified` findings: source drift that affects typography, layout stack semantics, assets, dependencies, or broad generated structure is high-impact and blocks ranking.
- Evidence consumed: active probe batch report; archived Typography and Layout probe mode evidence.
- Allowed implementation claim: `responsive-constraints-probe` can execute through the governed runner and produce candidate-ranking evidence.
- Forbidden implementation claim: do not claim Responsive Constraints is selected, promoted, baseline-replacing, stable, or proven to improve default `project-generator` output.
- Promotion evidence required: separate implementation/promotion change with safety, delta, capability-effect, holdout or cross-experiment evidence, baseline-sync decision, and architecture drift checks.

## Goals

- Add one supported runner intervention mode: `responsive-constraints-probe`.
- Keep implementation scoped to `packages/delivery-runner/**` governed probe tooling and isolated probe artifacts.
- Apply a deterministic, bounded, responsive-only generated-source intervention under the manifest generated project root.
- Record source diff classification as expected responsive capability drift when the intervention applies.
- Produce browser render evidence, generated screenshot, visual diff report, threshold, viewport, timestamp, and result through `npm run probe:governed`.
- Feed the result back into `run-first-governed-capability-discovery-probe-batch` as candidate-ranking evidence only.

## Non-Goals

- Do not modify `packages/project-generator/**` default behavior.
- Do not implement or promote Responsive Constraints as a generator capability.
- Do not change accepted baselines, accepted generated source, accepted screenshots, or promoted specs.
- Do not add more candidate modes in this change.
- Do not claim stable visual mismatch reduction from a single probe.
- Do not bypass Visual Diff Hard Gate or source-drift classification by treating a blocked probe as evidence.

## Proposed Change

Extend the governed probe runner with a focused intervention module for `responsive-constraints-probe`. The module should operate only inside the manifest `generatedProjectRoot` and artifact root. It should make a deterministic responsive-only source change that is easy to diff and classify, such as adding a scoped media-query/container constraint block to generated CSS when the target file exists.

The runner report must distinguish:

- intervention applied vs unsupported or not applicable,
- expected responsive drift vs unrelated or `unclassified` drift,
- visual diff pass/fail vs missing evidence,
- allowed candidate-ranking claims vs forbidden implementation, promotion, baseline, or stable mismatch claims.

## Capabilities

### New Capabilities

- None.

### Modified Capabilities

- `governed-probe-runner`: support bounded `responsive-constraints-probe` intervention mode and responsive candidate ranking eligibility.
- `first-governed-capability-discovery-probe-batch`: allow the batch to consume completed Responsive probe evidence as candidate-ranking evidence only.

## Minimum Slice Rationale

- Why this is the smallest safe change: the active batch already has Typography and Layout evidence; adding the remaining Responsive probe mode is the smallest way to complete comparable evidence without selecting or promoting a capability.
- Why broader work is deferred: responsive generator implementation, breakpoint inference, multi-viewport strategy, and promotion require separate evidence after ranking.
- What would make this change stop, split, or be re-scoped: missing generated responsive target, unsafe artifact path, non-responsive source drift, dependency failure, missing visual diff, or evidence suggesting Responsive cannot be probed without changing default generator behavior.

## Affected Projects

- Project: `delivery-runner`
- Reason: governed probe execution, dependency preflight, source drift classification, and visual evidence are delivery-runner responsibilities.
- Boundary impact: may modify `packages/delivery-runner/**`, root probe entrypoint/tests if needed, OpenSpec/GSD artifacts, and isolated `artifacts/governed-probes/**`; must not modify `packages/project-generator/**` or accepted evidence.

## Success Criteria

- `openspec validate add-responsive-constraints-probe-mode --strict` passes.
- Targeted delivery-runner tests prove `responsive-constraints-probe` applies only under isolated generated project roots and records expected responsive drift.
- Unsupported modes still fail closed.
- `npm run probe:governed -- --manifest artifacts/governed-probes/run-first-governed-capability-discovery-probe-batch/responsive-constraints/experiment-02-generalization-challenge/responsive-constraints-probe-20260904/manifest.json` produces source diff classification, browser screenshot, visual diff report, threshold, viewport, timestamp, and result when local dependencies/browser permissions are available.
- `run-first-governed-capability-discovery-probe-batch` receives Responsive probe evidence but does not select or promote any capability unless a separate ranking decision supports it.

## Issue Analysis Governance

- Required: yes
- Reason: this change addresses Evidence Sufficiency, Capability Effect Attribution, Visual Diff Hard Gate, candidate ranking, and gate bypass risk.
- Problem Type: Evidence Gap, Capability Effect Attribution, Gate Bypass Risk
- Affected Gate: Visual Diff Hard Gate, source diff classification, candidate ranking, future implementation selection, promotion
- Allowed Claims: Responsive candidate probe mode executed and produced candidate-ranking evidence when verification passes.
- Forbidden Claims: Responsive selected, stable mismatch reduction, baseline replacement, default generator improvement, promotion.

## Visual Diff Hard Gate

- Required: yes
- Reason: this change creates an output-affecting candidate probe artifact used for candidate ranking.
- Required evidence: generated project path, browser render evidence, target screenshot, generated screenshot, visual diff report, threshold, viewport, command, timestamp, result, source diff classification, and blockers.
- Blocking rule: skipped, pending, unavailable, deferred, follow-up, or missing visual evidence blocks handoff completion and candidate ranking claims.

## Open Questions

- Which generated source file is the safest responsive-only target for the current Responsive manifest?
- Should the first Responsive probe use only the Experiment 02 viewport encoded in the manifest, or require an explicit second viewport in a later ranking change?
