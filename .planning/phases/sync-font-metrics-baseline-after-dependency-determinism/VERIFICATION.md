# Verification

## Commands

| Command | Status | Evidence |
| --- | --- | --- |
| `npx agent-fabric handoff ready --target . --change sync-font-metrics-baseline-after-dependency-determinism --phase sync-font-metrics-baseline-after-dependency-determinism --check` | passed | PLAN exists and handoff bridge references the active OpenSpec change. |
| `npx openspec validate sync-font-metrics-baseline-after-dependency-determinism --strict` | passed | Change is valid. |
| `npx openspec validate --all --strict` | passed | 22/22 OpenSpec items passed. |
| `npx agent-fabric doctor --target .` | passed | Agent Fabric registry, policies, templates, OpenSpec schema, and runtime files checked successfully. |
| `npx agent-fabric generate --target . --runtime all --check` | passed | Runtime generated files are current. |
| `git diff --check` | passed | No whitespace errors. |
| protected-scope diff check | passed | No `packages/**`, accepted baseline, accepted screenshot, provider artifact, generated output, or experiment evidence files changed. |
| `npx agent-fabric handoff complete --target . --change sync-font-metrics-baseline-after-dependency-determinism --phase sync-font-metrics-baseline-after-dependency-determinism --check` | passed | OpenSpec tasks complete, verification evidence recorded, Visual Diff Hard Gate evidence reviewed, and summary evidence recorded. |
| `npx agent-fabric handoff complete --target . --change sync-font-metrics-baseline-after-dependency-determinism --phase sync-font-metrics-baseline-after-dependency-determinism --write` | passed | `.planning/STATE.md` updated after handoff completion. |

## Scope Check

- Work mode: `baseline-sync`.
- Baseline-sync decision: `split-investigation`.
- Accepted artifact writes: none.
- `packages/**` changed: no.
- Accepted baselines changed: no.
- Accepted screenshots changed: no.
- Provider artifacts changed: no.
- Experiment evidence changed: no.

## Visual Diff Hard Gate

- Required: yes as reviewed evidence for baseline-sync decision; no accepted visual baseline write is performed.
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

## Baseline-Sync Decision Boundary

- Decision result: `split-investigation`.
- Accepted baseline write status: none; accepted artifact write is not authorized.
- Reason accepted write is not authorized: reviewed candidates are not both Font Metrics-scoped and dependency-deterministic.

## Generated-Source And Dependency Evidence

- Old Font Metrics candidates: `font-metrics-gate-exp01` and `font-metrics-gate-exp02` visually passed but generated `package.json` uses broad dependency ranges, so they are not acceptable after dependency determinism.
- Post-dependency candidates: `dependency-determinism-exp01-fixed2` and `dependency-determinism-exp02-fixed` use exact dependency declarations and visually pass, but generated-source drift includes broader current-generator semantic output beyond Font Metrics scope.
- Baseline comparison status: post-dependency candidates report `failedPhase: generated-source` and `updateEligibility.status: ineligible`.
- Decision: no accepted artifact write is allowed in this change.

## Issue Analysis Record

Problem: Font Metrics baseline-sync is requested after dependency determinism, but available candidates are either old and dependency-nondeterministic or current and not Font Metrics-scoped.
Problem Type: Baseline Drift, Evidence Gap, Workflow Routing Gate, Generated-Source Drift.
Affected Gate: Baseline Sync Gate, Generated Source Drift Gate, Visual Diff Hard Gate, Promotion Gate, Archive Gate.
Evidence Observed: old Font Metrics candidate manifests use broad dependency ranges; post-dependency candidates have exact dependencies but generated-source drift includes broader current-generator semantic output.
Root Cause: The generator evolved after Font Metrics implementation, so the current deterministic replay contains multiple capability changes while older Font Metrics evidence predates dependency determinism.
Decision: choose `split-investigation`; do not update accepted artifacts; create a deterministic Font Metrics-only baseline-sync candidate next.
Verification Evidence: decision artifact plus candidate package manifests, baseline-comparison reports, visual reports, and source diffs.
Allowed Claims: Font Metrics baseline-sync was evaluated and split; no accepted writes were made; next concrete change is selected.
Forbidden Claims: Font Metrics baseline accepted, Font Metrics promoted, stable mismatch reduction proven, accepted baseline replaced, or global generator improvement proven.
