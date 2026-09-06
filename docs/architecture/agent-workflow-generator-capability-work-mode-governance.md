# Generator Capability Work Mode Governance

## Purpose

This document defines the project-local workflow governance for `project-generator` capability work. It exists to remove repeated prompt-level caveats and to keep four different lifecycle activities from being treated as interchangeable evidence.

A generator capability change must declare exactly one governed work mode before execution unless it is clearly unrelated and records `not-applicable` with a reason.

## Source-Of-Truth Boundaries

- OpenSpec owns durable work-mode requirements, acceptance contracts, and change scope.
- GSD owns execution plans, evidence capture, verification records, and phase summaries.
- Agent Fabric owns deterministic structural checks, runtime instruction generation, and drift checks.
- Architecture docs own long-term principles and lifecycle vocabulary.
- Visual evidence owns output-effect claims; unit tests, generated-runtime checks, and workflow metadata cannot replace visual proof for output-affecting generator work.

## Work Modes

### `implementation-iteration`

Use when a change implements or adjusts bounded generator output behavior.

Allowed actions:

- Modify `packages/project-generator/**` only through the declared seam and within the selected project boundary.
- Add focused generator tests and generated-runtime checks.
- Produce fresh generated artifacts, browser render evidence, screenshots, visual diff reports, and generated-source drift classification for affected fixtures.
- Preserve legacy fallback or degraded behavior.

Forbidden claims:

- Stable mismatch reduction.
- Capability promotion.
- Accepted baseline replacement.
- Global `project-generator` improvement.
- Holdout or cross-design success unless separately proven.

Required evidence gates:

- Selected capability and problem-space category.
- Explicit fallback, degraded, unsupported, or legacy behavior.
- Visual Diff Hard Gate for affected outputs.
- Generated-source drift classification.
- Architecture drift check.
- Allowed and forbidden claims recorded in GSD evidence.

### `promotion-readiness`

Use when a change evaluates whether implemented capabilities are ready to promote, defer, kill, collect holdout evidence, baseline-sync, or gather more evidence.

Allowed actions:

- Read archived OpenSpec, GSD, visual evidence, and generated-source evidence.
- Produce readiness matrices, missing-evidence records, decisions, and next safe actions.
- Update planning, OpenSpec, and architecture documentation outcomes.

Forbidden actions and claims:

- Do not edit `packages/**` business code.
- Do not change accepted baselines.
- Do not introduce new generator behavior.
- Do not claim stable mismatch reduction unless every promotion gate explicitly passes.

Required evidence gates:

- Implementation evidence.
- Visual safety evidence.
- Visual delta evidence.
- Capability-effect evidence.
- Generated-source drift status.
- Baseline-sync readiness.
- Holdout or cross-experiment evidence.
- Architecture drift check.

### `baseline-sync`

Use when a change updates scoped accepted baselines after explicit readiness or user-approved baseline-sync authority.

Allowed actions:

- Update scoped accepted baseline artifacts, manifests, mismatch reports, or baseline references.
- Record dependency determinism, normalization evidence, generated-source drift classification, and rollback references.
- Update documentation that describes baseline state.

Forbidden actions and claims:

- Do not change generator behavior.
- Do not treat probe-only evidence as baseline replacement authority.
- Do not promote a capability unless a separate promotion-readiness decision authorizes it.
- Do not claim stable mismatch reduction from baseline mutation alone.

Required evidence gates:

- Prior readiness decision or explicit baseline-sync scope.
- Dependency determinism or normalization evidence.
- Generated-source drift classification.
- Visual evidence against the intended accepted target.
- Rollback or previous-baseline reference.

### `discovery-probe`

Use when a change runs isolated candidate interventions to produce ranking evidence while strict gates correctly block direct selection or promotion.

Allowed actions:

- Run deterministic governed probe interventions.
- Produce isolated candidate output, visual diff reports, source drift classification, and ranking inputs.
- Recommend candidate selection, rejection, split, or more-evidence-required decisions.

Forbidden actions and claims:

- Do not change default generator behavior unless a separate implementation change explicitly scopes probe-mode code.
- Do not replace accepted baselines.
- Do not promote a capability.
- Do not claim stable mismatch reduction.
- Do not bypass Visual Diff Hard Gate or generated-source drift classification.

Required evidence gates:

- Probe hypothesis, intervention mode, and fixture scope.
- Isolated output and report paths.
- Visual diff evidence.
- Generated-source drift classification.
- Exit decision with allowed and forbidden claims.

## Required Template Fields

Generator capability changes must include a `Generator Capability Work Mode` block or equivalent fields:

```text
- Mode: implementation-iteration | promotion-readiness | baseline-sync | discovery-probe | not-applicable
- Why this mode:
- Why other modes are excluded:
- Allowed actions:
- Forbidden actions:
- Required evidence gates:
- Allowed claims:
- Forbidden claims:
- Output-affecting: yes | no
- Visual Diff Hard Gate: required | not-applicable
- Stop/split conditions:
```

## Execution Rules

- A change that mixes modes must split unless the secondary mode is only recorded as a follow-up recommendation.
- `unclassified-work-mode` blocks execution until the scope is clarified or split.
- Visual safety for covered fixtures can support implementation completion, but it does not prove promotion or stable mismatch reduction.
- Probe evidence can support candidate ranking, but it does not replace implementation, promotion, or baseline-sync gates.
- Baseline-sync evidence can support accepted artifact mutation, but it does not prove generator behavior improved.
- Agent Fabric may check that required mode fields exist and runtime instructions are synchronized; it must not judge visual or business correctness.

## Allowed Claims By Mode

| Mode | Allowed Completion Claim | Claims Still Forbidden Without Separate Proof |
| --- | --- | --- |
| `implementation-iteration` | Bounded implementation completed and visually safe for covered fixtures | promotion, baseline replacement, stable mismatch reduction, global improvement |
| `promotion-readiness` | Readiness decision made from archived evidence | implementation, baseline mutation, stable mismatch reduction unless all gates pass |
| `baseline-sync` | Scoped accepted baseline artifacts updated under cited authority | generator behavior changed, promotion, stable mismatch reduction |
| `discovery-probe` | Isolated ranking evidence produced | default behavior change, promotion, baseline replacement, stable mismatch reduction |

## Relationship To Existing Workflows

- Requirement Initialization must ask for or infer the mode when initializing generator capability work.
- Advance must execute only the declared mode and preserve mode-specific gates.
- Archive must verify that completed evidence supports only the mode's allowed claims.
- Issue Analysis must be applied when mode ambiguity, evidence sufficiency, claim boundaries, promotion, baseline sync, or routing are non-trivial.
