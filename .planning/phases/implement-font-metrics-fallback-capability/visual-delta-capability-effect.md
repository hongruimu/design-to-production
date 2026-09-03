# Visual Delta And Capability Effect Assessment

## Purpose

Assess whether the `Font Metrics and Fallback` generator capability is merely below the visual mismatch safety threshold or whether it improves, preserves, or regresses visual output relative to accepted experiment baselines.

## Verdict

- Visual safety gate: `pass` for Experiment 01 and Experiment 02.
- Visual delta gate: `mixed-improved-and-neutral`; Experiment 01 is slightly improved and Experiment 02 is neutral.
- Capability effect gate: `bounded-pass`; the change establishes a deterministic typography capability seam and the generated projects contain typography output signals, but the current evidence does not prove universal typography mismatch reduction.
- Baseline sync decision: `defer`; do not update accepted generated-source baselines until this assessment is reviewed because candidate wrapper failure is isolated to generated-source hash alignment, not visual safety.
- Promotion decision: `implemented-not-promoted`; claim covered-fixture safety and bounded seam effect only.

## Visual Delta Summary

| Experiment | Accepted mismatch | Candidate mismatch | Delta | Verdict | Candidate visual gate | Baseline comparison |
| --- | ---: | ---: | ---: | --- | --- | --- |
| Experiment 01 | 0.00924021008517702 | 0.008882187661577817 | -0.00035802242359920383 | improved | passed | generated-source / eligible |
| Experiment 02 | 0.009114063539587491 | 0.009114063539587491 | 0 | neutral | passed | generated-source / eligible |

### Experiment 01

- Accepted visual mismatch: `0.00924021008517702` (0.9240%).
- Candidate visual mismatch: `0.008882187661577817` (0.8882%).
- Delta: `-0.00035802242359920383` (-3.8746% relative).
- Visual delta verdict: `improved`.
- Visual safety: `passed`, max mismatch `0.01`.
- Workflow wrapper status: exit `1`; baseline comparison `failed`, failed phase `generated-source`, update eligibility `eligible`.
- Browser evidence: `passed` at `http://127.0.0.1:3101/`.
- Target screenshot: `examples/experiment-01-cruip-simple-light/evidence/accepted/source/figma-frame.png`.
- Generated screenshot: `examples/experiment-01-cruip-simple-light/artifacts/candidates/font-metrics-gate-exp01/artifacts/screenshots/home-workflow.png`.
- Visual diff: `examples/experiment-01-cruip-simple-light/artifacts/candidates/font-metrics-gate-exp01/artifacts/diff/home-workflow.png`.
- Verification report: `examples/experiment-01-cruip-simple-light/artifacts/candidates/font-metrics-gate-exp01/artifacts/verification-report.json`.
- Typography effect signals: Design IR typography facts `30`; generated page fontFamily entries `24`; lineHeight entries `24`; fontWeight entries `24`; letterSpacing entries `24`; Inter imports `3`; emitted @font-face rules `1`; generator stage exposes typographyReport `true`.

### Experiment 02

- Accepted visual mismatch: `0.009114063539587491` (0.9114%).
- Candidate visual mismatch: `0.009114063539587491` (0.9114%).
- Delta: `0` (0.0000% relative).
- Visual delta verdict: `neutral`.
- Visual safety: `passed`, max mismatch `0.01`.
- Workflow wrapper status: exit `1`; baseline comparison `failed`, failed phase `generated-source`, update eligibility `eligible`.
- Browser evidence: `passed` at `http://127.0.0.1:3202/`.
- Target screenshot: `examples/experiment-02-generalization-challenge/evidence/accepted/source/figma-frame.png`.
- Generated screenshot: `examples/experiment-02-generalization-challenge/artifacts/candidates/font-metrics-gate-exp02/artifacts/screenshots/home-workflow.png`.
- Visual diff: `examples/experiment-02-generalization-challenge/artifacts/candidates/font-metrics-gate-exp02/artifacts/diff/home-workflow.png`.
- Verification report: `examples/experiment-02-generalization-challenge/artifacts/candidates/font-metrics-gate-exp02/artifacts/verification-report.json`.
- Typography effect signals: Design IR typography facts `115`; generated page fontFamily entries `106`; lineHeight entries `106`; fontWeight entries `106`; letterSpacing entries `106`; Inter imports `7`; emitted @font-face rules `0`; generator stage exposes typographyReport `true`.

## Claim Boundary

### Allowed Claims

- The typography capability seam is implemented behind focused `project-generator` modules.
- The covered Experiment 01 and Experiment 02 candidate runs remain below the configured `0.01` visual mismatch threshold.
- Experiment 01 shows a small full-page mismatch improvement; Experiment 02 is neutral against the accepted visual baseline.
- The generated output includes explicit typography compilation signals, including font family, line height, font weight, letter spacing where present, fallback font imports, and stage-level `typographyReport` support.

### Forbidden Claims

- Do not claim universal visual mismatch reduction.
- Do not claim typography is the proven cause of the Experiment 01 full-page improvement without region-level attribution.
- Do not claim stable capability promotion beyond the covered fixtures.
- Do not update accepted generated-source baselines only because the visual safety threshold passed.

## Open Follow-Up

- Decide whether to accept, reject, or separately investigate the generated-source hash changes before baseline synchronization.
- If promotion beyond implemented seam is desired, add region-level or typography-specific visual attribution in a separate change.
