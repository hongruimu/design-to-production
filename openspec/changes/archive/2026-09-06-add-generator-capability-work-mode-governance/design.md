# Design: add-generator-capability-work-mode-governance

## Overview

This change introduces a workflow-level mode contract for `project-generator` capability work. The mode contract is not a generator algorithm and not a visual-fidelity claim. It is a routing and claim-boundary mechanism that lets future changes inherit the right constraints without restating them manually.

## Current Behavior

Generator capability work currently relies on several separate controls:

- Visual Diff Hard Gate for output-affecting generator changes.
- Generator capability selection and promotion-readiness specs.
- Governed discovery probe workflow for candidate ranking evidence.
- Issue analysis governance for non-trivial claim/gate problems.
- OpenSpec/GSD/Agent Fabric ownership boundaries.

These controls are correct but fragmented. A new generator-related requirement can still be ambiguous about whether it is implementing behavior, evaluating readiness, syncing baselines, or probing candidates. That ambiguity causes repeated caveats and creates risk that `Advance` treats one mode's evidence as another mode's proof.

## Work Mode Model

Every generator capability change should declare exactly one work mode before execution.

### `implementation-iteration`

Purpose: implement or adjust bounded generator output behavior.

Allowed actions:

- Modify `packages/project-generator/**` through a narrow seam.
- Add or update focused generator tests.
- Generate fresh output artifacts and browser evidence.
- Record visual safety, source drift, and residual mismatch evidence for the covered fixture.
- Preserve legacy fallback or degraded behavior.

Forbidden claims:

- Stable mismatch reduction.
- Capability promotion.
- Accepted baseline replacement.
- Global generator improvement.
- Holdout/cross-design success unless separately proven.

Required gates:

- Explicit selected capability and problem-space category.
- Visual Diff Hard Gate for affected outputs.
- Generated-source drift classification.
- Architecture drift check.
- Allowed/forbidden claims in GSD evidence.

### `promotion-readiness`

Purpose: decide whether implemented capabilities are ready to promote, defer, kill, hold out, or baseline-sync.

Allowed actions:

- Read archived OpenSpec/GSD/evidence artifacts.
- Produce readiness matrices and decisions.
- Update planning, specs, and architecture docs with decision outcomes.
- Create follow-up recommendations.

Forbidden actions and claims:

- No `packages/**` business-code edits.
- No accepted baseline replacement.
- No new generator behavior.
- No stable mismatch reduction claim unless promotion gates explicitly pass.

Required gates:

- Implementation evidence.
- Visual safety evidence.
- Positive/neutral/negative visual delta classification.
- Capability-effect evidence.
- Generated-source drift status.
- Baseline-sync readiness.
- Holdout or cross-experiment evidence.
- Architecture drift check.

### `baseline-sync`

Purpose: update accepted baselines after evidence proves the current generated output should become the reference.

Allowed actions:

- Update accepted baseline artifacts, manifests, and baseline-sync reports.
- Record deterministic dependency and generated-source equivalence or accepted semantic drift.
- Update docs/specs that describe baseline status.

Forbidden actions and claims:

- No generator behavior changes.
- No probe-only evidence as baseline replacement authority.
- No promotion unless a separate promotion-readiness decision allows it.
- No stable mismatch reduction claim from baseline update alone.

Required gates:

- Prior readiness decision authorizing baseline-sync or explicit user-approved baseline-sync scope.
- Dependency determinism or normalization evidence.
- Generated-source drift classification.
- Visual evidence comparing candidate output to the intended accepted target.
- Rollback or legacy baseline reference.

### `discovery-probe`

Purpose: collect isolated candidate evidence when selection is blocked by insufficient attribution or ranking evidence.

Allowed actions:

- Run deterministic probe interventions through the governed probe runner.
- Produce isolated candidate output, visual diff reports, source drift classification, and ranking inputs.
- Recommend candidate selection, rejection, split, or more evidence.

Forbidden actions and claims:

- No default generator behavior change unless explicitly scoped as probe-mode code in a separate implementation seam.
- No accepted baseline replacement.
- No capability promotion.
- No stable mismatch reduction claim.
- No bypass of Visual Diff Hard Gate or source drift classification.

Required gates:

- Probe hypothesis.
- Intervention mode and fixture scope.
- Isolated report path.
- Visual diff evidence.
- Source drift classification.
- Exit decision and allowed/forbidden claims.

## Template Contract

Future OpenSpec changes affecting generator capability work should include a `Generator Capability Work Mode` block in proposal/design/tasks or equivalent artifacts with:

- `mode`: one of the four governed modes.
- `why this mode`: why another mode is not appropriate.
- `allowed actions`.
- `forbidden actions`.
- `required evidence gates`.
- `allowed claims`.
- `forbidden claims`.
- `stop/split conditions`.
- `output-affecting`: yes/no and Visual Diff Hard Gate status.

GSD phase artifacts should consume this block as execution context. GSD may record evidence and execution results, but it must not redefine the selected work mode or weaken OpenSpec requirements.

Agent Fabric may add deterministic checks that a generator capability change declares a valid mode and includes required fields. Agent Fabric must not decide whether the visual evidence proves business success.

## Architecture Impact

This change should be reflected in workflow and generator architecture documents so future agents understand the capability lifecycle:

1. Select capability using attribution and evidence.
2. Implement through `implementation-iteration`.
3. Evaluate using `promotion-readiness`.
4. Baseline-sync only when authorized.
5. Use `discovery-probe` only for ranked evidence when selection is blocked.

## Compatibility

Existing archived changes remain valid historical records. They should not be rewritten. New changes should follow the mode contract once this governance change is implemented.

## Risks

- Risk: mode labels become ceremony without enforcement.
  Mitigation: update templates and generated runtime instructions, and add deterministic Agent Fabric checks if feasible.

- Risk: implementation work gets blocked by promotion-level evidence requirements.
  Mitigation: keep implementation completion and promotion readiness as separate modes with separate allowed claims.

- Risk: discovery probes become a way to bypass gates.
  Mitigation: encode explicit forbidden claims and require isolated reports plus source/visual evidence.

- Risk: baseline-sync mutates accepted evidence without clear authority.
  Mitigation: require prior readiness authorization and deterministic drift classification.

## Rollout

- Migration: apply the mode contract to future generator capability changes; do not rewrite archived changes.
- Compatibility: existing workflows continue to run; new mode fields add guardrails and claim boundaries.
- Fallback: if a change cannot be classified into one mode, mark it `unclassified-work-mode` and stop before execution until the scope is split or clarified.
