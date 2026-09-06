# Tasks: evaluate-generator-capabilities-promotion-readiness

## 1. Characterize

- [x] 1.1 Inventory archived OpenSpec and GSD evidence for Font Metrics, Responsive Constraints, and Layout Stack.
- [x] 1.2 Record current claim boundaries: no stable mismatch reduction, no promotion, no accepted baseline replacement, no global generator improvement.
- [x] 1.3 Identify required gates for promotion readiness: Implementation, Visual Safety, Delta, Capability Effect, Generated-Source Drift, Baseline Sync, Holdout/Cross-Experiment, and Architecture Drift.
- [x] 1.4 Confirm this change is planning-only and does not require Visual Diff Hard Gate because generated output will not change.

## 2. Select

- [x] 2.1 Define the constrained decision values: `promote`, `defer`, `kill`, `needs-holdout`, and `needs-baseline-sync`.
- [x] 2.2 Define the earliest-blocking-next-action rule for capabilities with multiple missing or failed gates.
- [x] 2.3 Define what evidence is sufficient, missing, stale, contaminated, or blocked for each gate.

## 3. Contract

- [x] 3.1 Add a delta spec for promotion-readiness evaluation under `generator-capability-selection`.
- [x] 3.2 Define the required GSD report shape for `CAPABILITY_PROMOTION_READINESS.md`.
- [x] 3.3 Define allowed and forbidden claims for each possible decision value.

## 4. Implementation

- [x] 4.1 Produce `.planning/phases/evaluate-generator-capabilities-promotion-readiness/CAPABILITY_PROMOTION_READINESS.md` from archived evidence.
- [x] 4.2 Update `.planning/ROADMAP.md` with the evaluation outcome and next safe roadmap direction.
- [x] 4.3 Update architecture docs only if the evaluation changes durable capability lifecycle rules.
- [x] 4.4 Do not edit `packages/**`, generated output, accepted baselines, accepted screenshots, or evidence manifests.

## 5. Verification

- [x] 5.1 Run `openspec validate evaluate-generator-capabilities-promotion-readiness --strict`.
- [x] 5.2 Run `agent-fabric handoff ready --target . --change evaluate-generator-capabilities-promotion-readiness --phase evaluate-generator-capabilities-promotion-readiness --check` before execution.
- [x] 5.3 Run `agent-fabric handoff complete --target . --change evaluate-generator-capabilities-promotion-readiness --phase evaluate-generator-capabilities-promotion-readiness --check` only after the GSD report, tasks, and summary evidence exist.
- [x] 5.4 Run `agent-fabric doctor --target .`, `agent-fabric generate --target . --runtime all --check`, and `git diff --check`.

## 6. Architecture Drift Check

- [x] 6.1 Confirm this change did not implement business code or mutate accepted evidence.
- [x] 6.2 Confirm promotion, mismatch-improvement, and baseline-replacement claims remain forbidden unless separately proven.
- [x] 6.3 Confirm the next recommended roadmap action is traceable to the readiness matrix rather than preference or recency.
