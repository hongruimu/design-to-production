# Verification

## Commands

| Command | Status | Evidence |
| --- | --- | --- |
| `npx agent-fabric handoff ready --target . --change implement-generated-runtime-dependency-determinism-policy --phase implement-generated-runtime-dependency-determinism-policy --check` | passed | Handoff ready gate passed before implementation continuation. |
| `npm test --prefix packages/project-generator` | passed | 39/39 project-generator tests passed. |
| `EXPERIMENT_01_RUN_ID=dependency-determinism-exp01-fixed2 npm run workflow:experiment-01:reuse-source` | passed | Workflow status passed, generated project built, Chromium rendered, screenshot and visual diff were produced. Process exit was `1` only because generated-source baseline comparison failed, which is classified separately and is not visual failure. |
| `EXPERIMENT_02_RUN_ID=dependency-determinism-exp02-fixed npm run workflow:experiment-02:reuse-source` | passed | Workflow status passed, generated project built, Chromium rendered, screenshot and visual diff were produced. Process exit was `1` only because generated-source baseline comparison failed, which is classified separately and is not visual failure. |
| `npx openspec validate implement-generated-runtime-dependency-determinism-policy --strict` | passed | Change is valid. |
| `npx openspec validate --all --strict` | passed | 21/21 OpenSpec items passed. |
| `npx agent-fabric doctor --target .` | passed | Agent Fabric registry, policies, templates, OpenSpec schema, and runtime files checked successfully. |
| `npx agent-fabric generate --target . --runtime all --check` | passed | Generated runtime files are current. |
| `git diff --check` | passed | No whitespace errors. |
| `npx agent-fabric handoff complete --target . --change implement-generated-runtime-dependency-determinism-policy --phase implement-generated-runtime-dependency-determinism-policy --check` | passed | OpenSpec tasks complete, verification evidence recorded, Visual Diff Hard Gate satisfied, and summary evidence recorded. |
| `npx agent-fabric handoff complete --target . --change implement-generated-runtime-dependency-determinism-policy --phase implement-generated-runtime-dependency-determinism-policy --write` | passed | `.planning/STATE.md` updated after handoff completion. |

## Scope

- Work mode: `implementation-iteration`.
- Output-affecting change: yes.
- Business code changed: yes, scoped to `packages/project-generator/**`.
- Workflow scripts changed: yes, root experiment workflows no longer mutate generated manifests with an ad hoc Playwright install.
- Generated output changed: generated `package.json` dependency declarations changed.
- Accepted baselines changed: no.
- Provider artifacts, accepted screenshots, and accepted experiment evidence changed: no.

## Visual Diff Hard Gate

- Required: yes
- Reason: this change affects generated `package.json` dependency declarations and runtime install behavior for generated projects.
- Generation evidence: `examples/experiment-01-cruip-simple-light/artifacts/candidates/dependency-determinism-exp01-fixed2/generated/cruip-simple-light` and `examples/experiment-02-generalization-challenge/artifacts/candidates/dependency-determinism-exp02-fixed/generated/app`.
- Browser render evidence: Experiment 01 `examples/experiment-01-cruip-simple-light/artifacts/candidates/dependency-determinism-exp01-fixed2/artifacts/verification-report.json`, `checks.browserRender.status: passed`, URL `http://127.0.0.1:3101/`; Experiment 02 `examples/experiment-02-generalization-challenge/artifacts/candidates/dependency-determinism-exp02-fixed/artifacts/verification-report.json`, `checks.browserRender.status: passed`, URL `http://127.0.0.1:3202/`.
- Target screenshot: Experiment 01 `examples/experiment-01-cruip-simple-light/evidence/accepted/source/figma-frame.png`; Experiment 02 `examples/experiment-02-generalization-challenge/evidence/accepted/source/figma-frame.png`.
- Generated screenshot: Experiment 01 `examples/experiment-01-cruip-simple-light/artifacts/candidates/dependency-determinism-exp01-fixed2/artifacts/screenshots/home-workflow.png`; Experiment 02 `examples/experiment-02-generalization-challenge/artifacts/candidates/dependency-determinism-exp02-fixed/artifacts/screenshots/home-workflow.png`.
- Visual diff or mismatch report: Experiment 01 `examples/experiment-01-cruip-simple-light/artifacts/candidates/dependency-determinism-exp01-fixed2/artifacts/verification-report.json` and `examples/experiment-01-cruip-simple-light/artifacts/candidates/dependency-determinism-exp01-fixed2/artifacts/diff/home-workflow.png`; Experiment 02 `examples/experiment-02-generalization-challenge/artifacts/candidates/dependency-determinism-exp02-fixed/artifacts/verification-report.json` and `examples/experiment-02-generalization-challenge/artifacts/candidates/dependency-determinism-exp02-fixed/artifacts/diff/home-workflow.png`.
- Threshold: Experiment 01 mismatch `0.008882187661577817` <= max `0.01`, pixelmatch threshold `0.15`; Experiment 02 mismatch `0.009114063539587491` <= max `0.01`, pixelmatch threshold `0.15`.
- Viewport: Experiment 01 logical viewport and compared dimensions `1440x4083`, device scale factor `1`; Experiment 02 logical viewport `1440x5344`, compared dimensions `720x2672`, render scale/device scale factor `0.5`.
- Command: Experiment 01 `EXPERIMENT_01_RUN_ID=dependency-determinism-exp01-fixed2 npm run workflow:experiment-01:reuse-source`; Experiment 02 `EXPERIMENT_02_RUN_ID=dependency-determinism-exp02-fixed npm run workflow:experiment-02:reuse-source`.
- Timestamp: Experiment 01 `2026-09-06T11:04:06.893Z`; Experiment 02 `2026-09-06T11:03:03.726Z`.
- Result: passed
- Blocking status: passed

## Dependency Determinism Evidence

- Generated direct dependency versions: exact for `@fontsource/inter`, `next`, `react`, `react-dom`, `@types/node`, `@types/react`, `@types/react-dom`, `playwright`, and `typescript`.
- Broad semver ranges in generated manifests: none observed in fresh Experiment 01 and Experiment 02 candidates.
- Redundant workflow manifest mutation: removed from both experiment workflows.
- Generated-source comparison: still fails at `generated-source` because accepted generated-source baselines are stale relative to current generator output; not resolved by this implementation-iteration change.

## Issue Analysis Record

Problem: Fresh workflows visually pass but wrapper exits remain `1` due to `generated-source` gate failure.
Problem Type: `Baseline Drift`, `Evidence Gap`.
Affected Gate: Generated Source Drift Gate, Baseline Sync Gate, Archive Gate.
Evidence Observed: `baseline-comparison.json` reports `failedPhase: generated-source`; `verification-report.json` reports visual diff passed for both experiments.
Root Cause: Accepted generated-source baselines are not synchronized with current generator output and this implementation change intentionally does not update accepted baselines.
Decision: Treat visual hard gate as satisfied for this implementation change, but keep baseline replacement and promotion claims forbidden.
Verification Evidence: Fresh browser render screenshots and visual diff reports exist for both experiments; generated manifests contain no broad dependency ranges.
Allowed Claims: implementation seam works, workflow manifest mutation is removed, visual safety is proven for fresh candidates.
Forbidden Claims: stable mismatch reduction, accepted baseline replacement, baseline-sync readiness, promotion, global generator improvement.

## Blocked/Corrected Attempts

- RED test run: `npm test --prefix packages/project-generator` failed as expected before implementation because generated Playwright was missing from deterministic dependency policy.
- First local workflow attempt with `dependency-determinism-exp01-fixed` was interrupted after local npm install stalled in the sandbox.
- Escalated retry with the same `dependency-determinism-exp01-fixed` failed due to existing partial source artifact file from the interrupted run.
- Experiment 01 was rerun with `dependency-determinism-exp01-fixed2` and produced fresh visual evidence.
