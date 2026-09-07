# Verification: sync-font-metrics-baseline-from-replay-candidates

## Work Mode

- Mode: `baseline-sync`
- Output-affecting accepted artifact changes: no
- `packages/**` business-code changes: no
- Visual Diff Hard Gate: required for accepted visual baseline replacement; satisfied as evidence review only, but no accepted visual artifacts were changed

## Commands Run

| Command | Result | Notes |
| --- | --- | --- |
| `npx agent-fabric handoff ready --target . --change sync-font-metrics-baseline-from-replay-candidates --phase sync-font-metrics-baseline-from-replay-candidates --check` | passed | PLAN and bridge are ready. |
| `node .codex/gsd-core/bin/gsd-tools.cjs query init.execute-phase sync-font-metrics-baseline-from-replay-candidates` | passed | `runnable_count: 1`; execution proceeded locally because installed typed GSD agents are unavailable. |
| `jq` over Experiment 01 replay candidate reports | passed | Candidate profile, visual, dependency, and baseline comparison fields inspected. |
| `jq` over Experiment 02 replay candidate reports | passed | Candidate profile, visual, responsive, dependency, and baseline comparison fields inspected. |
| `diff -qr` / `diff -u` against current generated roots and prior Font Metrics candidates | passed | Source drift reviewed and classified for decision. |
| `EXPERIMENT_CANDIDATE_RUN_ID=font-metrics-replay-exp01-v3 EXPERIMENT_BASELINE_UPDATE_REASON='Font Metrics deterministic replay baseline-sync evaluation' node --experimental-strip-types ./run-experiment-baseline-update.mjs --experiment experiment-01-cruip-simple-light` | passed | Fail-closed behavior observed intentionally: official updater exited `1` before mutation because candidate must pass update eligibility checks. |
| `EXPERIMENT_CANDIDATE_RUN_ID=font-metrics-replay-exp02-v2 EXPERIMENT_BASELINE_UPDATE_REASON='Font Metrics deterministic replay baseline-sync evaluation' node --experimental-strip-types ./run-experiment-baseline-update.mjs --experiment experiment-02-generalization-challenge` | passed | Fail-closed behavior observed intentionally: official updater exited `1` before mutation because candidate must pass update eligibility checks. |
| `git status --short examples` | passed | No tracked accepted evidence changes after blocked update attempts. |

## Visual Diff Hard Gate

- Status: reviewed and passing for candidate evidence.
- Accepted visual artifact mutation: none.
- Generation evidence: Experiment 01 generated project `examples/experiment-01-cruip-simple-light/artifacts/candidates/font-metrics-replay-exp01-v3/generated/cruip-simple-light`; Experiment 02 generated project `examples/experiment-02-generalization-challenge/artifacts/candidates/font-metrics-replay-exp02-v2/generated/app`.
- Browser render evidence: Experiment 01 `checks.browserRender.status: passed`; Experiment 02 `checks.browserRender.status: passed`; Experiment 02 responsive report status `passed`.
- Target screenshot: Experiment 01 `examples/experiment-01-cruip-simple-light/evidence/accepted/source/figma-frame.png`; Experiment 02 `examples/experiment-02-generalization-challenge/evidence/accepted/source/figma-frame.png`.
- Generated screenshot: Experiment 01 `examples/experiment-01-cruip-simple-light/artifacts/candidates/font-metrics-replay-exp01-v3/artifacts/screenshots/home-workflow.png`; Experiment 02 `examples/experiment-02-generalization-challenge/artifacts/candidates/font-metrics-replay-exp02-v2/artifacts/screenshots/home-workflow.png`; Experiment 02 mobile `examples/experiment-02-generalization-challenge/artifacts/candidates/font-metrics-replay-exp02-v2/artifacts/screenshots/mobile-workflow.png`.
- Visual diff or mismatch report: Experiment 01 `examples/experiment-01-cruip-simple-light/artifacts/candidates/font-metrics-replay-exp01-v3/artifacts/diff/home-workflow.png` and `examples/experiment-01-cruip-simple-light/artifacts/candidates/font-metrics-replay-exp01-v3/artifacts/verification-report.json`; Experiment 02 `examples/experiment-02-generalization-challenge/artifacts/candidates/font-metrics-replay-exp02-v2/artifacts/diff/home-workflow.png` and `examples/experiment-02-generalization-challenge/artifacts/candidates/font-metrics-replay-exp02-v2/artifacts/verification-report.json`.
- Threshold: Experiment 01 max mismatch ratio `0.01`, pixelmatch threshold `0.15`; Experiment 02 max mismatch ratio `0.01`, pixelmatch threshold `0.15`.
- Viewport: Experiment 01 logical viewport `1440x4083`; Experiment 02 logical viewport `1440x5344`, compared dimensions `720x2672`; Experiment 02 mobile responsive target `390x844`.
- Command: Experiment 01 `EXPERIMENT_PROJECT_GENERATION_PROFILE=font-metrics-baseline-candidate EXPERIMENT_01_RUN_ID=font-metrics-replay-exp01-v3 npm run workflow:experiment-01:reuse-source`; Experiment 02 `EXPERIMENT_PROJECT_GENERATION_PROFILE=font-metrics-baseline-candidate EXPERIMENT_02_RUN_ID=font-metrics-replay-exp02-v2 npm run workflow:experiment-02:reuse-source`.
- Timestamp: Experiment 01 `2026-09-07T02:57:08.140Z`; Experiment 02 `2026-09-07T02:57:46.294Z`.
- Result: passed
- Result details: Experiment 01 mismatch `0.008882187661577817 <= 0.01`; Experiment 02 mismatch `0.009114063539587491 <= 0.01`.
- Passing result: passed.
- Blocking status: pass
- Blocking status details: visual gate passes for reviewed candidate evidence, but accepted baseline replacement remains blocked by generated-source update eligibility.
- Gate interpretation: visual evidence alone is insufficient for accepted baseline replacement because generated-source update eligibility remains blocked.

## Candidate Evidence

### Experiment 01

- Candidate: `examples/experiment-01-cruip-simple-light/artifacts/candidates/font-metrics-replay-exp01-v3`
- Profile: `font-metrics-baseline-candidate`
- Visual status: passed
- Mismatch: `0.008882187661577817 <= 0.01`
- Build/browser/screenshot: passed/captured
- Baseline comparison status: failed
- Baseline sync status: blocked
- Update eligibility: ineligible

### Experiment 02

- Candidate: `examples/experiment-02-generalization-challenge/artifacts/candidates/font-metrics-replay-exp02-v2`
- Profile: `font-metrics-baseline-candidate`
- Visual status: passed
- Mismatch: `0.009114063539587491 <= 0.01`
- Responsive status: passed
- Mobile screenshot: captured
- Horizontal overflow: false
- Baseline comparison status: failed
- Baseline sync status: blocked
- Update eligibility: ineligible

## Decision

- Baseline-sync decision: `split-investigation`
- Accepted artifact writes: none
- Reason: official baseline update eligibility remains blocked by generated-source drift in candidate comparison reports; accepting would bypass the generated-source gate.

## Claims

Allowed:

- Replay candidates were evaluated.
- Visual evidence passes for the covered reports.
- Dependencies are exact in candidate manifests.
- Accepted baseline replacement remains blocked.

Forbidden:

- Baseline-sync accepted.
- Promotion.
- Stable mismatch reduction.
- Accepted baseline replacement.
- Global generator improvement.
