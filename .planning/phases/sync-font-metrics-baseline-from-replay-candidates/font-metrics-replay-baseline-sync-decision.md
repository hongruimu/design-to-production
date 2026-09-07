# Font Metrics Replay Baseline-Sync Decision

## Decision Summary

- Change: `sync-font-metrics-baseline-from-replay-candidates`
- Work mode: `baseline-sync`
- Capability: `Font Metrics and Fallback`
- Problem-space category: Typography / Font Metrics and Fallback
- Decision: `split-investigation`
- Accepted artifact writes: none
- Packages business-code changes: none
- Candidate runs reviewed:
  - Experiment 01: `font-metrics-replay-exp01-v3`
  - Experiment 02: `font-metrics-replay-exp02-v2`

The deterministic replay candidates are useful and visually passing, but they cannot be accepted as baseline replacements in this change. The project-local baseline update command rejects both candidates because their `baseline-comparison.json` reports `updateEligibility.status: ineligible` and `baselineSyncStatus: blocked`. The blocking condition is generated-source drift against the current accepted generated-source roots.

This change therefore records `split-investigation` rather than mutating accepted artifacts. No accepted generated source, screenshots, visual baselines, provider artifacts, or baseline manifests were updated.

## Evidence Reviewed

### Experiment 01

- Candidate root: `examples/experiment-01-cruip-simple-light/artifacts/candidates/font-metrics-replay-exp01-v3`
- Generated project: `examples/experiment-01-cruip-simple-light/artifacts/candidates/font-metrics-replay-exp01-v3/generated/cruip-simple-light`
- Candidate profile: `font-metrics-baseline-candidate`
- Visual report: `examples/experiment-01-cruip-simple-light/artifacts/candidates/font-metrics-replay-exp01-v3/artifacts/verification-report.json`
- Visual result: passed, mismatch `0.008882187661577817 <= 0.01`
- Build/browser/screenshot: passed/captured
- Dependency manifest: exact direct dependencies, including `@fontsource/inter: 5.3.0`, `next: 15.5.25`, `react: 19.2.8`, `react-dom: 19.2.8`, `playwright: 1.63.0`, `typescript: 5.9.3`
- Baseline comparison report: `examples/experiment-01-cruip-simple-light/artifacts/candidates/font-metrics-replay-exp01-v3/reports/baseline-comparison.json`
- Baseline comparison result: `status: failed`, `baselineSyncStatus: blocked`, `updateEligibility.status: ineligible`
- Generated-source blocking paths reported by comparator: `app/globals.css`, `app/layout.tsx`, `app/page.tsx`, `package-lock.json`, `package.json`

### Experiment 02

- Candidate root: `examples/experiment-02-generalization-challenge/artifacts/candidates/font-metrics-replay-exp02-v2`
- Generated project: `examples/experiment-02-generalization-challenge/artifacts/candidates/font-metrics-replay-exp02-v2/generated/app`
- Candidate profile: `font-metrics-baseline-candidate`
- Visual report: `examples/experiment-02-generalization-challenge/artifacts/candidates/font-metrics-replay-exp02-v2/artifacts/verification-report.json`
- Visual result: passed, mismatch `0.009114063539587491 <= 0.01`
- Responsive report: `examples/experiment-02-generalization-challenge/artifacts/candidates/font-metrics-replay-exp02-v2/artifacts/responsive/report.json`, status `passed`, desktop and mobile screenshots captured with no horizontal overflow
- Dependency manifest: exact direct dependencies, including `@fontsource/inter: 5.3.0`, `next: 15.5.25`, `react: 19.2.8`, `react-dom: 19.2.8`, `playwright: 1.63.0`, `typescript: 5.9.3`
- Baseline comparison report: `examples/experiment-02-generalization-challenge/artifacts/candidates/font-metrics-replay-exp02-v2/reports/baseline-comparison.json`
- Baseline comparison result: `status: failed`, `baselineSyncStatus: blocked`, `updateEligibility.status: ineligible`
- Generated-source blocking paths reported by comparator: `app/globals.css`, `app/page.tsx`, `package-lock.json`, `package.json`

## Baseline Update Command Evidence

Both official baseline update attempts failed before any accepted artifact mutation:

- Experiment 01 command: `EXPERIMENT_CANDIDATE_RUN_ID=font-metrics-replay-exp01-v3 EXPERIMENT_BASELINE_UPDATE_REASON='Font Metrics deterministic replay baseline-sync evaluation' node --experimental-strip-types ./run-experiment-baseline-update.mjs --experiment experiment-01-cruip-simple-light`
- Experiment 01 exit: `1`
- Experiment 01 blocker: `Baseline update candidate must pass update eligibility checks.`
- Experiment 02 command: `EXPERIMENT_CANDIDATE_RUN_ID=font-metrics-replay-exp02-v2 EXPERIMENT_BASELINE_UPDATE_REASON='Font Metrics deterministic replay baseline-sync evaluation' node --experimental-strip-types ./run-experiment-baseline-update.mjs --experiment experiment-02-generalization-challenge`
- Experiment 02 exit: `1`
- Experiment 02 blocker: `Baseline update candidate must pass update eligibility checks.`
- Post-attempt accepted artifact status: `git status --short examples` produced no tracked changes.

## Drift Classification

- Visual drift: non-blocking for covered desktop visual checks because both candidates pass configured mismatch thresholds.
- Responsive evidence: Experiment 02 responsive report passes for desktop and mobile capture/overflow checks.
- Dependency drift: candidate root manifests are deterministic and exact, but the comparator still treats package manifest drift against the current accepted generated-source root as blocking because runtime dependency fields differ.
- Generated-source drift: blocking for accepted baseline replacement in this change because the current candidate comparison reports semantic-output drift. Manual inspection shows the replay profile also removes Responsive Constraints CSS from candidate output relative to current generated roots, which is outside a pure Font Metrics accepted baseline replacement decision.
- `unclassified`: no additional high-impact unknown artifact class was found, but source drift remains blocking because the existing reports do not provide a non-blocking Font Metrics-only drift decision acceptable to the baseline update command.

## Rejected Outcomes

- `accept`: rejected because official baseline update eligibility is ineligible and generated-source drift remains blocking in the candidate reports.
- `reject`: rejected because the replay seam itself worked and produced useful visual-passing, dependency-deterministic evidence; the blocker is the baseline-sync acceptance path, not candidate generation failure.
- `split-investigation`: selected because a follow-up must decide or implement the narrow baseline-sync authority for classified Font Metrics replay drift without weakening the general generated-source gate.

## Next Safe Action

Create a small implementation or governance change that lets baseline-sync execution consume an explicit generated-source drift decision for Font Metrics replay candidates, so the official baseline update path can distinguish accepted Font Metrics expected drift from unrelated default-generator drift. That follow-up must not bypass Visual Diff Hard Gate and must not make `semantic-output-drift` globally non-blocking.

## Allowed Claims

- Deterministic Font Metrics replay candidates were evaluated under baseline-sync mode.
- Both replay candidates have passing covered visual evidence and exact generated dependency declarations.
- Accepted baseline replacement remains blocked by generated-source update eligibility.
- No accepted artifacts were updated.

## Forbidden Claims

- Font Metrics baseline-sync is accepted.
- Font Metrics is promoted.
- Stable mismatch reduction is proven.
- Accepted baseline replacement occurred.
- The generated-source gate can be bypassed.
- The global generator improved for all designs.
