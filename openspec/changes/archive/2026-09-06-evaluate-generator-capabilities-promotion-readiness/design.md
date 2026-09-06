# Design: evaluate-generator-capabilities-promotion-readiness

## Overview

This change introduces a planning-only promotion-readiness evaluation for implemented `project-generator` capabilities. It does not change generator behavior. It reads archived OpenSpec specs, GSD verification artifacts, visual evidence summaries, generated-source drift classifications, and roadmap constraints to decide whether each implemented capability is ready for promotion or requires a different next action.

## Inputs

The evaluation must consume archived evidence for:

- `Font Metrics and Fallback`
  - archived OpenSpec change: `implement-font-metrics-fallback-capability`
  - GSD phase: `.planning/phases/implement-font-metrics-fallback-capability/`
- `Responsive Constraints`
  - archived OpenSpec change: `implement-responsive-constraints-generator-capability`
  - GSD phase: `.planning/phases/implement-responsive-constraints-generator-capability/`
- `Layout Stack / Repeated Section Composition`
  - archived OpenSpec change: `implement-layout-stack-repeated-section-composition`
  - GSD phase: `.planning/phases/implement-layout-stack-repeated-section-composition/`

The evaluation should also read:

- `docs/architecture/project-generator.md`
- `docs/architecture/project-generator-system-roadmap.md`
- `docs/architecture/project-generator-capability-system-adversarial-review.md`
- `openspec/specs/generator-capability-selection/spec.md`
- capability-specific specs under `openspec/specs/project-generator-*`
- generated-source drift and baseline-readiness specs when decisions depend on baseline sync.

## Readiness Matrix

Each capability must be evaluated across these gates:

| Gate | Purpose | Promotion impact |
| --- | --- | --- |
| Implementation Gate | Confirms deterministic seam exists with legacy fallback and tests. | Required for any non-`kill` decision. |
| Visual Safety Gate | Confirms fresh browser screenshot and visual diff pass threshold. | Required for `promote`, `needs-holdout`, or `needs-baseline-sync`. |
| Delta Gate | Determines whether output improved, stayed neutral, regressed, or is inconclusive against a comparable baseline. | Required before claiming mismatch improvement. |
| Capability Effect Gate | Connects observed visual/source changes to the capability rather than unrelated dependency/runtime/source drift. | Required for promotion. |
| Generated-Source Drift Gate | Classifies expected capability drift, metadata/dependency drift, semantic unrelated drift, and `unclassified`. | Blocking if high-impact drift remains unresolved. |
| Baseline Sync Gate | Determines whether accepted baseline replacement is needed, allowed, rejected, or deferred. | Required before baseline replacement. |
| Holdout / Cross-Experiment Gate | Checks whether evidence generalizes beyond the implementation fixture or has a justified holdout rationale. | Required for stable promotion. |
| Architecture Drift Gate | Confirms no broad rewrite, experiment-specific branching, hidden inference, or weakened guardrails. | Required for all final decisions. |

## Decision Values

Each capability must receive exactly one primary decision:

- `promote`: all promotion gates are satisfied; stable behavior may be proposed in a separate promotion/baseline-sync change if needed.
- `defer`: implementation may remain, but current evidence does not justify promotion or kill.
- `kill`: evidence shows the seam is harmful, not generalizable, or belongs outside `project-generator`.
- `needs-holdout`: implementation is safe enough, but promotion requires holdout or cross-experiment evidence.
- `needs-baseline-sync`: implementation is safe enough, but generated-source, dependency, or accepted baseline sync blocks promotion or baseline replacement.

If multiple conditions apply, the decision should choose the earliest blocking next action. For example, unresolved dependency drift should usually produce `needs-baseline-sync` before `needs-holdout` if the drift prevents reliable comparison.

## Expected GSD Artifact

Execution should produce:

- `.planning/phases/evaluate-generator-capabilities-promotion-readiness/CAPABILITY_PROMOTION_READINESS.md`

The report should contain:

- scope and source evidence paths;
- one readiness matrix per capability;
- per-capability decision and rationale;
- blocked/missing evidence list;
- allowed and forbidden claims;
- next safe roadmap recommendation;
- issue-analysis block if any gate ambiguity changes claims or routing.

## No-Business-Code Boundary

This change may update only planning/spec/architecture/roadmap artifacts. It must not edit `packages/**`, generated app output, accepted baselines, accepted screenshots, or evidence manifests.

## Risks And Mitigations

- **Risk:** promotion becomes a subjective judgment.
  - **Mitigation:** require evidence paths and gate-by-gate matrix entries.
- **Risk:** visual safety is mistaken for improvement.
  - **Mitigation:** separate Visual Safety Gate from Delta Gate and Capability Effect Gate.
- **Risk:** neutral capabilities accumulate forever.
  - **Mitigation:** require `defer`, `kill`, `needs-holdout`, or `needs-baseline-sync` with explicit next action.
- **Risk:** evidence from Experiment 01/02 overfits the generator.
  - **Mitigation:** holdout/cross-experiment evidence remains mandatory for stable promotion.
