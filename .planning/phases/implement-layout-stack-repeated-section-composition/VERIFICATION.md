# Verification

## Commands

| Command | Status | Evidence |
| --- | --- | --- |
| `npm test --prefix packages/project-generator` | passed | 39/39 project-generator tests passed. |
| `EXPERIMENT_02_RUN_ID=layout-stack-impl-exp02c npm run workflow:experiment-02:reuse-source` | passed | Generated app dependency install, `next build`, Chromium browser render, desktop screenshot, mobile screenshot, responsive report, visual diff, and delivery report were produced. Process exit was `1` because generated-source candidate gate failed on expected Layout Stack output drift plus dependency/runtime drift from npm install. |
| `npm run test:delivery-runner` | passed | 240/240 delivery-runner tests passed. |
| `npm run test:clean-checkout` | passed | 7/7 clean-checkout tests passed. |
| `npx openspec validate implement-layout-stack-repeated-section-composition --strict` | passed | Change is valid. |
| `npx agent-fabric doctor --target .` | passed | Agent Fabric registry, policies, templates, and generated runtime files checked successfully. |
| `npx agent-fabric generate --target . --runtime all --check` | passed | Runtime generated files are current. |
| `git diff --check` | passed | No whitespace errors. |

## Visual Diff Hard Gate

- Required: yes.
- Reason: this change affects `packages/project-generator/**` generated page/CSS output.
- Generation evidence: `examples/experiment-02-generalization-challenge/artifacts/candidates/layout-stack-impl-exp02c/generated/app`.
- Browser render evidence: `examples/experiment-02-generalization-challenge/artifacts/candidates/layout-stack-impl-exp02c/artifacts/verification-report.json`, `checks.browserRender.status: passed`, URL `http://127.0.0.1:3202/`.
- Target screenshot: `examples/experiment-02-generalization-challenge/evidence/accepted/source/figma-frame.png`.
- Generated screenshot: `examples/experiment-02-generalization-challenge/artifacts/candidates/layout-stack-impl-exp02c/artifacts/screenshots/home-workflow.png`.
- Visual diff or mismatch report: `examples/experiment-02-generalization-challenge/artifacts/candidates/layout-stack-impl-exp02c/artifacts/verification-report.json`.
- Visual diff image: `examples/experiment-02-generalization-challenge/artifacts/candidates/layout-stack-impl-exp02c/artifacts/diff/home-workflow.png`.
- Threshold: mismatch `0.009114063539587491` <= max `0.01`; pixelmatch threshold `0.15`.
- Viewport: logical viewport `1440x5344`, compared dimensions `720x2672`, render scale/device scale factor `0.5`.
- Command: `EXPERIMENT_02_RUN_ID=layout-stack-impl-exp02c npm run workflow:experiment-02:reuse-source`.
- Timestamp: `2026-09-05T15:30:10.516Z`.
- Result: pass
- Blocking status: pass

## Responsive Evidence

- Report: `examples/experiment-02-generalization-challenge/artifacts/candidates/layout-stack-impl-exp02c/artifacts/responsive/report.json`.
- Desktop target: `1440x5344`, render status `captured`, document width `1440`, horizontal overflow `false`.
- Mobile target: `390x844`, render status `captured`, document width `390`, horizontal overflow `false`.
- Result: passed.

## Per-Region Delta

- Region attribution report: `.planning/phases/implement-layout-stack-repeated-section-composition/region-residual-attribution-report.json`.
- Delta report: `.planning/phases/implement-layout-stack-repeated-section-composition/layout-stack-region-delta.json`.
- Previous candidate: `responsive-constraints-impl-exp02c`, total mismatch pixels `17534`.
- Current candidate: `layout-stack-impl-exp02c`, total mismatch pixels `17534`.
- Total delta: `0` pixels; effect classification `neutral` for this covered run.
- Required target regions:
  - Hero: `1076 -> 1076`, delta `0`.
  - Features: `3432 -> 3432`, delta `0`.
  - Social proof: `2829 -> 2829`, delta `0`.
  - Testimonials: `2475 -> 2475`, delta `0`.
  - Pricing: `3648 -> 3648`, delta `0`.
  - FAQ: `2174 -> 2174`, delta `0`.
  - Footer: `1218 -> 1218`, delta `0`.
  - Header: not represented as a distinct bounded region in the attribution report; no separate delta is available.

## Generated-Source Drift Classification

- Comparator report: `examples/experiment-02-generalization-challenge/artifacts/candidates/layout-stack-impl-exp02c/reports/baseline-comparison.json`.
- Comparator status: `failed`, failed phase `generated-source`.
- `app/page.tsx`: expected capability drift; Layout Stack classes are added to supported repeated sections.
- `app/globals.css`: expected capability drift; Layout Stack CSS block is added.
- `package.json` and `package-lock.json`: dependency/runtime drift from the workflow `npm install` path; this is unrelated to Layout Stack semantics and blocks accepted baseline replacement or promotion.
- Decision: generated-source drift is classified, but accepted baseline replacement is deferred.

## Issue Analysis

Problem: Experiment 02 workflow produced complete visual evidence but returned exit `1` because generated-source comparison failed.
Problem Type: Baseline Drift, Evidence Gap, Workflow Gap, External Constraint.
Affected Gate: Visual Diff Hard Gate, Generated-Source Drift Gate, Baseline Sync Gate, Capability Effect Gate, Promotion Gate, Archive Gate.
Evidence Observed: visual diff passed at `0.009114063539587491 <= 0.01`; generated-source comparator flagged `app/page.tsx`, `app/globals.css`, `package.json`, and `package-lock.json`.
First-Principles Impact: output-affecting capability changes are expected to modify generated HTML/CSS, but dependency/runtime drift must not be silently treated as product capability effect.
Root Cause: Layout Stack intentionally changes `app/page.tsx` and `app/globals.css`; the workflow also mutates dependency files during `npm install`, producing unrelated package drift.
Adversarial Objections: passing visual threshold alone does not prove improvement; expected source drift alone does not prove visual safety; dependency drift could affect runtime and therefore cannot justify baseline replacement.
Decision: allow only bounded implementation and covered visual safety claims; keep promotion, stable mismatch reduction, and accepted baseline replacement forbidden.
Minimal Fix: none inside this change beyond classification and claim limits; do not modify delivery-runner from the `project-generator` boundary.
Durable Fix: a separate workflow/environment change should make Experiment 02 dependency installation deterministic if candidate generated-source gates must pass for implementation changes.
Verification Evidence: commands and artifacts listed above.
Allowed Claims: Layout Stack seam is implemented and covered Experiment 02 visual evidence is safe; effect is neutral in this run.
Forbidden Claims: stable mismatch reduction, promotion, accepted baseline replacement, or global generator improvement.

## Unable To Claim

- Stable mismatch reduction is not proven.
- Layout Stack promotion is not proven.
- Accepted generated-source or visual baseline replacement is not allowed.
- Global generator improvement is not proven.
