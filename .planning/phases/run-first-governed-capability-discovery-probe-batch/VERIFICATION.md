# Verification: run-first-governed-capability-discovery-probe-batch

## Status

- Overall status: passed
- Safe delivery point: `ready-to-archive`
- Recorded at: 2026-09-04T16:00:00+08:00

## Commands Run

| Command | Result | Notes |
| --- | --- | --- |
| `npx agent-fabric handoff ready --target . --change run-first-governed-capability-discovery-probe-batch --phase run-first-governed-capability-discovery-probe-batch --check` | passed | Handoff ready gate passed after returning from follow-up archives. |
| `npm run probe:governed -- --manifest artifacts/governed-probes/run-first-governed-capability-discovery-probe-batch/typography-stabilization/experiment-01-cruip-simple-light/typography-stabilization-probe-20260904/manifest.json` | passed | Typography report status `passed`; source diff `expected-capability-drift`; visual mismatch `0.00006497129017334748 <= 0.01`. |
| `npm run probe:governed -- --manifest artifacts/governed-probes/run-first-governed-capability-discovery-probe-batch/layout-stack/experiment-01-cruip-simple-light/layout-stack-probe-20260904/manifest.json` | passed | Layout report status `passed`; source diff `expected-capability-drift`; visual mismatch `0 <= 0.01`. |
| `npm run probe:governed -- --manifest artifacts/governed-probes/run-first-governed-capability-discovery-probe-batch/responsive-constraints/experiment-02-generalization-challenge/responsive-constraints-probe-20260904/manifest.json` | passed | Responsive report status `passed`; source diff `expected-capability-drift`; visual mismatch `0 <= 0.01`. |
| `npx openspec validate run-first-governed-capability-discovery-probe-batch --strict` | passed | Active batch change remains valid after ranking decision update. |
| `npx openspec validate --all --strict` | passed | All OpenSpec changes/specs validate after follow-up archive and ranking decision. |
| `npx agent-fabric doctor --target .` | passed | Agent Fabric registry and generated runtime files are consistent. |
| `npx agent-fabric generate --target . --runtime all --check` | passed | Generated runtime instructions are up to date. |
| `git diff --check` | passed | No whitespace errors detected. |

## Issue Analysis

Problem: three probes now pass safety/source gates, but ranking could overclaim implementation or improvement.
Problem Type: `Evidence Gap`, `Capability Effect Attribution`, `Promotion Gate`, and `Gate Bypass Risk`.
Affected Gate: Visual Diff Hard Gate, Delta Gate, Capability Effect Gate, Baseline Sync Gate, Promotion Gate, future implementation selection.
Evidence Observed: Typography, Layout, and Responsive probes all have passed reports, expected source drift, and visual mismatch under threshold.
Decision: select `responsive-constraints` only as the next implementation candidate; do not claim implementation, promotion, baseline replacement, default generator improvement, or stable mismatch reduction.
Verification Evidence: probe reports, source diff reports, visual diff reports, OpenSpec validation, Agent Fabric checks, and `git diff --check`.
Allowed Claims: probe batch evidence is complete; Responsive is selected for a later implementation change.
Forbidden Claims: no capability is implemented, promoted, baseline-replacing, stable, or proven mismatch-improving by this batch.

## Probe Evidence

- Typography probe report: `artifacts/governed-probes/run-first-governed-capability-discovery-probe-batch/typography-stabilization/experiment-01-cruip-simple-light/typography-stabilization-probe-20260904/reports/probe-report.json`
- Typography visual report: `artifacts/governed-probes/run-first-governed-capability-discovery-probe-batch/typography-stabilization/experiment-01-cruip-simple-light/typography-stabilization-probe-20260904/reports/visual-diff.json`
- Layout probe report: `artifacts/governed-probes/run-first-governed-capability-discovery-probe-batch/layout-stack/experiment-01-cruip-simple-light/layout-stack-probe-20260904/reports/probe-report.json`
- Layout visual report: `artifacts/governed-probes/run-first-governed-capability-discovery-probe-batch/layout-stack/experiment-01-cruip-simple-light/layout-stack-probe-20260904/reports/visual-diff.json`
- Responsive probe report: `artifacts/governed-probes/run-first-governed-capability-discovery-probe-batch/responsive-constraints/experiment-02-generalization-challenge/responsive-constraints-probe-20260904/reports/probe-report.json`
- Responsive visual report: `artifacts/governed-probes/run-first-governed-capability-discovery-probe-batch/responsive-constraints/experiment-02-generalization-challenge/responsive-constraints-probe-20260904/reports/visual-diff.json`

## Visual Diff Hard Gate

- Required: yes
- Reason: the probe batch evaluates output-affecting candidate artifacts for generator capability ranking.
- Generation evidence: Typography `artifacts/governed-probes/run-first-governed-capability-discovery-probe-batch/typography-stabilization/experiment-01-cruip-simple-light/typography-stabilization-probe-20260904/generated/app`; Layout `artifacts/governed-probes/run-first-governed-capability-discovery-probe-batch/layout-stack/experiment-01-cruip-simple-light/layout-stack-probe-20260904/generated/app`; Responsive `artifacts/governed-probes/run-first-governed-capability-discovery-probe-batch/responsive-constraints/experiment-02-generalization-challenge/responsive-constraints-probe-20260904/generated/app`
- Browser render evidence: Typography `artifacts/governed-probes/run-first-governed-capability-discovery-probe-batch/typography-stabilization/experiment-01-cruip-simple-light/typography-stabilization-probe-20260904/screenshots/home.png`; Layout `artifacts/governed-probes/run-first-governed-capability-discovery-probe-batch/layout-stack/experiment-01-cruip-simple-light/layout-stack-probe-20260904/screenshots/home.png`; Responsive `artifacts/governed-probes/run-first-governed-capability-discovery-probe-batch/responsive-constraints/experiment-02-generalization-challenge/responsive-constraints-probe-20260904/screenshots/home.png`
- Target screenshot: Typography/Layout `examples/experiment-01-cruip-simple-light/evidence/accepted/visual/home.png`; Responsive `examples/experiment-02-generalization-challenge/evidence/accepted/visual/mobile.png`
- Generated screenshot: Typography `artifacts/governed-probes/run-first-governed-capability-discovery-probe-batch/typography-stabilization/experiment-01-cruip-simple-light/typography-stabilization-probe-20260904/screenshots/home.png`; Layout `artifacts/governed-probes/run-first-governed-capability-discovery-probe-batch/layout-stack/experiment-01-cruip-simple-light/layout-stack-probe-20260904/screenshots/home.png`; Responsive `artifacts/governed-probes/run-first-governed-capability-discovery-probe-batch/responsive-constraints/experiment-02-generalization-challenge/responsive-constraints-probe-20260904/screenshots/home.png`
- Visual diff or mismatch report: Typography `artifacts/governed-probes/run-first-governed-capability-discovery-probe-batch/typography-stabilization/experiment-01-cruip-simple-light/typography-stabilization-probe-20260904/reports/visual-diff.json`; Layout `artifacts/governed-probes/run-first-governed-capability-discovery-probe-batch/layout-stack/experiment-01-cruip-simple-light/layout-stack-probe-20260904/reports/visual-diff.json`; Responsive `artifacts/governed-probes/run-first-governed-capability-discovery-probe-batch/responsive-constraints/experiment-02-generalization-challenge/responsive-constraints-probe-20260904/reports/visual-diff.json`
- Threshold: max mismatch ratio `0.01`; pixelmatch threshold `0.15`
- Viewport: Typography/Layout `1440x4083`; Responsive `390x844`
- Command: `npm run probe:governed -- --manifest <candidate manifest>`
- Timestamp: Typography `2026-09-04T09:58:25.209Z`; Layout `2026-09-04T10:22:07.244Z`; Responsive `2026-09-04T15:32:11.368Z`
- Result: passed
- Blocking status: pass

## Ranking Decision

- Exit decision: `select-for-implementation`
- Selected candidate: `responsive-constraints`
- Ranking: Responsive Constraints, Layout Stack, Typography Stabilization.
- Required next change: a separate Responsive Constraints implementation change with Design IR facts, deterministic generator seam, source drift constraints, multi-viewport or holdout evidence, Visual Diff Hard Gate, and promotion/baseline gates still intact.

## Drift Checks

- Accepted evidence drift: no accepted evidence path was intentionally modified.
- Default generator drift: no persistent `packages/project-generator/**` change was made for probe execution.
- Source-diff classification: complete for Typography, Layout, and Responsive.
- Claim drift: selection is limited to a future implementation candidate; no promotion, baseline replacement, or stable mismatch-improvement claim is made.
