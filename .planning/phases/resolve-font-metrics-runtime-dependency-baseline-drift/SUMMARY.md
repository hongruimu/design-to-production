# Summary: resolve-font-metrics-runtime-dependency-baseline-drift

## Result

- Status: handoff complete; ready to archive on explicit user request.
- Work mode: `promotion-readiness`.
- Decision: `dependency-normalization-required`.
- Reason: the root `@next/font` to `@fontsource/inter` manifest migration is intentional for the Font Metrics seam, but the Experiment 01 lockfile also includes unrelated transitive runtime dependency version drift.

## Completed

- Created GSD execution plan in `.planning/phases/resolve-font-metrics-runtime-dependency-baseline-drift/PLAN.md`.
- Produced the decision report in `.planning/phases/resolve-font-metrics-runtime-dependency-baseline-drift/runtime-dependency-baseline-drift-decision.md`.
- Updated `openspec/changes/resolve-font-metrics-runtime-dependency-baseline-drift/specs/residual-mismatch-baseline-readiness/spec.md` with the mixed-drift rule.
- Updated `.planning/ROADMAP.md` and `docs/architecture/project-generator-system-roadmap.md` with the outcome and next safe action.
- Recorded verification evidence in `.planning/phases/resolve-font-metrics-runtime-dependency-baseline-drift/VERIFICATION.md`.

## Allowed Claims

- Font Metrics runtime dependency drift was evaluated.
- The root `@fontsource/inter` migration is intentional and scoped to the Font Metrics seam.
- Font Metrics baseline-sync remains blocked until dependency normalization separates or explicitly reconciles unrelated transitive lockfile drift.

## Forbidden Claims

- Font Metrics is promoted.
- Accepted baselines are replaced.
- Stable mismatch reduction is proven.
- Generated output changed in this phase.
- The full Experiment 01 lockfile drift is authorized.
- Global `project-generator` quality improved.

## Next Safe Action

Create a focused dependency-normalization or baseline-sync-preflight change that isolates the authorized `@fontsource/inter` manifest migration from unrelated transitive lockfile/runtime dependency drift before any Font Metrics baseline-sync or promotion work.
