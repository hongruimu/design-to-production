---
phase_id: add-layout-stack-probe-mode
change_id: add-layout-stack-probe-mode
status: passed
updated_at: 2026-09-04T10:30:00+08:00
---

# Verification: add-layout-stack-probe-mode

## Scope Verified

- Implemented one deterministic governed intervention mode: `layout-stack-probe`.
- The implementation is limited to `packages/delivery-runner/**` and does not modify `packages/project-generator/**`.
- Probe execution writes only under isolated `artifacts/governed-probes/**` paths.
- Accepted evidence, accepted generated source, baseline manifests, and promoted specs are not modified by this change.

## Automated Checks

| Command | Result | Evidence |
| --- | --- | --- |
| `node --experimental-strip-types --test packages/delivery-runner/test/governed-probe-runner.test.ts` | passed | Targeted governed probe runner suite passed `12/12` after adding `layout-stack-probe` coverage. |
| `npm run test:delivery-runner` | passed | Full delivery-runner test suite passed `211/211`. |
| `npm run probe:governed -- --manifest artifacts/governed-probes/run-first-governed-capability-discovery-probe-batch/layout-stack/experiment-01-cruip-simple-light/layout-stack-probe-20260904/manifest.json` | passed | Governed Layout probe completed with dependency preflight, source diff classification, browser screenshot, and visual diff evidence. |

## Issue Analysis

Problem: `agent-fabric handoff complete --check` rejected the first `VERIFICATION.md` shape.
Problem Type: `Workflow Gap` and `Evidence Gap`.
Affected Gate: `Archive Gate`, `Workflow Routing Gate`, and `Visual Diff Hard Gate`.
Evidence Observed: Agent Fabric parsed the Layout evidence table as command result statuses and required a fixed `## Visual Diff Hard Gate` section.
Decision: Preserve the same evidence, but express probe evidence as bullets instead of a generic markdown table and add the fixed Visual Diff Hard Gate heading.
Verification Evidence: Re-run `agent-fabric handoff complete --target . --change add-layout-stack-probe-mode --phase add-layout-stack-probe-mode --check` after this edit.
Allowed Claims: The verification artifact is parser-compatible if the handoff check passes.
Forbidden Claims: This formatting fix does not add new visual evidence or prove generator capability selection.

## Layout Probe Evidence

- Manifest: `artifacts/governed-probes/run-first-governed-capability-discovery-probe-batch/layout-stack/experiment-01-cruip-simple-light/layout-stack-probe-20260904/manifest.json`
- Generated project: `artifacts/governed-probes/run-first-governed-capability-discovery-probe-batch/layout-stack/experiment-01-cruip-simple-light/layout-stack-probe-20260904/generated/app`
- Status: `passed`
- Dependency preflight: `passed`
- Intervention mode: `layout-stack-probe`
- Changed file: `artifacts/governed-probes/run-first-governed-capability-discovery-probe-batch/layout-stack/experiment-01-cruip-simple-light/layout-stack-probe-20260904/generated/app/app/globals.css`
- Source diff classification: `expected-capability-drift`
- Probe report: `artifacts/governed-probes/run-first-governed-capability-discovery-probe-batch/layout-stack/experiment-01-cruip-simple-light/layout-stack-probe-20260904/reports/probe-report.json`
- Source diff report: `artifacts/governed-probes/run-first-governed-capability-discovery-probe-batch/layout-stack/experiment-01-cruip-simple-light/layout-stack-probe-20260904/reports/source-diff-classification.json`
- Blockers: none

## Visual Diff Hard Gate

- Required: yes
- Reason: `layout-stack-probe` creates an output-affecting candidate artifact used as candidate-ranking evidence.
- Generation evidence: `artifacts/governed-probes/run-first-governed-capability-discovery-probe-batch/layout-stack/experiment-01-cruip-simple-light/layout-stack-probe-20260904/generated/app`
- Browser render evidence: `artifacts/governed-probes/run-first-governed-capability-discovery-probe-batch/layout-stack/experiment-01-cruip-simple-light/layout-stack-probe-20260904/screenshots/home.png`
- Target screenshot: `examples/experiment-01-cruip-simple-light/evidence/accepted/visual/home.png`
- Generated screenshot: `artifacts/governed-probes/run-first-governed-capability-discovery-probe-batch/layout-stack/experiment-01-cruip-simple-light/layout-stack-probe-20260904/screenshots/home.png`
- Visual diff or mismatch report: `artifacts/governed-probes/run-first-governed-capability-discovery-probe-batch/layout-stack/experiment-01-cruip-simple-light/layout-stack-probe-20260904/reports/visual-diff.json`; diff image `artifacts/governed-probes/run-first-governed-capability-discovery-probe-batch/layout-stack/experiment-01-cruip-simple-light/layout-stack-probe-20260904/diff/home.png`
- Threshold: max mismatch ratio `0.01`; pixelmatch threshold `0.15`
- Viewport: `1440x4083`
- Command: `npm run build && npm run dev -- -H 127.0.0.1 -p 3450`
- Timestamp: `2026-09-04T10:22:07.244Z` probe report; `2026-09-04T10:22:23.028Z` visual report
- Result: passed
- Mismatch ratio: `0`
- Blocking status: pass

## Claim Boundaries

- Allowed claim: `layout-stack-probe` can now be executed through the governed runner and produces candidate-ranking visual/source evidence.
- Forbidden claims: Layout Stack is not selected, promoted, baseline-replacing, stable, or proven to improve default `project-generator` output.
- Responsive Constraints remains unsupported by design for this follow-up.

## Architecture Drift Check

- `packages/project-generator/**` was not changed.
- `openspec/specs/**` was not promoted by this follow-up.
- The active probe batch consumes this result as evidence only and remains separate from capability selection.
- Visual Diff Hard Gate is satisfied for the executed Layout probe artifact.
