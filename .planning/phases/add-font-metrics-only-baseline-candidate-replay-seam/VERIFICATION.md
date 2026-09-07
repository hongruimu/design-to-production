# Verification

## Commands

| Command | Status | Evidence |
| --- | --- | --- |
| `npx agent-fabric handoff ready --target . --change add-font-metrics-only-baseline-candidate-replay-seam --phase add-font-metrics-only-baseline-candidate-replay-seam --check` | passed | PLAN exists and handoff bridge references the active OpenSpec change. |
| `npm --prefix packages/project-generator test` | passed | 40/40 project-generator tests passed, including default capability behavior and Font Metrics-only replay isolation. |
| `npm run test:delivery-runner` | passed | 240/240 delivery-runner tests passed. |
| `EXPERIMENT_PROJECT_GENERATION_PROFILE=font-metrics-baseline-candidate EXPERIMENT_01_RUN_ID=font-metrics-replay-exp01-v3 npm run workflow:experiment-01:reuse-source` | passed | Delivery output status was `passed`; browser render and visual diff passed; process exit was non-zero because strict baseline candidate gate still fails at generated-source until a later baseline-sync change. |
| `EXPERIMENT_PROJECT_GENERATION_PROFILE=font-metrics-baseline-candidate EXPERIMENT_02_RUN_ID=font-metrics-replay-exp02-v2 npm run workflow:experiment-02:reuse-source` | passed | Delivery output status was `passed`; browser render and visual diff passed; process exit was non-zero because strict baseline candidate gate still fails at generated-source until a later baseline-sync change. |
| `npx openspec validate add-font-metrics-only-baseline-candidate-replay-seam --strict` | passed | Change is valid. |
| `npx openspec validate --all --strict` | passed | 22/22 OpenSpec items passed. |
| `npx agent-fabric doctor --target .` | passed | Agent Fabric registry, policies, templates, OpenSpec schema, and runtime files checked successfully. |
| `npx agent-fabric generate --target . --runtime all --check` | passed | Runtime generated files are current. |
| `git diff --check` | passed | No whitespace errors. |
| `git diff --name-only -- packages` | passed | Package changes are limited to `delivery-runner` and `project-generator` implementation/test files in the declared scope. |
| `git diff --name-only -- examples/experiment-01-cruip-simple-light/evidence/accepted examples/experiment-02-generalization-challenge/evidence/accepted` | passed | No accepted evidence files changed. |
| `npx agent-fabric handoff complete --target . --change add-font-metrics-only-baseline-candidate-replay-seam --phase add-font-metrics-only-baseline-candidate-replay-seam --check` | passed | OpenSpec tasks complete, verification evidence recorded, Visual Diff Hard Gate evidence reviewed, and summary evidence recorded. |
| `npx agent-fabric handoff complete --target . --change add-font-metrics-only-baseline-candidate-replay-seam --phase add-font-metrics-only-baseline-candidate-replay-seam --write` | passed | `.planning/STATE.md` updated after handoff completion. |

## Scope Check

- Work mode: `implementation-iteration`.
- Baseline-sync decision: not performed.
- Accepted artifact writes: none.
- Promotion decision: not performed.
- Stable mismatch-reduction claim: not made.
- Default generator behavior: covered by focused tests; default `generateNextJsProject` still applies Responsive Constraints and Layout Stack when eligible.
- Candidate replay profile: `font-metrics-baseline-candidate` disables Responsive Constraints and Layout Stack only when explicitly requested.

## Generated Artifact Drift

- Runtime: generated candidates use exact root dependency declarations.
- Result: source drift remains expected against accepted generated-source baselines because this is not a baseline-sync change; candidate evidence is ready for later baseline-sync evaluation.

## Visual Diff Hard Gate

- Required: yes
- Reason: this is output-affecting `project-generator` implementation work and produces candidate replay output.
- Generation evidence: Experiment 01 `examples/experiment-01-cruip-simple-light/artifacts/candidates/font-metrics-replay-exp01-v3/generated/cruip-simple-light`; Experiment 02 `examples/experiment-02-generalization-challenge/artifacts/candidates/font-metrics-replay-exp02-v2/generated/app`.
- Browser render evidence: Experiment 01 `examples/experiment-01-cruip-simple-light/artifacts/candidates/font-metrics-replay-exp01-v3/artifacts/verification-report.json`, `checks.browserRender.status: passed`, URL `http://127.0.0.1:3101/`; Experiment 02 `examples/experiment-02-generalization-challenge/artifacts/candidates/font-metrics-replay-exp02-v2/artifacts/verification-report.json`, `checks.browserRender.status: passed`, URL `http://127.0.0.1:3202/`.
- Target screenshot: Experiment 01 `examples/experiment-01-cruip-simple-light/evidence/accepted/source/figma-frame.png`; Experiment 02 `examples/experiment-02-generalization-challenge/evidence/accepted/source/figma-frame.png`.
- Generated screenshot: Experiment 01 `examples/experiment-01-cruip-simple-light/artifacts/candidates/font-metrics-replay-exp01-v3/artifacts/screenshots/home-workflow.png`; Experiment 02 `examples/experiment-02-generalization-challenge/artifacts/candidates/font-metrics-replay-exp02-v2/artifacts/screenshots/home-workflow.png`.
- Visual diff or mismatch report: Experiment 01 `examples/experiment-01-cruip-simple-light/artifacts/candidates/font-metrics-replay-exp01-v3/artifacts/verification-report.json` and `examples/experiment-01-cruip-simple-light/artifacts/candidates/font-metrics-replay-exp01-v3/artifacts/diff/home-workflow.png`; Experiment 02 `examples/experiment-02-generalization-challenge/artifacts/candidates/font-metrics-replay-exp02-v2/artifacts/verification-report.json` and `examples/experiment-02-generalization-challenge/artifacts/candidates/font-metrics-replay-exp02-v2/artifacts/diff/home-workflow.png`.
- Threshold: Experiment 01 mismatch `0.008882187661577817` <= max `0.01`, pixelmatch threshold `0.15`; Experiment 02 mismatch `0.009114063539587491` <= max `0.01`, pixelmatch threshold `0.15`.
- Viewport: Experiment 01 logical viewport and compared dimensions `1440x4083`, device scale factor `1`; Experiment 02 logical viewport `1440x5344`, compared dimensions `720x2672`, render scale/device scale factor `0.5`.
- Command: Experiment 01 `EXPERIMENT_PROJECT_GENERATION_PROFILE=font-metrics-baseline-candidate EXPERIMENT_01_RUN_ID=font-metrics-replay-exp01-v3 npm run workflow:experiment-01:reuse-source`; Experiment 02 `EXPERIMENT_PROJECT_GENERATION_PROFILE=font-metrics-baseline-candidate EXPERIMENT_02_RUN_ID=font-metrics-replay-exp02-v2 npm run workflow:experiment-02:reuse-source`.
- Timestamp: Experiment 01 `2026-09-07T02:57:13.300Z`; Experiment 02 `2026-09-07T02:57:39.500Z`.
- Result: passed
- Blocking status: passed

## Candidate Replay Evidence

- Experiment 01 delivery report records `generatedProject.generationProfile: font-metrics-baseline-candidate` at `examples/experiment-01-cruip-simple-light/artifacts/candidates/font-metrics-replay-exp01-v3/artifacts/delivery-report.json`.
- Experiment 02 delivery report records `generatedProject.generationProfile: font-metrics-baseline-candidate` at `examples/experiment-02-generalization-challenge/artifacts/candidates/font-metrics-replay-exp02-v2/artifacts/delivery-report.json`.
- Experiment 01 generated source has no `section-layout-stack` class and no `@media (max-width: 900px)` Responsive Constraints CSS.
- Experiment 02 generated source has no `section-layout-stack` class and no `@media (max-width: 900px)` Responsive Constraints CSS.
- Experiment 01 and Experiment 02 generated `package.json` files use exact dependency declarations for `@fontsource/inter`, `next`, `react`, `react-dom`, `playwright`, `typescript`, and React/Node type packages.

## Issue Analysis Records

- Problem: current deterministic replay could not isolate Font Metrics-only output because later generator capabilities were compiled into candidate output.
- Problem Type: Baseline Drift, Evidence Gap, Generated-Source Drift, Workflow Routing Gate.
- Affected Gate: Implementation Gate, Baseline Sync Gate, Generated Source Drift Gate, Dependency Determinism Gate, Visual Diff Hard Gate, Promotion Gate.
- Evidence Observed: previous candidate evidence showed Experiment 02 Layout Stack contamination; new explicit profile removes Layout Stack and Responsive Constraints from candidate replay output while preserving visual pass.
- First-Principles Impact: baseline-sync candidates must isolate the capability under review, otherwise accepted baselines would hide unrelated semantic output changes.
- Root Cause: project generation previously had no explicit capability replay profile; all implemented generator capabilities ran together.
- Adversarial Objections: A global capability toggle would be simpler but unsafe because it changes default behavior; accepting current deterministic output would be faster but would smuggle Layout Stack into Font Metrics evidence.
- Decision: add an explicit off-by-default `font-metrics-baseline-candidate` generation profile and wire it only through candidate workflow invocation.
- Minimal Fix: profile disables Responsive Constraints and Layout Stack only for explicit replay mode.
- Durable Fix: profile module provides a narrow foundation for future candidate-scoped replay without fixture-specific branching.
- Verification Evidence: focused tests, Experiment 01/02 candidate visual reports, generated package manifests, and source contamination checks listed above.
- Allowed Claims: bounded replay seam implemented; covered candidate outputs visually pass and exclude later capability output; dependencies are exact.
- Forbidden Claims: Font Metrics baseline accepted, Font Metrics promoted, stable mismatch reduction proven, accepted baseline replaced, or global generator improvement proven.

## Completion Evidence

- Tests: `npm --prefix packages/project-generator test` and `npm run test:delivery-runner` passed.
- Build: Experiment 01 and Experiment 02 candidate workflows completed `npm run build` successfully.
- Lint: `git diff --check` pending final command pass after task updates.
- Manual validation: generated candidate sources were inspected for exact dependencies and absence of Layout Stack/Responsive Constraints output.

## Unable To Run

- None. Experiment workflow process exits were non-zero only because baseline-update candidate gate remains intentionally blocked at generated-source until a separate baseline-sync change evaluates accepted baseline replacement.
