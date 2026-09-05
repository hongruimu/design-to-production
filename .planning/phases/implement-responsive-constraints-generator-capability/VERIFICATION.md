# Verification

## Commands

| Command | Status | Evidence |
| --- | --- | --- |
| `npm test --prefix packages/project-generator` | passed | 38/38 project-generator tests passed. |
| `npm run test:delivery-runner` | passed | 213/213 delivery-runner tests passed. |
| `npm run test:clean-checkout` | passed | 7/7 clean-checkout tests passed. |
| `EXPERIMENT_02_RUN_ID=responsive-constraints-impl-exp02c npm run workflow:experiment-02:reuse-source` | passed | Generated app dependency install, `next build`, Chromium browser render, desktop screenshot, mobile screenshot, responsive report, visual diff, and delivery report all produced evidence. Process exit was `1` only because generated-source baseline hash changed and accepted baseline replacement is intentionally out of scope. |
| `npx openspec validate implement-responsive-constraints-generator-capability --strict` | passed | Change is valid. |
| `npx agent-fabric doctor --target .` | passed | Agent Fabric registry, policy, template, OpenSpec, and runtime generated files checked successfully. |
| `npx agent-fabric generate --target . --runtime all --check` | passed | Runtime generated files are current. |
| `git diff --check` | passed | No whitespace errors. |

## Generated Artifact Drift

- Runtime: Experiment 02 cached-source workflow with run id `responsive-constraints-impl-exp02c`.
- Result: `baseline-comparison.json` reports `status: failed`, `failedPhase: generated-source`, and `updateEligibility.status: eligible` because generated-source hash changed from accepted `94433a7e599242c326685eba05bfe44fd63747425c06f69234f2fc471882a282` to candidate `e905b922b6e439b13c1983493a0b7fc324d18339669e17600749cc6e07249a29`.
- Classification: expected non-acceptance drift for this implementation change. Diff inspection showed generated `app/globals.css` changed by Responsive Constraints seam formatting, generated `app/page.tsx` changed only cached-source metadata paths, and generated `package.json` / `package-lock.json` changed dependency versions from the workflow install path. No accepted baseline replacement is performed in this change.

## Visual Diff Hard Gate

- Required: yes
- Reason: this change affects `packages/project-generator/**` generated CSS and responsive behavior.
- Generation evidence: `examples/experiment-02-generalization-challenge/artifacts/candidates/responsive-constraints-impl-exp02c/generated/app`.
- Browser render evidence: `examples/experiment-02-generalization-challenge/artifacts/candidates/responsive-constraints-impl-exp02c/artifacts/verification-report.json`, `checks.browserRender.status: passed`, URL `http://127.0.0.1:3202/`.
- Target screenshot: `examples/experiment-02-generalization-challenge/evidence/accepted/source/figma-frame.png`.
- Generated screenshot: `examples/experiment-02-generalization-challenge/artifacts/candidates/responsive-constraints-impl-exp02c/artifacts/screenshots/home-workflow.png`.
- Visual diff or mismatch report: `examples/experiment-02-generalization-challenge/artifacts/candidates/responsive-constraints-impl-exp02c/artifacts/verification-report.json` and `examples/experiment-02-generalization-challenge/artifacts/candidates/responsive-constraints-impl-exp02c/artifacts/diff/home-workflow.png`.
- Threshold: mismatch `0.009114063539587491` <= max `0.01`; pixelmatch threshold `0.15`.
- Viewport: logical viewport `1440x5344`, compared dimensions `720x2672`, render scale/device scale factor `0.5`.
- Command: `EXPERIMENT_02_RUN_ID=responsive-constraints-impl-exp02c npm run workflow:experiment-02:reuse-source > /tmp/responsive-constraints-exp02c.log 2>&1; echo $? > /tmp/responsive-constraints-exp02c.exit`.
- Timestamp: `2026-09-05T02:31:55.345Z`.
- Result: passed
- Blocking status: passed

## Responsive Evidence

- Report: `examples/experiment-02-generalization-challenge/artifacts/candidates/responsive-constraints-impl-exp02c/artifacts/responsive/report.json`.
- Desktop target: `1440x5344`, screenshot `examples/experiment-02-generalization-challenge/artifacts/candidates/responsive-constraints-impl-exp02c/artifacts/screenshots/home-workflow.png`, render status `captured`, document width `1440`, horizontal overflow `false`.
- Mobile target: `390x844`, screenshot `examples/experiment-02-generalization-challenge/artifacts/candidates/responsive-constraints-impl-exp02c/artifacts/screenshots/mobile-workflow.png`, render status `captured`, document width `390`, horizontal overflow `false`.
- Result: pass.

## Capability Effect

- Assessment: visual safety passed for the covered Experiment 02 responsive scenario.
- Visual delta: neutral against the accepted Experiment 02 visual baseline, with mismatch `0.009114063539587491` remaining under `0.01`.
- Source effect: expected implementation/reporting seam exists in `project-generator`, but accepted generated-source baseline replacement is deferred.
- Allowed claim: Responsive Constraints source seam is implemented and covered Experiment 02 visual/responsive evidence is safe.
- Forbidden claim: stable mismatch reduction, global generator improvement, capability promotion, or accepted baseline replacement.

## Issue Analysis Records

- Problem: The workflow process exits `1` because generated-source baseline comparison fails after the implementation candidate changes generated-source hash, while visual, responsive, runtime, maintainability, and terminal decision checks pass.
- Problem Type: Generated-Source Drift, Baseline Sync Gate, Capability Effect Attribution, Promotion Gate.
- Affected Gate: Generated-Source Baseline Gate, Baseline Sync Gate, Capability Effect Gate, Promotion Gate.
- Evidence Observed: `baseline-comparison.json` reports generated-source hash expected `94433a7e599242c326685eba05bfe44fd63747425c06f69234f2fc471882a282`, received `e905b922b6e439b13c1983493a0b7fc324d18339669e17600749cc6e07249a29`; `updateEligibility.status` is `eligible`; visual and responsive checks pass.
- First-Principles Impact: generated-source hash drift proves the generated project changed, but does not by itself prove visual improvement or justify accepted baseline replacement.
- Root Cause: source drift includes expected Responsive Constraints seam output, cached-source metadata path relocation, and dependency lock/package version drift from the generated project install path.
- Adversarial Objections: visual safety is not mismatch improvement; generated-source drift could hide unrelated changes; dependency drift is not a generator capability effect.
- Decision: classify source drift as expected/non-acceptance drift for this implementation change and defer baseline replacement/promotion to a separate change.
- Minimal Fix: do not accept generated-source baseline in this change; keep claim bounded to implemented seam plus covered visual safety.
- Durable Fix: future baseline-sync or dependency-determinism work should normalize metadata/dependency drift before promotion decisions.
- Verification Evidence: project-generator tests, delivery-runner tests, clean-checkout tests, Experiment 02 visual report, Experiment 02 responsive report, and baseline comparison report.
- Allowed Claims: Responsive Constraints source seam is implemented; covered Experiment 02 visual and responsive evidence is safe.
- Forbidden Claims: stable mismatch reduction, capability promotion, accepted baseline replacement, or global generator improvement.

## Completion Evidence

- Tests: `npm test --prefix packages/project-generator` passed 38/38; `npm run test:delivery-runner` passed 213/213; `npm run test:clean-checkout` passed 7/7.
- Build: generated Experiment 02 `next build` passed for `responsive-constraints-impl-exp02c`.
- Lint: `git diff --check` passed.
- Manual validation: user installed missing Playwright Chromium and reran the workflow; resulting browser and visual evidence is recorded above.

## Unable To Run

- None for the bounded implementation claim. Promotion and accepted baseline replacement are out of scope for this change.
