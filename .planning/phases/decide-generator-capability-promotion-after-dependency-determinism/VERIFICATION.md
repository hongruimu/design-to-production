# Verification

## Commands

| Command | Status | Evidence |
| --- | --- | --- |
| `npx agent-fabric handoff ready --target . --change decide-generator-capability-promotion-after-dependency-determinism --phase decide-generator-capability-promotion-after-dependency-determinism --check` | passed | PLAN exists and handoff bridge references the active OpenSpec change. |
| `npx openspec validate decide-generator-capability-promotion-after-dependency-determinism --strict` | passed | Change is valid. |
| `npx openspec validate --all --strict` | passed | 21/21 OpenSpec items passed. |
| `npx agent-fabric doctor --target .` | passed | Agent Fabric registry, policies, templates, local OpenSpec schema, and runtime files checked successfully. |
| `npx agent-fabric generate --target . --runtime all --check` | passed | Runtime generated files are current. |
| `git diff --check` | passed | No whitespace errors. |
| protected-scope diff check | passed | `git diff --name-only` showed no `packages/**`, accepted baseline, accepted screenshot, provider artifact, generated output, or experiment evidence files changed. |

## Scope Check

- Work mode: `promotion-readiness`.
- Output-affecting: no.
- Visual Diff Hard Gate: not-applicable because generated output did not change.
- `packages/**` changed: no.
- Accepted baselines changed: no.
- Accepted screenshots changed: no.
- Provider artifacts changed: no.
- Experiment evidence changed: no.

## Evidence Review

- Font Metrics implementation evidence: `.planning/phases/implement-font-metrics-fallback-capability/SUMMARY.md`, `.planning/phases/implement-font-metrics-fallback-capability/VERIFICATION.md`, `.planning/phases/implement-font-metrics-fallback-capability/visual-delta-capability-effect.md`.
- Font Metrics baseline readiness evidence: `.planning/phases/prepare-font-metrics-baseline-sync-readiness/SUMMARY.md`, `.planning/phases/resolve-font-metrics-runtime-dependency-baseline-drift/runtime-dependency-baseline-drift-decision.md`, `.planning/phases/normalize-font-metrics-generated-runtime-dependencies/font-metrics-dependency-normalization-readiness.md`.
- Dependency determinism evidence: `.planning/phases/implement-generated-runtime-dependency-determinism-policy/generated-runtime-dependency-determinism-report.md` and `.planning/phases/implement-generated-runtime-dependency-determinism-policy/VERIFICATION.md`.
- Responsive Constraints evidence: `.planning/phases/implement-responsive-constraints-generator-capability/SUMMARY.md` and `.planning/phases/implement-responsive-constraints-generator-capability/VERIFICATION.md`.
- Layout Stack evidence: `.planning/phases/implement-layout-stack-repeated-section-composition/SUMMARY.md`, `.planning/phases/implement-layout-stack-repeated-section-composition/VERIFICATION.md`, and `.planning/phases/implement-layout-stack-repeated-section-composition/layout-stack-region-delta.json`.

## Visual Diff Hard Gate

- Required: not-applicable
- Reason: this phase did not change generated page output or run new output-affecting implementation.
- Existing visual evidence reviewed: yes, as decision input only.
- Blocking rule: if a later phase changes generated output or claims mismatch improvement, fresh Visual Diff Hard Gate evidence is required.

## Decision Evidence

- Decision artifact: `.planning/phases/decide-generator-capability-promotion-after-dependency-determinism/capability-promotion-decision.md`.
- Font Metrics decision: `baseline-sync-required`.
- Responsive Constraints decision: `holdout-required`.
- Layout Stack decision: `defer`.
- Next concrete change: `sync-font-metrics-baseline-after-dependency-determinism`.

## Issue Analysis Record

Problem: The project had implemented several generator capabilities without converting evidence into lifecycle decisions.
Problem Type: Evidence Gap, Workflow Routing Gate, Baseline Drift, Promotion Gate risk.
Affected Gate: Promotion Gate, Baseline Sync Gate, Delta Gate, Capability Effect Gate, Architecture Drift Gate.
Evidence Observed: Font Metrics has the strongest bounded delta/effect evidence but still lacks accepted baseline replacement; Responsive Constraints is safe but lacks holdout; Layout Stack is safe but neutral in region delta.
Root Cause: Prior changes correctly stopped before overclaiming, but the roadmap now needs lifecycle state closure.
Decision: Route Font Metrics to `baseline-sync-required`, Responsive Constraints to `holdout-required`, and Layout Stack to `defer`.
Verification Evidence: Decision artifact and command results listed above.
Allowed Claims: lifecycle decisions are recorded; Font Metrics is the next baseline-sync candidate; Responsive needs holdout; Layout Stack is deferred.
Forbidden Claims: no capability is promoted; stable mismatch reduction is not proven; accepted baseline replacement is not authorized; global generator improvement is not proven.
