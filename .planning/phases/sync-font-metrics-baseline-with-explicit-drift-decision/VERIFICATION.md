# Verification: sync-font-metrics-baseline-with-explicit-drift-decision

## Work Mode

- Mode: `baseline-sync`
- Output-affecting status: no accepted artifacts were updated because the evaluated candidates failed baseline-sync eligibility.
- Visual Diff Hard Gate: required for accepted baseline replacement; existing candidate visual evidence was inspected and passing, but generated-source scope blockers prevented accepted artifact mutation.

## Commands

| Command | Status | Evidence |
| --- | --- | --- |
| `EXPERIMENT_CANDIDATE_RUN_ID=font-metrics-replay-exp01-v3 EXPERIMENT_BASELINE_UPDATE_REASON='Font Metrics baseline-sync with explicit drift decision evaluation; expected to fail closed if gates are not satisfied.' npm run baseline:update:experiment-01` | passed | Expected fail-closed behavior observed: exit `1`, `Baseline update candidate must pass update eligibility checks.` Log: `.planning/phases/sync-font-metrics-baseline-with-explicit-drift-decision/evidence/font-metrics-exp01-baseline-sync.log`. |
| `EXPERIMENT_CANDIDATE_RUN_ID=font-metrics-replay-exp02-v2 EXPERIMENT_BASELINE_UPDATE_REASON='Font Metrics baseline-sync with explicit drift decision evaluation; expected to fail closed if gates are not satisfied.' npm run baseline:update:experiment-02` | passed | Expected fail-closed behavior observed: exit `1`, `Baseline update candidate must pass update eligibility checks.` Log: `.planning/phases/sync-font-metrics-baseline-with-explicit-drift-decision/evidence/font-metrics-exp02-baseline-sync.log`. |
| `git status --short -- examples/experiment-01-cruip-simple-light/evidence/accepted examples/experiment-01-cruip-simple-light/generated examples/experiment-02-generalization-challenge/evidence/accepted examples/experiment-02-generalization-challenge/generated` | passed | No accepted evidence or generated accepted artifact changes were reported. |

## Visual Diff Hard Gate

- Required: yes.
- Reason: accepted visual/source baseline artifacts may be replaced only if the candidate passes visual evidence and all other baseline-sync gates.
- Generation evidence: Experiment 01 `examples/experiment-01-cruip-simple-light/artifacts/candidates/font-metrics-replay-exp01-v3/generated/cruip-simple-light`; Experiment 02 `examples/experiment-02-generalization-challenge/artifacts/candidates/font-metrics-replay-exp02-v2/generated/app`.
- Browser render evidence: Experiment 01 `examples/experiment-01-cruip-simple-light/artifacts/candidates/font-metrics-replay-exp01-v3/artifacts/verification-report.json`, browser render `passed`; Experiment 02 `examples/experiment-02-generalization-challenge/artifacts/candidates/font-metrics-replay-exp02-v2/artifacts/verification-report.json`, browser render `passed`.
- Target screenshot: Experiment 01 `examples/experiment-01-cruip-simple-light/evidence/accepted/source/figma-frame.png`; Experiment 02 `examples/experiment-02-generalization-challenge/evidence/accepted/source/figma-frame.png`.
- Generated screenshot: Experiment 01 `examples/experiment-01-cruip-simple-light/artifacts/candidates/font-metrics-replay-exp01-v3/artifacts/screenshots/home-workflow.png`; Experiment 02 `examples/experiment-02-generalization-challenge/artifacts/candidates/font-metrics-replay-exp02-v2/artifacts/screenshots/home-workflow.png`.
- Visual diff or mismatch report: Experiment 01 `examples/experiment-01-cruip-simple-light/artifacts/candidates/font-metrics-replay-exp01-v3/artifacts/diff/home-workflow.png` and verification report; Experiment 02 `examples/experiment-02-generalization-challenge/artifacts/candidates/font-metrics-replay-exp02-v2/artifacts/diff/home-workflow.png` and verification report.
- Threshold: `0.01` max mismatch ratio for both candidates.
- Viewport: Experiment 01 `1440x4083`; Experiment 02 logical viewport `1440x5344` with render scale `0.5`.
- Command: previously recorded replay commands from `add-font-metrics-only-baseline-candidate-replay-seam`; this baseline-sync execution did not rerun provider/source generation.
- Timestamp: Experiment 01 `2026-09-07T02:57:08.140Z`; Experiment 02 `2026-09-07T02:57:46.294Z`.
- Result: passed
- Result reason: visual evidence passed for both selected candidates, but accepted baseline replacement remains separately blocked by generated-source scope gates.
- Blocking status: passed
- Blocking reason: not-applicable for Visual Diff Hard Gate; the blocking gate is Generated Source Drift Gate because non-Font-Metrics generated-source drift remains open.

- Experiment 01 candidate: `examples/experiment-01-cruip-simple-light/artifacts/candidates/font-metrics-replay-exp01-v3/artifacts/verification-report.json`
  - Browser render: passed at `http://127.0.0.1:3101/`.
  - Screenshot: `examples/experiment-01-cruip-simple-light/artifacts/candidates/font-metrics-replay-exp01-v3/artifacts/screenshots/home-workflow.png`.
  - Visual diff: `examples/experiment-01-cruip-simple-light/artifacts/candidates/font-metrics-replay-exp01-v3/artifacts/diff/home-workflow.png`.
  - Mismatch ratio: `0.008882187661577817`; max: `0.01`; result: passed.
- Experiment 02 candidate: `examples/experiment-02-generalization-challenge/artifacts/candidates/font-metrics-replay-exp02-v2/artifacts/verification-report.json`
  - Browser render: passed at `http://127.0.0.1:3202/`.
  - Screenshot: `examples/experiment-02-generalization-challenge/artifacts/candidates/font-metrics-replay-exp02-v2/artifacts/screenshots/home-workflow.png`.
  - Visual diff: `examples/experiment-02-generalization-challenge/artifacts/candidates/font-metrics-replay-exp02-v2/artifacts/diff/home-workflow.png`.
  - Mismatch ratio: `0.009114063539587491`; max: `0.01`; result: passed.

## Generated-Source Evidence

- Classification report: `.planning/phases/sync-font-metrics-baseline-with-explicit-drift-decision/evidence/generated-source-drift-classification.json`.
- Experiment 01 blockers:
  - `app/globals.css`: semantic output drift outside Font Metrics-only authority.
  - `app/page.tsx`: semantic output drift outside Font Metrics-only authority or insufficiently scoped generated provenance drift.
- Experiment 02 blockers:
  - `app/globals.css`: semantic output drift outside Font Metrics-only authority.
- Dependency drift:
  - `package.json` and `package-lock.json` were classified as dependency-determinism related, but not sufficient to accept baseline replacement while output-affecting non-Font-Metrics drift remains.

## Gate Results

- Baseline Sync Gate: blocked; decision is `split-investigation`.
- Generated Source Drift Gate: blocked for selected candidates due non-Font-Metrics or insufficiently attributable semantic output drift.
- Visual Diff Hard Gate: visual evidence exists and passes, but cannot override generated-source scope blockers.
- Dependency Determinism Gate: package drift is plausibly deterministic, but not enough to accept baseline replacement.
- Promotion Gate: not applicable and explicitly forbidden.

## Protected Scope Checks

- No `packages/**` business code changed.
- No accepted evidence or generated accepted artifact changed.
- No provider source artifacts were refreshed.
