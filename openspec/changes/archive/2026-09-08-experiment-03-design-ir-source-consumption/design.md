# Design: experiment-03-design-ir-source-consumption

## Overview

This change adds the next Experiment 03 layer after provider source preparation: source artifacts are consumed into Design IR and Design System evidence reports. The output is a verified design-understanding handoff, not a generated website.

The safest implementation path is to add a source-consumption stage to the Experiment 03 workflow that validates the prepared source report, extracts route/frame mappings, creates Design IR/evidence artifacts for all required pages, and records unresolved inference gaps as `unclassified` findings.

## Five-Step Loop

### 1. Characterize

- Current behavior, evidence, or baseline: provider source preparation has `status: source-prepared`, 19 exported node assets, 7 configured routes, 14 desktop/mobile visual targets, and 5 design-system source frames.
- Problem boundary: Design IR and Design System evidence only; no generated project output.
- Known unknowns or `unclassified` items: how much token/component/template inference current `design-understanding` can produce from the prepared Figma node metadata without schema expansion.

### 2. Select

- Selected smallest safe slice: source-consumption workflow that produces Experiment 03 Design IR/evidence reports and explicit `unclassified` findings.
- Alternatives rejected: direct project generation, visual diff acceptance, broad Design IR schema redesign, and generator capability work.
- Selection evidence: source artifacts are ready, while the spec requires Design System and multi-page evidence before generated-output acceptance.

### 3. Contract

- API, CLI, schema, artifact, or documentation contract changes:
  - Experiment 03 workflow must be able to run source-consumption after source preparation.
  - Design IR/source-consumption report must identify page coverage, route mapping, source artifacts, design-system evidence reports, blockers, and unclassified findings.
  - Design System reports must be written to the paths declared in `experiment.json`.
- Compatibility and migration expectations: existing Experiment 01/02 behavior is unchanged.
- Unsupported, degraded, or legacy behavior: incomplete inference is represented in `unclassified`, not converted into generator heuristics.

### 4. Compile

- Implementation seam or documentation landing point:
  - `run-experiment-03-workflow.mjs` can orchestrate the source-consumption stage or expose a clear next status.
  - `packages/design-understanding/**` may receive focused modules if reusable source-to-IR logic is needed.
  - `examples/experiment-03-synkra/artifacts/design-ir/` and `examples/experiment-03-synkra/artifacts/design-system/` are the expected artifact roots.
- Fallback or rollback path: if source-consumption cannot infer facts, write blockers/unclassified findings and fail closed without generated output.
- Module boundaries and ownership: `design-understanding` owns inference; `source-adapters` owns prepared source artifacts; `project-generator` remains protected.

### 5. Prove

- Verification commands or skipped-check rationale:
  - Validate/reuse source preparation with `npm run workflow:experiment-03:reuse-source`.
  - Run the Experiment 03 source-consumption workflow entrypoint added by this change.
  - Validate reports contain 7 routes, 14 desktop/mobile source targets, design-system report paths, and explicit `unclassified` findings when needed.
  - Run OpenSpec/Fabric checks and protected-scope checks.
- Evidence artifacts to record: Design IR/source-consumption report, Design System reports, command logs, and GSD verification summary.
- Claims allowed after proof: Experiment 03 Design IR/source-consumption evidence exists and is ready for a later generation change.

## Artifact Contract

The source-consumption report should include:

- schema version, generatedAt, runId, experimentId, requirementId
- input source preparation report path and status
- route/page coverage for all seven configured pages
- desktop/mobile source frame mapping and dimensions
- Design IR artifact path or blocker
- Design System report paths and statuses
- coverage metrics for tokens/components/page templates/reuse audit
- `unclassified` findings with source node ids, category, reason, and suggested owner
- allowed and forbidden claims

## Stop Conditions

- Stop and split if source-consumption requires `packages/project-generator/**` changes.
- Stop and split if generated project output, browser rendering, or visual diff becomes necessary.
- Stop and split if accepted baseline updates are required.
- Stop and report blockers if prepared source artifacts are missing or stale.
