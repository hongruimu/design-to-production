# Verification

## Commands

| Command | Status | Evidence |
| --- | --- | --- |
| `node --experimental-strip-types --test packages/project-generator/test/nextjs-generator.test.ts` | passed | 36/36 tests passed. Existing generator behavior remains covered; new tests cover explicit typography facts, unavailable font fallback, missing and ambiguous facts as `unclassified`, stage-level `typographyReport`, `fontStyle`, and source-identity independence. |
| `cd ../agent-fabric && npm test` | passed | 70/70 tests passed. New regression coverage rejects missing visual diff evidence, `Required: no` bypass, `PLAN.md` file-based detection gaps, failed visual diff results, and direct archive bypass. |
| `openspec validate implement-font-metrics-fallback-capability --strict` | passed | Change validation passed. |
| `openspec status --change implement-font-metrics-fallback-capability` | passed | Output reported `Progress: 4/4 artifacts complete` and all artifacts checked. |
| `node --experimental-strip-types ../agent-fabric/src/cli.ts generate --target . --runtime all --check` | passed | Generated runtime files had no drift across Claude, Codex, and Gemini. |
| `node --experimental-strip-types ../agent-fabric/src/cli.ts doctor --target .` | passed | Agent workflow sources and templates passed doctor checks. |
| `git diff --check` | passed | No whitespace errors were reported. |

## Gate Checks

- `node --experimental-strip-types ../agent-fabric/src/cli.ts handoff complete --target . --change implement-font-metrics-fallback-capability --phase implement-font-metrics-fallback-capability --check` previously blocked completion because Visual Diff Hard Gate evidence was pending.
- User-run Experiment 01 and Experiment 02 reuse-source workflows produced browser screenshots and visual diff reports on 2026-09-02T16:33Z. Both delivery reports passed the visual threshold, but both wrapper commands exited `1` because candidate baseline comparison failed only at `generated-source` hash alignment. This means visual effect evidence now exists, while accepted generated-source baseline synchronization remains open under task 7.3.

## Browser And Visual Evidence

Browser screenshot and visual diff evidence were run through cached, provider-backed source reuse for both experiments.

- Experiment 01 command: `EXPERIMENT_01_RUN_ID=font-metrics-gate-exp01 npm run workflow:experiment-01:reuse-source > /tmp/font-metrics-exp01.log 2>&1`; process exit `1` due candidate `generated-source` baseline hash mismatch, while delivery `visualReview.status` was `passed`.
- Experiment 01 generated project: `examples/experiment-01-cruip-simple-light/artifacts/candidates/font-metrics-gate-exp01/generated/cruip-simple-light`.
- Experiment 01 target screenshot: `examples/experiment-01-cruip-simple-light/evidence/accepted/source/figma-frame.png`.
- Experiment 01 generated screenshot: `examples/experiment-01-cruip-simple-light/artifacts/candidates/font-metrics-gate-exp01/artifacts/screenshots/home-workflow.png`.
- Experiment 01 visual diff report: `examples/experiment-01-cruip-simple-light/artifacts/candidates/font-metrics-gate-exp01/artifacts/verification-report.json`; diff image: `examples/experiment-01-cruip-simple-light/artifacts/candidates/font-metrics-gate-exp01/artifacts/diff/home-workflow.png`; mismatch ratio `0.008882187661577817` <= max `0.01`; viewport `1440x4083`, device scale `1`, pixelmatch threshold `0.15`; timestamp `2026-09-02T16:33:05.909Z`.
- Experiment 02 command: `EXPERIMENT_02_RUN_ID=font-metrics-gate-exp02 npm run workflow:experiment-02:reuse-source > /tmp/font-metrics-exp02.log 2>&1`; process exit `1` due candidate `generated-source` baseline hash mismatch, while delivery `visualReview.status` was `passed`.
- Experiment 02 generated project: `examples/experiment-02-generalization-challenge/artifacts/candidates/font-metrics-gate-exp02/generated/app`.
- Experiment 02 target screenshot: `examples/experiment-02-generalization-challenge/evidence/accepted/source/figma-frame.png`.
- Experiment 02 generated screenshot: `examples/experiment-02-generalization-challenge/artifacts/candidates/font-metrics-gate-exp02/artifacts/screenshots/home-workflow.png`.
- Experiment 02 visual diff report: `examples/experiment-02-generalization-challenge/artifacts/candidates/font-metrics-gate-exp02/artifacts/verification-report.json`; diff image: `examples/experiment-02-generalization-challenge/artifacts/candidates/font-metrics-gate-exp02/artifacts/diff/home-workflow.png`; mismatch ratio `0.009114063539587491` <= max `0.01`; logical viewport `1440x5344`, compared dimensions `720x2672`, device scale `0.5`, pixelmatch threshold `0.15`; timestamp `2026-09-02T16:33:55.478Z`.
- Baseline comparison reports: `examples/experiment-01-cruip-simple-light/artifacts/candidates/font-metrics-gate-exp01/reports/baseline-comparison.json` and `examples/experiment-02-generalization-challenge/artifacts/candidates/font-metrics-gate-exp02/reports/baseline-comparison.json` both report `status: failed`, `failedPhase: generated-source`, `updateEligibility.status: eligible`.

The phase may be treated as implementation handoff complete only within the bounded claim recorded below. It must not be treated as capability promoted or universal mismatch-improving because the generated-source baseline synchronization decision is deferred and typography-specific region attribution is not yet available.

## Visual Delta And Capability Effect

- Assessment: `.planning/phases/implement-font-metrics-fallback-capability/visual-delta-capability-effect.md`.
- Visual delta: Experiment 01 improved from `0.00924021008517702` to `0.008882187661577817`; Experiment 02 remained neutral at `0.009114063539587491`.
- Capability effect: `bounded-pass`; generated outputs contain typography compilation signals and `project-generator` exposes `typographyReport`, but the current evidence does not prove typography-specific region-level improvement.
- Baseline sync decision: `defer`; candidate generated-source hash changes are recorded as eligible but are not accepted in this change.
- Allowed claim: implemented typography seam with covered-fixture visual safety and one slight full-page improvement.
- Forbidden claim: universal mismatch reduction, stable capability promotion, or proof that typography alone caused the Experiment 01 improvement.

## Visual Diff Hard Gate

- Required: yes
- Reason: this change can affect generated typography output.
- Generation evidence: Experiment 01 generated project `examples/experiment-01-cruip-simple-light/artifacts/candidates/font-metrics-gate-exp01/generated/cruip-simple-light`; Experiment 02 generated project `examples/experiment-02-generalization-challenge/artifacts/candidates/font-metrics-gate-exp02/generated/app`.
- Browser render evidence: Experiment 01 Chromium render passed at `http://127.0.0.1:3101/`; Experiment 02 Chromium render passed at `http://127.0.0.1:3202/`.
- Target screenshot: Experiment 01 `examples/experiment-01-cruip-simple-light/evidence/accepted/source/figma-frame.png`; Experiment 02 `examples/experiment-02-generalization-challenge/evidence/accepted/source/figma-frame.png`.
- Generated screenshot: Experiment 01 `examples/experiment-01-cruip-simple-light/artifacts/candidates/font-metrics-gate-exp01/artifacts/screenshots/home-workflow.png`; Experiment 02 `examples/experiment-02-generalization-challenge/artifacts/candidates/font-metrics-gate-exp02/artifacts/screenshots/home-workflow.png`.
- Visual diff or mismatch report: Experiment 01 `examples/experiment-01-cruip-simple-light/artifacts/candidates/font-metrics-gate-exp01/artifacts/verification-report.json` and `examples/experiment-01-cruip-simple-light/artifacts/candidates/font-metrics-gate-exp01/artifacts/diff/home-workflow.png`; Experiment 02 `examples/experiment-02-generalization-challenge/artifacts/candidates/font-metrics-gate-exp02/artifacts/verification-report.json` and `examples/experiment-02-generalization-challenge/artifacts/candidates/font-metrics-gate-exp02/artifacts/diff/home-workflow.png`.
- Threshold: Experiment 01 mismatch `0.008882187661577817` <= max `0.01`; Experiment 02 mismatch `0.009114063539587491` <= max `0.01`; pixelmatch threshold `0.15` for both.
- Viewport: Experiment 01 `1440x4083` at device scale `1`; Experiment 02 logical viewport `1440x5344`, compared `720x2672`, device scale `0.5`.
- Command: `EXPERIMENT_01_RUN_ID=font-metrics-gate-exp01 npm run workflow:experiment-01:reuse-source > /tmp/font-metrics-exp01.log 2>&1`; `EXPERIMENT_02_RUN_ID=font-metrics-gate-exp02 npm run workflow:experiment-02:reuse-source > /tmp/font-metrics-exp02.log 2>&1`. Wrapper exits were `1` because generated-source baseline hash alignment failed, but delivery visual reviews passed.
- Timestamp: Experiment 01 `2026-09-02T16:33:05.909Z`; Experiment 02 `2026-09-02T16:33:55.478Z`.
- Result: pass
- Blocking status: pass

Required before promotion or accepted generated-source baseline replacement:

- Review the generated-source hash changes and decide whether to accept or reject baseline replacement in a separate baseline operation.
- Add typography-specific or region-level visual attribution before claiming stable capability promotion.
- Do not claim universal mismatch improvement; the current visual evidence only proves both covered experiments remain under the configured `0.01` product visual gate, with Experiment 01 slightly improved and Experiment 02 neutral.

## Degraded And Unclassified Evidence

- `font-unavailable` degraded finding is emitted when a requested font is not available through source font assets or bundled Inter weights.
- `typography-ambiguous` finding remains `unclassified` when Design IR typography facts include unresolved ambiguity.
- The implementation does not claim universal low mismatch or full typography inference.
