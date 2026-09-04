# Summary

## Outcome

Completed the post-Font Metrics generator capability selection phase as a planning-only change. The decision is `no-output-capability-selected`: the next safe requirement should produce residual visual mismatch attribution and baseline-sync readiness before implementing `Layout Stack`, `Responsive Constraints`, `Asset and Vector Handling`, `Token and Theme Emission`, Typography stabilization, or any other output-affecting generator capability.

## Changed Files

- `.planning/phases/select-next-generator-capability-after-font-metrics/selection-report.md`
- `.planning/phases/select-next-generator-capability-after-font-metrics/VERIFICATION.md`
- `.planning/phases/select-next-generator-capability-after-font-metrics/SUMMARY.md`
- `docs/architecture/project-generator-system-roadmap.md`
- `docs/architecture/project-generator-capability-system-adversarial-review.md`
- `docs/architecture/project-generator.md`
- `openspec/changes/select-next-generator-capability-after-font-metrics/tasks.md`

## Decision

- Font Metrics remains `implementation-complete-not-promoted`.
- Covered Experiment 01/02 visual safety exists, but stable promotion and baseline replacement remain deferred.
- Residual mismatch is high-impact `unclassified` because current evidence is full-page aggregate rather than region-attributed.
- Candidate scorecard was produced for Layout Stack, Responsive Constraints, Asset and Vector Handling, Token and Theme Emission, and Typography stabilization.
- No candidate is selected for immediate implementation because the evidence cannot safely distinguish whether the next visual delta should be attributed to layout, responsive behavior, assets, tokens, typography, upstream IR, framework emission, or verification scaling.

## Evidence

- `openspec validate select-next-generator-capability-after-font-metrics --strict` passed.
- `node --experimental-strip-types ../agent-fabric/src/cli.ts doctor --target .` passed.
- `node --experimental-strip-types ../agent-fabric/src/cli.ts generate --target . --runtime all --check` passed.
- `git diff --check` passed.
- `git status --short -- packages examples` passed with no output.
- `node --experimental-strip-types ../agent-fabric/src/cli.ts handoff ready --target . --change select-next-generator-capability-after-font-metrics --phase select-next-generator-capability-after-font-metrics --check` passed before execution.

## Safe State

- Status: `ready-to-archive`.
- Visual Diff Hard Gate: `not-applicable` because this phase is planning-only and does not affect generated page output.
- Handoff completion check and write passed; next safe delivery point is `ready-to-archive`.

## Follow-Up

- Create the next requirement for residual mismatch attribution and baseline-sync readiness.
- Only after that evidence exists should a later change select an output-affecting capability implementation.
- Any such implementation must satisfy the Visual Diff Hard Gate before completion, archive, promotion, baseline replacement, or mismatch-improvement claims.
