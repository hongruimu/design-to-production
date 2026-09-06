# Summary: decide-generator-capability-promotion-after-dependency-determinism

## Result

- Status: ready-to-archive
- Work mode: `promotion-readiness`
- Output-affecting: no
- Visual Diff Hard Gate: not-applicable because no generated output changed

## Decisions

| Capability | Decision | Next action |
| --- | --- | --- |
| Font Metrics and Fallback | `baseline-sync-required` | Initialize `sync-font-metrics-baseline-after-dependency-determinism`. |
| Responsive Constraints | `holdout-required` | Run holdout/cross-experiment verification after Font Metrics baseline-sync if still relevant. |
| Layout Stack / Repeated Section Composition | `defer` | Do not continue Layout Stack until stronger effect evidence exists. |

## Completed

- Created `capability-promotion-decision.md` with one lifecycle decision per implemented capability.
- Preserved the distinction between implementation completion, visual safety, baseline-sync, holdout, promotion, and stable mismatch reduction.
- Selected one concrete next change instead of another generic evaluation loop.
- Verified no `packages/**`, accepted baseline, screenshot, provider artifact, generated output, or experiment evidence files changed.

## Verification

- `npx openspec validate decide-generator-capability-promotion-after-dependency-determinism --strict`: passed.
- `npx openspec validate --all --strict`: passed.
- `npx agent-fabric doctor --target .`: passed.
- `npx agent-fabric generate --target . --runtime all --check`: passed.
- `git diff --check`: passed.
- `npx agent-fabric handoff complete --target . --change decide-generator-capability-promotion-after-dependency-determinism --phase decide-generator-capability-promotion-after-dependency-determinism --check`: passed.
- `npx agent-fabric handoff complete --target . --change decide-generator-capability-promotion-after-dependency-determinism --phase decide-generator-capability-promotion-after-dependency-determinism --write`: passed.

## Allowed Claims

- Capability lifecycle decisions are recorded for the three implemented generator capabilities.
- Font Metrics is the next concrete baseline-sync candidate.
- Responsive Constraints requires holdout evidence before promotion.
- Layout Stack is deferred due to neutral covered delta and unproven effect.

## Forbidden Claims

- No capability is promoted by this change.
- No accepted baseline is replaced.
- Stable mismatch reduction is not proven.
- Global generator improvement is not proven.
