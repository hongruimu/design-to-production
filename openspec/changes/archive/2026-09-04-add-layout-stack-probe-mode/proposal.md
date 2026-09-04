# Proposal: add-layout-stack-probe-mode

## Problem

`run-first-governed-capability-discovery-probe-batch` now has governed Typography probe evidence, but Layout Stack and Responsive Constraints remain unsupported and unranked. Because Typography is the only candidate with complete visual/source evidence, selecting it now would be biased and would weaken the intended comparative probe process.

The smallest safe next step is to add exactly one additional deterministic governed probe intervention mode: `layout-stack-probe`. This provides comparable evidence for the Layout Stack candidate without modifying default `project-generator` behavior, accepted baselines, promoted specs, or stable capability state.

## Change Classification

- Risk level: high
- Change type: implementation + verification
- Minimum loop applicability: Characterize the current ranking gap, Select one layout-only probe mode, Contract runner/report behavior, Compile inside delivery-runner probe tooling, Prove with visual/source evidence.

## Affected Foundations

- Layered problem space plus `unclassified`: uses Layout primitives and component composition as the candidate problem-space category; unresolved broad drift remains `unclassified` and blocks ranking.
- Authoritative Design IR contract: consumes existing generated project/source artifacts only; does not redefine Design IR.
- Deterministic generator compilation seam: does not alter default generator compilation; applies only isolated generated-source probe intervention.
- Visual evidence and regression acceptance: requires Visual Diff Hard Gate before any Layout ranking claim.

## Decision Context

- Applies to generator capability governance: yes
- Source decision change: no default generator source decision changes; this is isolated probe execution only
- Decision status: provisional
- Candidate capability: Layout Stack
- Problem-space category: Layout primitives and component composition
- Open `unclassified` findings: Layout and Responsive candidates lack visual/source evidence; broad layout drift must remain blocking if not isolated
- Evidence consumed: Typography probe evidence and active first probe-batch blocker
- Allowed implementation claim: deterministic `layout-stack-probe` runner mode can produce isolated candidate evidence when gates pass
- Forbidden implementation claim: do not claim Layout selected, capability complete, default generator improved, stable mismatch reduction, baseline replacement, or promotion
- Promotion evidence required: separate implementation/promotion change after candidate ranking

## Goals

- Add one supported runner intervention mode: `layout-stack-probe`.
- Keep implementation scoped to `delivery-runner` governed probe tooling and isolated probe artifacts.
- Apply a deterministic, bounded, layout-only generated-source intervention under the manifest artifact root.
- Record source diff classification as expected layout capability drift when the intervention applies.
- Produce browser render evidence, generated screenshot, visual diff report, threshold, viewport, timestamp, and result through `npm run probe:governed`.
- Feed the result back into `run-first-governed-capability-discovery-probe-batch` as candidate-ranking evidence only.

## Non-Goals

- Do not modify `packages/project-generator/**` default behavior.
- Do not implement or promote Layout Stack as a generator capability.
- Do not change accepted baselines, accepted generated source, accepted screenshots, or promoted specs.
- Do not add Responsive Constraints intervention mode in this change.
- Do not claim stable visual mismatch reduction from a single probe.

## Proposed Change

Extend the governed probe runner with a focused intervention module for `layout-stack-probe`. The module should operate only inside the manifest `generatedProjectRoot` and artifact root. It should make a deterministic layout-only source change that is easy to diff and classify, such as injecting scoped stack/gap/alignment CSS for section composition surfaces when expected generated CSS exists.

The runner report must distinguish intervention application, expected layout drift, visual diff evidence, allowed candidate-ranking claims, and forbidden implementation/promotion/baseline claims.

## Capabilities

### New Capabilities

- None.

### Modified Capabilities

- `governed-probe-runner`: add the `layout-stack-probe` intervention mode and report semantics.
- `first-governed-capability-discovery-probe-batch`: allow consuming completed Layout probe evidence as candidate-ranking evidence only.

## Minimum Slice Rationale

- Why this is the smallest safe change: it adds only one comparable candidate probe mode after Typography, preserving the probe-batch ranking process.
- Why broader work is deferred: Responsive Constraints remains separate because mobile/viewport behavior has different evidence requirements.
- What would make this change stop, split, or be re-scoped: missing layout source target, unsafe path, broad semantic drift, dependency failure, missing visual diff, or any need to edit `packages/project-generator/**`.

## Affected Projects

- Project: `delivery-runner`
- Reason: governed probe runner lives in delivery-runner tooling.
- Boundary impact: no `project-generator` default behavior change; all output-affecting effects are isolated probe artifacts.

## Success Criteria

- `openspec validate add-layout-stack-probe-mode --strict` passes.
- Targeted delivery-runner tests prove `layout-stack-probe` applies only under isolated generated project roots and records expected layout drift.
- Unsupported non-implemented modes still fail closed.
- `npm run probe:governed -- --manifest <layout manifest>` produces a report with source diff classification, browser screenshot, visual diff report, threshold, viewport, timestamp, and result when local dependencies/browser permissions are available.
- `run-first-governed-capability-discovery-probe-batch` receives Layout probe evidence but does not mark the capability selected unless evidence supports ranking.

## Issue Analysis Governance

- Required: yes
- Reason: this change addresses evidence sufficiency, capability-effect attribution, Visual Diff Hard Gate, candidate ranking, and gate bypass risk.
