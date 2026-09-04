---
phase_id: add-responsive-constraints-probe-mode
change_id: add-responsive-constraints-probe-mode
status: passed
updated_at: 2026-09-04T15:40:00+08:00
---

# Verification: add-responsive-constraints-probe-mode

## Scope Verified

- Implemented one deterministic governed intervention mode: `responsive-constraints-probe`.
- The implementation is limited to `packages/delivery-runner/**` and does not modify `packages/project-generator/**`.
- Probe execution writes only under isolated `artifacts/governed-probes/**` paths.
- Accepted evidence, accepted generated source, baseline manifests, and promoted specs are not modified by this change.

## Automated Checks

| Command | Result | Evidence |
| --- | --- | --- |
| `node --experimental-strip-types --test packages/delivery-runner/test/governed-probe-runner.test.ts` | passed | Targeted governed probe runner suite passed `14/14` after adding `responsive-constraints-probe` coverage. |
| `npm run test:delivery-runner` | passed | Full delivery-runner test suite passed `213/213`. |
| `npm run probe:governed -- --manifest artifacts/governed-probes/run-first-governed-capability-discovery-probe-batch/responsive-constraints/experiment-02-generalization-challenge/responsive-constraints-probe-20260904/manifest.json` | passed | Governed Responsive probe completed with dependency preflight, source diff classification, browser screenshot, and visual diff evidence. |
| `openspec validate add-responsive-constraints-probe-mode --strict` | passed | OpenSpec change remains valid after implementation evidence updates. |
| `agent-fabric doctor --target .` | passed | Agent Fabric registry and generated runtime files are consistent. |
| `agent-fabric generate --target . --runtime all --check` | passed | Generated runtime instructions are up to date. |
| `git diff --check` | passed | No whitespace errors detected. |

## Issue Analysis

Problem: Responsive Constraints lacked comparable evidence while Typography and Layout had governed evidence.
Problem Type: `Evidence Gap`, `Capability Effect Attribution`, and `Gate Bypass Risk`.
Affected Gate: `Visual Diff Hard Gate`, source diff classification, candidate ranking, future implementation selection, and promotion.
Evidence Observed: The prior Responsive report was `unsupported-intervention-mode`, `unclassified`, and lacked visual diff evidence.
Decision: Add a focused Responsive probe mode, keep claims candidate-only, and require Visual Diff Hard Gate evidence before batch ranking.
Verification Evidence: Targeted tests passed and the Responsive manifest produced `passed` probe, source diff, and visual diff reports.
Allowed Claims: `responsive-constraints-probe` can now execute through the governed runner and produce candidate-ranking visual/source evidence.
Forbidden Claims: Responsive Constraints is not selected, promoted, baseline-replacing, stable, or proven to improve default `project-generator` output.

## Responsive Probe Evidence

- Manifest: `artifacts/governed-probes/run-first-governed-capability-discovery-probe-batch/responsive-constraints/experiment-02-generalization-challenge/responsive-constraints-probe-20260904/manifest.json`
- Generated project: `artifacts/governed-probes/run-first-governed-capability-discovery-probe-batch/responsive-constraints/experiment-02-generalization-challenge/responsive-constraints-probe-20260904/generated/app`
- Status: `passed`
- Dependency preflight: `passed`
- Intervention mode: `responsive-constraints-probe`
- Changed file: `artifacts/governed-probes/run-first-governed-capability-discovery-probe-batch/responsive-constraints/experiment-02-generalization-challenge/responsive-constraints-probe-20260904/generated/app/app/globals.css`
- Source diff classification: `expected-capability-drift`
- Probe report: `artifacts/governed-probes/run-first-governed-capability-discovery-probe-batch/responsive-constraints/experiment-02-generalization-challenge/responsive-constraints-probe-20260904/reports/probe-report.json`
- Source diff report: `artifacts/governed-probes/run-first-governed-capability-discovery-probe-batch/responsive-constraints/experiment-02-generalization-challenge/responsive-constraints-probe-20260904/reports/source-diff-classification.json`
- Blockers: none

## Visual Diff Hard Gate

- Required: yes
- Reason: `responsive-constraints-probe` creates an output-affecting candidate artifact used as candidate-ranking evidence.
- Generation evidence: `artifacts/governed-probes/run-first-governed-capability-discovery-probe-batch/responsive-constraints/experiment-02-generalization-challenge/responsive-constraints-probe-20260904/generated/app`
- Browser render evidence: `artifacts/governed-probes/run-first-governed-capability-discovery-probe-batch/responsive-constraints/experiment-02-generalization-challenge/responsive-constraints-probe-20260904/screenshots/home.png`
- Target screenshot: `examples/experiment-02-generalization-challenge/evidence/accepted/visual/mobile.png`
- Generated screenshot: `artifacts/governed-probes/run-first-governed-capability-discovery-probe-batch/responsive-constraints/experiment-02-generalization-challenge/responsive-constraints-probe-20260904/screenshots/home.png`
- Visual diff or mismatch report: `artifacts/governed-probes/run-first-governed-capability-discovery-probe-batch/responsive-constraints/experiment-02-generalization-challenge/responsive-constraints-probe-20260904/reports/visual-diff.json`; diff image `artifacts/governed-probes/run-first-governed-capability-discovery-probe-batch/responsive-constraints/experiment-02-generalization-challenge/responsive-constraints-probe-20260904/diff/home.png`
- Threshold: max mismatch ratio `0.01`; pixelmatch threshold `0.15`
- Viewport: `390x844`
- Command: `npm run build && npm run dev -- -H 127.0.0.1 -p 3450`
- Timestamp: `2026-09-04T15:32:11.368Z` probe report; `2026-09-04T15:32:27.463Z` visual report
- Result: passed
- Mismatch ratio: `0`
- Blocking status: pass

## Claim Boundaries

- Allowed claim: `responsive-constraints-probe` can now be executed through the governed runner and produces candidate-ranking visual/source evidence.
- Forbidden claims: Responsive Constraints is not selected, promoted, baseline-replacing, stable, or proven to improve default `project-generator` output.
- Typography and Layout probe behavior remain unchanged.

## Architecture Drift Check

- `packages/project-generator/**` was not changed.
- `openspec/specs/**` was not promoted by this follow-up.
- The active probe batch consumes this result as evidence only and remains separate from capability selection.
- Visual Diff Hard Gate is satisfied for the executed Responsive probe artifact.
