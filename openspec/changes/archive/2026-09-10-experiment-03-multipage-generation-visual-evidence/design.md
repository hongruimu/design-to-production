# Design: experiment-03-multipage-generation-visual-evidence

## Overview

This change creates the first Experiment 03 generated-output evidence loop. It must consume archived source preparation and Design IR/source-consumption evidence, generate Synkra multi-page output, and prove the result with browser screenshots and visual diff evidence for every configured page/viewport target.

## Source Inputs

- Experiment definition: `examples/experiment-03-synkra/experiment.json`
- Source preparation report: `examples/experiment-03-synkra/artifacts/source-preparation-report.json`
- Design IR source-consumption report: `examples/experiment-03-synkra/artifacts/design-ir/source-consumption-report.json`
- Page Design IR artifacts: `examples/experiment-03-synkra/artifacts/design-ir/pages/*.json`
- Design System evidence reports: `examples/experiment-03-synkra/artifacts/design-system/*.json`
- Target source screenshots: provider-backed Experiment 03 node render artifacts from source preparation

## Output Contract

The workflow must write an Experiment 03 generated-output evidence report with:

- experiment id, run id, timestamp, generator profile, and input artifact hashes
- generated project root and generated source manifest
- route list and page/viewport matrix
- build result and command evidence
- browser render result per route/viewport
- target screenshot path per page/viewport
- generated screenshot path per page/viewport
- visual diff or mismatch report path per page/viewport
- threshold and measured mismatch per page/viewport
- generated-source drift classification
- Design System/reuse evidence summary
- blockers, allowed claims, and forbidden claims

## Visual Diff Hard Gate

The gate is required. Handoff completion must not proceed unless `VERIFICATION.md` records, for every configured page/viewport target:

- generated project artifacts
- browser render evidence
- target screenshot
- generated screenshot
- visual diff or mismatch report
- threshold
- viewport
- command
- timestamp
- passing result, or an explicit blocker that keeps the change from completion

Unit tests, OpenSpec validation, Agent Fabric checks, source-consumption reports, generated-runtime checks, or follow-up notes cannot replace this evidence.

## Implementation Boundaries

Allowed:

- Add Experiment 03 generation workflow behavior.
- Add bounded multi-page generation support if current project-generator lacks it.
- Add verification/reporting helpers for the Experiment 03 page × viewport matrix.
- Write generated output and visual evidence under ignored Experiment 03 artifact/generated paths.
- Classify generated-source drift and unclassified residuals.

Forbidden:

- Do not update accepted baselines.
- Do not hand-edit generated business code as the completion mechanism.
- Do not claim stable mismatch reduction, promotion, or global generator improvement.
- Do not broaden into a full layout compiler rewrite without splitting the change.
- Do not bypass visual diff evidence with source screenshots or report-only helpers.

## Project Boundaries

- `packages/delivery-runner/**`: orchestration and workflow integration if needed.
- `packages/project-generator/**`: bounded generator changes only if required; split focused modules instead of expanding `index.ts`.
- `packages/verification-loop/**`: visual capture/diff helpers if current APIs cannot express the Experiment 03 matrix.
- `run-experiment-03-workflow.mjs`: root command integration.
- `examples/experiment-03-synkra/**`: generated/visual evidence artifacts only; accepted baselines must remain unchanged.

## Data Flow

1. Validate Experiment 03 source preparation readiness.
2. Validate Experiment 03 Design IR source-consumption readiness.
3. Load the 7 route definitions and 14 desktop/mobile visual targets.
4. Generate a runnable multi-page project from Design IR and Design System evidence.
5. Install/build/run the generated project with deterministic dependencies.
6. Capture generated screenshots for every route/viewport.
7. Compare against provider-backed target screenshots and write visual diff reports.
8. Classify generated-source drift and unclassified residuals.
9. Record GSD verification evidence and stop at ready-to-archive only if the Visual Diff Hard Gate passes.

## Risks

- Existing generator may be too single-page oriented for Synkra multi-page output.
  - Mitigation: keep the first slice bounded and split broad compiler work.
- Visual mismatches may exceed thresholds.
  - Mitigation: record blockers/evidence; do not claim completion or improvement.
- Source-consumption evidence may lack semantic component/template facts.
  - Mitigation: preserve `unclassified` findings and avoid promotion claims.
- Running all 14 visual targets may be slow.
  - Mitigation: still require the full matrix for completion; partial runs can only produce blocked evidence.

## Rollout

- No accepted baseline migration.
- No default promotion of generator behavior.
- Existing Experiment 01/02 workflows must remain compatible.
- Experiment 03 generated artifacts stay scoped to ignored artifact/generated paths until a later accepted-baseline change explicitly authorizes promotion or baseline replacement.
