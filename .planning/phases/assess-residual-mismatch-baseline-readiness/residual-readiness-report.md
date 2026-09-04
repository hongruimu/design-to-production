# Residual Mismatch Attribution And Baseline-Readiness Report

## Decision

- **Readiness decision:** `split-investigation`.
- **Capability selection decision:** `no-selection`.
- **Reason:** residual visual mismatch can be partially characterized, but generated-source baseline drift is not uniformly explainable. Experiment 02 source drift is mostly metadata/package-lock level, while Experiment 01 includes non-typography generated source and CSS behavior changes in addition to Font Metrics. Accepting baselines now would mix typography, layout/order, responsive CSS, decorations, dependency, and metadata drift.
- **Next safe action:** split a baseline-source drift investigation or baseline-normalization decision before selecting any output-affecting `project-generator` capability.
- **Boundary:** no `packages/**`, generated artifacts, screenshots, accepted baselines, or experiment evidence are modified by this assessment.

## Evidence Inventory

| Experiment | Accepted target | Candidate screenshot | Visual diff | Verification report | Baseline comparison | Viewport / scale | Threshold |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Experiment 01 | `examples/experiment-01-cruip-simple-light/evidence/accepted/source/figma-frame.png` | `examples/experiment-01-cruip-simple-light/artifacts/candidates/font-metrics-gate-exp01/artifacts/screenshots/home-workflow.png` | `examples/experiment-01-cruip-simple-light/artifacts/candidates/font-metrics-gate-exp01/artifacts/diff/home-workflow.png` | `examples/experiment-01-cruip-simple-light/artifacts/candidates/font-metrics-gate-exp01/artifacts/verification-report.json` | `examples/experiment-01-cruip-simple-light/artifacts/candidates/font-metrics-gate-exp01/reports/baseline-comparison.json` | `1440x4083`, scale `1` | `0.01` max mismatch, `0.15` pixelmatch |
| Experiment 02 | `examples/experiment-02-generalization-challenge/evidence/accepted/source/figma-frame.png` | `examples/experiment-02-generalization-challenge/artifacts/candidates/font-metrics-gate-exp02/artifacts/screenshots/home-workflow.png` | `examples/experiment-02-generalization-challenge/artifacts/candidates/font-metrics-gate-exp02/artifacts/diff/home-workflow.png` | `examples/experiment-02-generalization-challenge/artifacts/candidates/font-metrics-gate-exp02/artifacts/verification-report.json` | `examples/experiment-02-generalization-challenge/artifacts/candidates/font-metrics-gate-exp02/reports/baseline-comparison.json` | logical `1440x5344`, compared `720x2672`, scale `0.5` | `0.01` max mismatch, `0.15` pixelmatch |

No required artifact was missing for this assessment. Provider credentials and Figma API refresh were not needed.

## Visual Residual Summary

| Experiment | Mismatch pixels | Mismatch ratio | Prior delta vs accepted | Visual safety | Attribution confidence |
| --- | ---: | ---: | ---: | --- | --- |
| Experiment 01 | `52223` | `0.008882187661577817` | improved by `-0.00035802242359920383` | passed | medium-low |
| Experiment 02 | `17534` | `0.009114063539587491` | neutral, delta `0` | passed | low |

The diff images show concentrated horizontal bands rather than broad page-wide shifts. That pattern is compatible with typography/text layout or local vertical-spacing issues, but it is not enough to prove a single next capability because the evidence is not semantically region-labeled and does not separate typography from layout, component composition, assets, or verification scaling.

## Automated Diff Band Findings

The assessment counted red mismatch pixels in the existing `home-workflow.png` diff images. It did not write derived artifacts under `examples/**`.

### Experiment 01 Top Red Bands

| Red pixels | y1 | y2 | x1 | x2 | Initial interpretation |
| ---: | ---: | ---: | ---: | ---: | --- |
| 12408 | 221 | 282 | 315 | 1126 | hero/header upper-region residual; likely text/layout overlap |
| 6171 | 1965 | 2027 | 484 | 1026 | mid-page horizontal text/component residual |
| 4939 | 373 | 391 | 354 | 1071 | hero text line residual |
| 4479 | 3384 | 3419 | 427 | 1012 | lower-page text/CTA residual |
| 4068 | 285 | 346 | 559 | 883 | hero headline/body residual |
| 3926 | 2895 | 2929 | 521 | 916 | lower section text residual |
| 3876 | 1592 | 1625 | 424 | 1011 | feature/section text residual |

### Experiment 02 Top Red Bands

| Red pixels | y1 | y2 | x1 | x2 | Initial interpretation |
| ---: | ---: | ---: | ---: | ---: | --- |
| 907 | 1330 | 1340 | 194 | 527 | local text/card residual at compared scale `0.5` |
| 896 | 1369 | 1379 | 191 | 527 | local text/card residual at compared scale `0.5` |
| 791 | 1154 | 1183 | 41 | 659 | wide content-row residual at compared scale `0.5` |
| 645 | 1059 | 1074 | 56 | 631 | wide content-row residual at compared scale `0.5` |
| 551 | 196 | 205 | 44 | 336 | hero text/button residual at compared scale `0.5` |

## Residual Attribution Table

| Finding | Stage | Problem-Space Category | Candidate Capability | Confidence | Impact | Status | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Exp01 concentrated hero and content horizontal diff bands | `project-generator` probable, but not isolated from accepted source/verification | Typography and text layout / Layout primitives / `unclassified` | Typography stabilization or Layout Stack | medium-low | Could affect next candidate ranking | blocking until baseline-source drift is resolved | Existing visual diff plus red-band stats above |
| Exp02 concentrated text/card diff bands at scale `0.5` | `project-generator` or verification-loop scaling | Typography and text layout / Component composition / `unclassified` | Typography stabilization, Component/Layout Stack, or verification scaling investigation | low | Could affect candidate ranking | blocking for output capability selection | Existing visual diff, compared dimensions `720x2672`, logical viewport `1440x5344` |
| Exp01 generated-source hash drift | `project-generator` and dependency output | Framework adapter emission / Layout primitives / Responsive behavior / Typography and text layout | baseline-source drift investigation | medium | Blocks baseline replacement and promotion | split investigation | `baseline-comparison.json`; source diff shows `app/page.tsx`, `app/globals.css`, `app/layout.tsx`, `package.json`, and `package-lock.json` changed |
| Exp02 generated-source hash drift | `project-generator` metadata/dependency output | Framework adapter emission / metadata normalization | baseline-source drift investigation | medium | Blocks automatic baseline replacement | split investigation | `baseline-comparison.json`; source diff shows `app/page.tsx` metadata paths and `package-lock.json` changed |

## Generated-Source Baseline Readiness

| Experiment | Baseline comparison status | Failed phase | Expected hash | Received hash | Source diff summary | Readiness |
| --- | --- | --- | --- | --- | --- | --- |
| Experiment 01 | failed | `generated-source` | `325c5a6930c5f8a44914f0b5f9a03d9c7a4c2c852d2b8a293606404a8ba15424` | `ecddbdf37d1affd1bf950c8314d920f0c23f7353f0f31635d88fc782c649146d` | `app/page.tsx`, `app/globals.css`, `app/layout.tsx`, `package.json`, and `package-lock.json` changed; includes metadata paths, font dependency, responsive CSS, decorations, ordering, and transform removal | `split-investigation` |
| Experiment 02 | failed | `generated-source` | `94433a7e599242c326685eba05bfe44fd63747425c06f69234f2fc471882a282` | `b29de6cb3293b33974b4fc3be6587602f38efbda758c1dbf0aca8215b7e2e51a` | `app/page.tsx` metadata paths and `package-lock.json` changed; rendered visual output is neutral | `split-investigation` |

Baseline sync is not accepted in this phase. Although both candidate comparison reports are `eligible` and visual checks passed, readiness must be decided independently from visual safety. Experiment 01 contains non-typography generated-source changes, so accepting generated-source baselines would hide a mixed source-drift cause behind a Font Metrics run.

## Refreshed Candidate Scorecard

| Candidate | Visual Impact /30 | Recurrence /20 | Cross-Design /20 | Observability /15 | Semantic Readiness /10 | Migration Safety /5 | Total /100 | Decision |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| Typography stabilization | 16 | 16 | 18 | 13 | 8 | 4 | 75 | deferred; strongest residual signal but blocked by mixed source drift and non-promotion |
| Layout Stack | 17 | 14 | 18 | 8 | 5 | 3 | 65 | deferred; plausible but not proven as residual owner |
| Token and Theme Emission | 8 | 12 | 18 | 10 | 7 | 4 | 59 | deferred; not supported as top residual visual cause |
| Responsive Constraints | 13 | 12 | 16 | 7 | 4 | 3 | 55 | deferred; scaling and layout are not separated yet |
| Asset and Vector Handling | 11 | 10 | 14 | 9 | 6 | 4 | 54 | deferred; no direct asset-fidelity attribution from current evidence |

The scorecard does not authorize Typography stabilization implementation. It only shows that the strongest observed residual shape is text-like. Because generated-source drift is mixed and attribution remains partial, the correct readiness result is still `split-investigation`, not `ready-to-select-output-capability`.

## Issue Analysis Record

```text
Problem: Residual mismatch and generated-source drift after Font Metrics still influence next-capability selection.
Problem Type: Evidence Gap + Baseline Sync Gate + Capability Selection Gate.
Affected Gate: Baseline Sync Gate, Delta Gate, Capability Effect Gate, Promotion Gate, future Visual Diff Hard Gate.
Evidence Observed: Exp01 and Exp02 visual checks passed; Exp01 improved slightly and Exp02 was neutral; both baseline comparisons failed at generated-source; Exp01 source drift includes non-typography and responsive/layout-related files; Exp02 source drift is mostly metadata/package-lock.
First-Principles Impact: A capability should be selected because evidence shows it is the smallest causal compiler improvement, not because it is foundational or next in a queue.
Root Cause: Existing visual evidence proves safety but not causal attribution; generated-source hash comparisons conflate metadata, dependency, typography, layout/order, and responsive CSS changes.
Adversarial Objections: One could accept baselines because visual checks pass and updateEligibility is eligible; rejected because eligibility is not capability promotion. One could select Typography because text-like bands dominate; rejected because source drift and region attribution are still mixed. One could select Layout Stack because layout is foundational; rejected because current evidence does not isolate layout as the residual owner.
Decision: `split-investigation` for baseline readiness and `no-selection` for output capability implementation.
Minimal Fix: Keep current assessment as a blocker-clearing report and do not select an output capability.
Durable Fix: Add a follow-up source-drift normalization/investigation step that distinguishes deterministic metadata/dependency drift from semantic generated source changes before baseline acceptance.
Verification Evidence: OpenSpec validation, Agent Fabric checks, diff/image-stat commands, git diff check, and packages/examples clean status.
Allowed Claims: residual evidence was inventoried and partially attributed; baseline readiness requires split investigation; no output capability is selected.
Forbidden Claims: do not claim mismatch reduction, baseline replacement, Font Metrics promotion, or readiness to implement Layout Stack/Typography stabilization.
```

## Final Decision

- **Readiness:** `split-investigation`.
- **Output capability selection:** `no-selection`.
- **Baseline sync:** not accepted; split a generated-source drift investigation or normalization decision.
- **Next safe change:** investigate generated-source baseline drift and define whether metadata/dependency-only drift can be normalized separately from semantic source changes.

## Allowed Claims

- This phase assessed existing residual mismatch and generated-source baseline readiness.
- Current evidence partially points toward typography/text layout residuals, but not strongly enough to select an output-affecting capability.
- Generated-source baseline sync remains unresolved and should be split before capability implementation.

## Forbidden Claims

- Do not claim this phase improved visual mismatch.
- Do not claim Font Metrics is promoted.
- Do not claim accepted baselines should be replaced.
- Do not claim Layout Stack, Typography stabilization, Responsive Constraints, Asset and Vector Handling, or Token and Theme Emission is selected for implementation.
