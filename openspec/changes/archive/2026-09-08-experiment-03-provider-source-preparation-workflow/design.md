# Design: experiment-03-provider-source-preparation-workflow

## Overview

Implement the next safe Experiment 03 step by converting the existing `experiment.json` contract into reproducible provider source artifacts. The workflow should remain source-only: it can fetch or validate Figma node metadata and rendered source images, but it must not generate Synkra pages, update accepted baselines, or claim visual fidelity.

The implementation should prefer existing source-adapter APIs. If package TypeScript changes are necessary, keep them modular and avoid adding more unrelated logic to package `index.ts` files.

## Five-Step Loop

### 1. Characterize

- Current behavior, evidence, or baseline: `experiment.json` is complete and `npm run workflow:experiment-03` reports `workflow-not-implemented` with `missingFields: []`.
- Problem boundary: source preparation and workflow routing only; no generated output or generator capability changes.
- Known unknowns or `unclassified` items: Figma render limits for 14 selected page frames plus design-system frames; exact future Design IR source manifest shape; whether all selected nodes export successfully.

### 2. Select

- Selected smallest safe slice: implement provider-refresh and reuse-source behavior for Experiment 03 source artifacts.
- Alternatives rejected: direct multi-page generation, Design IR extraction, accepted baseline writes, broad delivery-runner rewrite, and generator capability changes.
- Selection evidence: source contract is now complete, while workflow execution still stops at `workflow-not-implemented`.

### 3. Contract

- API, CLI, schema, artifact, or documentation contract changes:
  - `npm run workflow:experiment-03:provider-refresh` prepares provider-backed source artifacts when `FIGMA_ACCESS_TOKEN` is available.
  - `npm run workflow:experiment-03:reuse-source` validates local source artifacts without provider access.
  - `npm run workflow:experiment-03` reports current source-preparation status and next required action.
  - Reports use machine-readable JSON and never include access tokens.
- Compatibility and migration expectations: existing Experiment 01/02 workflow scripts must remain unchanged; Experiment 03 config remains backward-compatible for root `source.nodeId` consumers.
- Unsupported, degraded, or legacy behavior: if Figma API returns incomplete render URLs or node metadata, the workflow fails closed with actionable blockers.

### 4. Compile

- Implementation seam or documentation landing point:
  - `run-experiment-03-workflow.mjs` remains the root command entrypoint.
  - Source artifacts are written below `examples/experiment-03-synkra/source/` and reports below `examples/experiment-03-synkra/artifacts/`.
  - Reusable helper code may live beside the script or in focused package modules if needed.
- Fallback or rollback path: `reuse-source` can validate existing artifacts; failed provider-refresh should not delete the last valid source artifacts.
- Module boundaries and ownership:
  - `source-adapters` owns Figma fetching and source artifact integrity.
  - `delivery-runner` owns orchestration only if existing APIs are reused.
  - `project-generator` remains untouched.

### 5. Prove

- Verification commands or skipped-check rationale:
  - `npm run workflow:experiment-03` for status reporting.
  - `npm run workflow:experiment-03:reuse-source` for local artifact validation.
  - `npm run workflow:experiment-03:provider-refresh` as a user-run token-backed command when credentials are required.
  - `npx openspec validate experiment-03-provider-source-preparation-workflow --strict`.
  - `npx openspec validate --all --strict`.
  - `npx agent-fabric doctor --target .`.
  - `npx agent-fabric generate --target . --runtime all --check`.
  - `git diff --check`.
- Evidence artifacts to record: source preparation report, command logs, exit codes, source manifest, node metadata, render artifact metadata, and blocker summaries.
- Claims allowed after proof: source-preparation workflow exists; prepared artifacts are valid for the configured Experiment 03 source when token-backed evidence exists.

## Source Preparation Flow

1. Read `examples/experiment-03-synkra/experiment.json`.
2. Validate no `TODO_USER_PROVIDED*`, `candidate-unverified`, or `placeholder-unverified` fields remain.
3. Validate source node ids and visual acceptance node ids are internally consistent.
4. For `--provider-refresh`, require `FIGMA_ACCESS_TOKEN` and fetch source node metadata/images for selected source frames.
5. Write artifacts under `examples/experiment-03-synkra/source/` without accepted-baseline semantics.
6. Write a report under `examples/experiment-03-synkra/artifacts/source-preparation-report.json`.
7. For `--reuse-source`, validate existing source artifacts against the configured fileKey/nodeIds and report missing or mismatched artifacts.
8. Return a fail-closed non-zero exit when required credentials/artifacts are unavailable; return success only when source preparation evidence is complete.

## Artifact Contract

The source preparation report should include:

- schema version and experiment id
- source execution mode: `provider-refresh`, `reuse`, or `status`
- Figma source identity: fileKey, root node id, selected node ids
- page frame mapping: route, desktop node, mobile node, dimensions
- design-system frame mapping when collected
- artifact paths and SHA-256 hashes
- provider request status without secrets
- blockers and warnings
- allowed and forbidden claims

## Boundary Notes

This change may produce source artifacts and source preparation reports, but those artifacts are not accepted baselines. A later generation change must consume these artifacts to produce Design IR, generated output, browser screenshots, visual diff evidence, and final delivery reports.
