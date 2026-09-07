# Verification

## Commands

| Command | Status | Evidence |
| --- | --- | --- |
| `npx agent-fabric handoff ready --target . --change create-font-metrics-deterministic-baseline-sync-candidate --phase create-font-metrics-deterministic-baseline-sync-candidate --check` | passed | PLAN exists and handoff bridge references the active OpenSpec change. |
| `npx openspec validate create-font-metrics-deterministic-baseline-sync-candidate --strict` | passed | Change is valid. |
| `npx openspec validate --all --strict` | passed | 22/22 OpenSpec items passed. |
| `npx agent-fabric doctor --target .` | passed | Agent Fabric registry, policies, templates, OpenSpec schema, and runtime files checked successfully. |
| `npx agent-fabric generate --target . --runtime all --check` | passed | Runtime generated files are current. |
| `git diff --check` | passed | No whitespace errors. |
| `git diff --name-only -- packages` | passed | No `packages/**` files changed. |
| `git diff --name-only -- examples/experiment-01-cruip-simple-light/evidence/accepted examples/experiment-02-generalization-challenge/evidence/accepted` | passed | No accepted evidence files changed. |
| `npx agent-fabric handoff complete --target . --change create-font-metrics-deterministic-baseline-sync-candidate --phase create-font-metrics-deterministic-baseline-sync-candidate --check` | passed | OpenSpec tasks complete, verification evidence recorded, Visual Diff Hard Gate evidence reviewed, and summary evidence recorded. |
| `npx agent-fabric handoff complete --target . --change create-font-metrics-deterministic-baseline-sync-candidate --phase create-font-metrics-deterministic-baseline-sync-candidate --write` | passed | `.planning/STATE.md` updated after handoff completion. |

## Work Mode Verification

- Mode: `baseline-sync`.
- Other modes excluded: no new default generator behavior was implemented, no promotion readiness decision was made, and no discovery probe ranking was run.
- Packages business-code changes: none.
- Accepted artifact writes: none.
- Output-affecting status: no new candidate output was generated in this phase because the combined candidate path is not scope-clean; existing candidate evidence was inspected to classify the blocker.

## Visual Diff Hard Gate

- Gate status: reviewed and passed for the existing candidates used as evidence; `candidate-ready` is withheld by the generated-source drift gate, not by visual diff failure.
- Required: yes as reviewed evidence for baseline-sync candidate decision; no new candidate output or accepted visual baseline write is performed.
- Reason: current evidence includes visual passes, but Experiment 02 source contamination prevents `candidate-ready`.
- Generation evidence: Experiment 01 `examples/experiment-01-cruip-simple-light/artifacts/candidates/dependency-determinism-exp01-fixed2/generated/cruip-simple-light`; Experiment 02 `examples/experiment-02-generalization-challenge/artifacts/candidates/dependency-determinism-exp02-fixed/generated/app`.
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
- Candidate readiness note: Experiment 02 has passing visual evidence, but generated-source semantic contamination from Layout Stack means visual pass alone cannot authorize Font Metrics-only candidate readiness.
- Existing Experiment 01 visual evidence reviewed:
  - Generated project artifacts: `examples/experiment-01-cruip-simple-light/artifacts/candidates/dependency-determinism-exp01-fixed2/generated/cruip-simple-light`.
  - Browser render evidence: `examples/experiment-01-cruip-simple-light/artifacts/candidates/dependency-determinism-exp01-fixed2/artifacts/verification-report.json`, `checks.browserRender.status: passed`, URL `http://127.0.0.1:3101/`.
  - Target screenshot: `examples/experiment-01-cruip-simple-light/evidence/accepted/source/figma-frame.png`.
  - Generated screenshot: `examples/experiment-01-cruip-simple-light/artifacts/candidates/dependency-determinism-exp01-fixed2/artifacts/screenshots/home-workflow.png`.
  - Visual diff or mismatch report: `examples/experiment-01-cruip-simple-light/artifacts/candidates/dependency-determinism-exp01-fixed2/artifacts/verification-report.json` and `examples/experiment-01-cruip-simple-light/artifacts/candidates/dependency-determinism-exp01-fixed2/artifacts/diff/home-workflow.png`.
  - Threshold: mismatch `0.008882187661577817` <= max `0.01`, pixelmatch threshold `0.15`.
  - Viewport: logical viewport and compared dimensions `1440x4083`, device scale factor `1`.
  - Command: `EXPERIMENT_01_RUN_ID=dependency-determinism-exp01-fixed2 npm run workflow:experiment-01:reuse-source`.
  - Timestamp: `2026-09-06T11:04:06.893Z`.
  - Result: passed.
- Existing Experiment 02 visual evidence reviewed:
  - Generated project artifacts: `examples/experiment-02-generalization-challenge/artifacts/candidates/dependency-determinism-exp02-fixed/generated/app`.
  - Browser render evidence: `examples/experiment-02-generalization-challenge/artifacts/candidates/dependency-determinism-exp02-fixed/artifacts/verification-report.json`, `checks.browserRender.status: passed`, URL `http://127.0.0.1:3202/`.
  - Target screenshot: `examples/experiment-02-generalization-challenge/evidence/accepted/source/figma-frame.png`.
  - Generated screenshot: `examples/experiment-02-generalization-challenge/artifacts/candidates/dependency-determinism-exp02-fixed/artifacts/screenshots/home-workflow.png`.
  - Visual diff or mismatch report: `examples/experiment-02-generalization-challenge/artifacts/candidates/dependency-determinism-exp02-fixed/artifacts/verification-report.json` and `examples/experiment-02-generalization-challenge/artifacts/candidates/dependency-determinism-exp02-fixed/artifacts/diff/home-workflow.png`.
  - Threshold: mismatch `0.009114063539587491` <= max `0.01`, pixelmatch threshold `0.15`.
  - Viewport: logical viewport `1440x5344`, compared dimensions `720x2672`, render scale/device scale factor `0.5`.
  - Command: `EXPERIMENT_02_RUN_ID=dependency-determinism-exp02-fixed npm run workflow:experiment-02:reuse-source`.
  - Timestamp: `2026-09-06T11:03:03.726Z`.
  - Result: passed visually, but blocked for Font Metrics-only candidate readiness by source drift.

## Dependency Determinism Evidence

- Old Experiment 01 Font Metrics candidate package path: `examples/experiment-01-cruip-simple-light/artifacts/candidates/font-metrics-gate-exp01/generated/cruip-simple-light/package.json`.
- Old Experiment 01 finding: broad root dependency declarations remain, including `@fontsource/inter: ^5.3.0`, `next: ^15.0.0`, `react: ^19.0.0`, and `playwright: ^1.62.1`.
- Current Experiment 01 deterministic candidate package path: `examples/experiment-01-cruip-simple-light/artifacts/candidates/dependency-determinism-exp01-fixed2/generated/cruip-simple-light/package.json`.
- Current Experiment 01 finding: exact root dependency declarations exist, including `@fontsource/inter: 5.3.0`, `next: 15.5.25`, `react: 19.2.8`, and `playwright: 1.63.0`.
- Old Experiment 02 Font Metrics candidate package path: `examples/experiment-02-generalization-challenge/artifacts/candidates/font-metrics-gate-exp02/generated/app/package.json`.
- Old Experiment 02 finding: broad root dependency declarations remain, including `@fontsource/inter: ^5.3.0`, `next: ^15.0.0`, `react: ^19.0.0`, and `playwright: ^1.62.1`.
- Current Experiment 02 deterministic candidate package path: `examples/experiment-02-generalization-challenge/artifacts/candidates/dependency-determinism-exp02-fixed/generated/app/package.json`.
- Current Experiment 02 finding: exact root dependency declarations exist, including `@fontsource/inter: 5.3.0`, `next: 15.5.25`, `react: 19.2.8`, and `playwright: 1.63.0`.

## Generated-Source Drift Evidence

- Experiment 01 old Font Metrics vs current deterministic generated app comparison:
  - `app/page.tsx`: metadata path drift only, from `font-metrics-gate-exp01` to `dependency-determinism-exp01-fixed2` source metadata path.
  - `app/globals.css`: whitespace-only formatting drift.
  - Classification: metadata/path drift plus format-only drift; locally clean for Experiment 01.
- Experiment 02 old Font Metrics vs current deterministic generated app comparison:
  - `app/page.tsx`: semantic unrelated Layout Stack drift, including `section-layout-stack` and `section-layout-stack-content` classes.
  - `app/globals.css`: semantic unrelated Layout Stack drift, including `.section-layout-stack-content` and responsive layout-stack CSS.
  - Classification: semantic unrelated drift; blocks Font Metrics-only candidate readiness.

## Candidate Decision Boundary

- Decision result: `split-required`.
- Candidate-ready status: no combined Experiment 01/02 Font Metrics-only deterministic candidate is ready.
- Accepted baseline write status: none; accepted artifact write is not authorized.
- Reason accepted write is not authorized: Experiment 02 candidate evidence is either dependency-nondeterministic or semantically contaminated by Layout Stack.
- Next concrete action: create `add-font-metrics-only-baseline-candidate-replay-seam` as an implementation-iteration change.

## Protected Scope Review

- `packages/**` files changed: none.
- `examples/**/evidence/accepted/**` files changed: none.
- `examples/**/generated/**` accepted baseline files changed: none.
- Provider source artifacts changed: none.
- Candidate artifact writes: none in this phase; existing candidate artifacts were inspected only.

## Issue Analysis Record

Problem: no available combined Font Metrics baseline-sync candidate is both Font Metrics-only and dependency-deterministic.
Problem Type: Baseline Drift, Evidence Gap, Generated-Source Drift, Workflow Routing Gate.
Affected Gate: Baseline Sync Gate, Generated Source Drift Gate, Dependency Determinism Gate, Visual Diff Hard Gate, Promotion Gate, Archive Gate.
Evidence Observed: Experiment 01 current deterministic candidate is locally clean; Experiment 02 current deterministic candidate includes Layout Stack semantic drift; old Font Metrics candidates use broad dependency declarations.
Root Cause: current deterministic replay includes later generator capabilities, while old Font Metrics output predates the exact dependency policy.
Decision: `split-required`.
Verification Evidence: package manifests, source diffs, baseline comparison reports, and visual verification reports listed above.
Allowed Claims: candidate readiness was assessed; Experiment 01 is locally clean; Experiment 02 blocks combined readiness; no accepted artifacts changed.
Forbidden Claims: Font Metrics baseline accepted, Font Metrics promoted, stable mismatch reduction proven, accepted baseline replaced, or global generator improvement proven.

## Verification Commands

- `npx openspec validate create-font-metrics-deterministic-baseline-sync-candidate --strict`: passed.
- `npx openspec validate --all --strict`: passed, 22 items passed and 0 failed.
- `npx agent-fabric doctor --target .`: passed.
- `npx agent-fabric generate --target . --runtime all --check`: passed.
- `git diff --check`: passed.
- `git diff --name-only -- packages`: passed with no changed files.
- `git diff --name-only -- examples/experiment-01-cruip-simple-light/evidence/accepted examples/experiment-02-generalization-challenge/evidence/accepted`: passed with no changed files.
