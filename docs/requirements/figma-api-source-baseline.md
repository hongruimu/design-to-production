# Figma API Source Artifacts and Pixel Baseline

Requirement ID: `REQ-FIGMA-API-BASELINE`

OpenSpec change id: `automate-figma-source-baseline`

Readiness: implementation-ready; split implementation by project boundary before editing package code.

## Goal

Replace manual Figma artifact placement with a reproducible Figma API ingestion flow, and connect the rendered Figma frame image to verification as the pixel baseline for visual comparison.

This requirement closes the gap found in Experiment 01 where `artifacts/experiment-01-cruip-simple-light/source/figma-frame.png` exists as a manually exported source artifact, but `examples/experiment-01-cruip-simple-light/artifacts/verification-report.json` still records `baselinePath: null` and treats the generated Playwright screenshot as an initial baseline candidate.

## Problem Statement

The current delivery loop proves that a generated website can build, render, and produce a screenshot, but it does not yet prove that the generated website visually matches the Figma source.

Current issues:

1. Figma source artifacts are placed manually under `artifacts/<change>/source/`.
2. The example E2E flow consumes a local fixture node-tree JSON instead of the manually exported Figma source artifacts.
3. The Figma rendered frame image is not wired into `verification-loop` as a pixel baseline.
4. `verification-report.json` can mark deployment handoff ready even when visual diff is only `needs-review` because no baseline exists.
5. OpenSpec AC-005 is currently too weak: it only requires screenshot paths, known differences, and manual follow-up items, not a real baseline-backed visual comparison.

## Desired Outcome

A user provides a Figma file/frame reference and an authorized Figma access token. The system automatically fetches source artifacts, preserves them with traceable metadata, uses the rendered Figma frame as the visual baseline, compares the generated page screenshot against that baseline, and reports visual evidence in delivery artifacts.

The workflow must be runnable through a project-local delivery entrypoint. A developer or agent should not need to stitch the pipeline together with ad hoc Node snippets after each package slice is implemented.

The happy path is:

1. User provides Figma URL or `fileKey + nodeId`.
2. `source-adapters` fetches the Figma node tree and rendered frame image through the Figma API.
3. `source-adapters` writes stable source artifacts and metadata under `artifacts/<change>/source/`.
4. `design-understanding` consumes the preserved node tree artifact.
5. `project-generator` generates the web project from Design IR.
6. `verification-loop` captures the generated page screenshot.
7. `verification-loop` uses the Figma rendered PNG as `baselinePath` and writes a visual diff result.
8. `deployment-adapters` and `delivery-runner` carry baseline, screenshot, diff, blocker, and manual follow-up evidence forward.
9. A single delivery workflow command can rerun the source-to-preview-to-report path from a fresh or explicitly reused artifact set.

## Scope

### In Scope

- Parse Figma URLs into `fileKey` and `nodeId`.
- Support direct `fileKey + nodeId` input for non-URL automation.
- Read Figma credentials from environment, for example `FIGMA_ACCESS_TOKEN`.
- Fetch Figma node-tree JSON for the selected frame or node.
- Fetch rendered Figma frame image as PNG for pixel baseline.
- Allow SVG fetching only as an explicit optional mode; PNG is the required baseline artifact for the first implementation.
- Preserve fetched artifacts with stable paths, size, hash, capture timestamp, Figma file key, node id, and source URL metadata.
- Ensure metadata never stores access tokens or other secrets.
- Make `figma-frame.png` the design baseline consumed by `verification-loop`.
- Add `baselinePath`, generated screenshot path, visual diff status, and `diffPath` or blocker to verification reports.
- Propagate visual evidence and blockers into deploy dry-run and delivery reports.
- Expose a project-local workflow entrypoint that orchestrates source ingest or reuse, Design IR generation, project generation, environment build/run, screenshot capture, visual diff, deploy dry-run, and delivery report generation.
- Keep manual local artifact ingestion as a fallback path for offline or permission-constrained runs.

### Out Of Scope

- Building a Figma plugin.
- Building a custom visual repair engine.
- Requiring real production deployment.
- Managing Figma OAuth app setup in Phase 1.
- Storing Figma access tokens in repository files or generated artifacts.
- Treating `.fig` as a required automated artifact. `.fig` may remain an optional manual archive.
- Building a custom hosting platform.

## Artifact Contract

For a change id such as `experiment-01-cruip-simple-light`, the automated ingestion flow shall produce:

```text
artifacts/experiment-01-cruip-simple-light/source/
  figma-node-tree.json
  figma-frame.png
  figma-frame.svg              # optional
  metadata.json
```

The canonical baseline path is `artifacts/<change>/source/figma-frame.png`. Example and generated-project artifacts may reference this path, but the first implementation shall not duplicate the baseline into `examples/<change>/artifacts/`.

`metadata.json` shall include:

- schema version;
- source id;
- source type, for example `figma-api`;
- Figma file key;
- Figma node id;
- original Figma URL when provided;
- Figma file or node version when available;
- capture timestamp;
- artifact paths;
- artifact byte sizes;
- artifact SHA-256 hashes;
- warnings for partial fetches or fallback mode;
- no access token or secret values.

The first schema version shall be `source-adapters.figma-source.v0`. Metadata shall represent all artifact paths relative to the workspace root when possible and may include absolute paths only for temporary test workspaces.

## Implementation Decisions

- **Required image format:** PNG only for the baseline-backed visual comparison. SVG fetch remains an optional future-safe field and must not block the happy path.
- **Visual diff engine:** use `pixelmatch` with `pngjs` in `verification-loop` to produce a real PNG diff artifact. Do not treat a reserved-but-unwritten `diffPath` as successful evidence.
- **Visual threshold:** default `maxMismatchRatio` is `0.01`; default `pixelmatch` threshold is `0.15`. A diff at or below `maxMismatchRatio` is `passed`; a generated diff above the ratio is `needs-review`; comparison errors are `failed`; missing baseline is `not-run`.
- **Review gate:** when a baseline exists, `not-run`, `failed`, or `needs-review` visual diff status must propagate as an explicit visual blocker or review gate through verification, deploy dry-run, and delivery reports.
- **Figma version traceability:** capture Figma version fields when returned by the API, but do not require a version to ingest or verify the first automated baseline.
- **Secret handling:** API tokens are read from `FIGMA_ACCESS_TOKEN`, are passed only through request headers, and are never copied into metadata, logs, reports, generated projects, test fixtures, snapshots, or thrown error messages.
- **Manual fallback:** manual artifacts stay supported only as `sourceMode: "manual-fallback"`; reports must identify the missing automated evidence instead of presenting manual files as API-fetched evidence.

## Functional Requirements

### FR-001: Figma Reference Input

The source ingestion flow shall accept either a full Figma URL or explicit `fileKey + nodeId` input.

### FR-002: Figma API Fetch

The source ingestion flow shall use the Figma API to fetch the selected frame or node tree JSON and rendered PNG image.

The implementation shall call the Figma file/node endpoint for structural JSON and the Figma images endpoint for a PNG render of the same node id. API clients shall be injectable so tests can run without network access.

### FR-003: Traceable Source Evidence

The source ingestion flow shall persist fetched artifacts under `artifacts/<change>/source/` with stable names and metadata containing paths, size, hash, capture timestamp, and Figma trace fields.

The required stable names are `figma-node-tree.json`, `figma-frame.png`, optional `figma-frame.svg`, and `metadata.json`.

### FR-004: Secret Safety

The system shall read Figma credentials from the runtime environment and shall not write access tokens to source artifacts, metadata, logs, reports, or generated projects.

### FR-005: Manual Fallback

The system shall continue to support manual local artifacts when Figma API access is unavailable, but reports must clearly mark the source mode as manual and record missing automated evidence.

### FR-006: Design IR Source Traceability

Design IR shall reference the preserved Figma node-tree artifact and source metadata rather than an untracked example fixture.

### FR-007: Figma Pixel Baseline

When `figma-frame.png` exists, `verification-loop` shall treat it as the visual baseline for the generated page screenshot.

### FR-008: Visual Diff Evidence

The verification report shall record `baselinePath`, generated screenshot path, visual diff status, and either `diffPath` or a blocker explaining why diff generation could not run.

When both baseline and screenshot paths exist, the verification loop shall attempt an actual PNG comparison and write the diff artifact before reporting `passed` or `needs-review`.

### FR-009: Review Gate Semantics

If a Figma baseline exists but visual diff is skipped, missing, or failed, the delivery report shall not silently mark the result as fully ready. It shall record an explicit blocker or review gate.

### FR-010: Downstream Propagation

Deploy dry-run and delivery reports shall carry forward baseline path, generated screenshot path, diff path, known visual differences, manual follow-ups, and blockers.

## Acceptance Criteria

- AC-001: Given a valid Figma URL and `FIGMA_ACCESS_TOKEN`, source ingestion fetches a node-tree JSON artifact and rendered PNG artifact without requiring manual file placement.
- AC-002: Source metadata records Figma file key, node id, source URL, capture timestamp, stable artifact paths, file sizes, and SHA-256 hashes.
- AC-003: Source metadata and logs do not contain Figma access tokens or secrets.
- AC-004: Manual local source ingestion remains available and is explicitly marked as manual fallback in metadata.
- AC-005: Design IR references the preserved Figma node-tree artifact and metadata produced by source ingestion.
- AC-006: Verification report records the Figma rendered PNG as `baselinePath` when it exists.
- AC-007: Verification report records generated screenshot path, visual diff status, and `diffPath` when a diff is produced.
- AC-008: If a Figma baseline exists but diff is not produced, verification report records a blocker or explicit review gate instead of treating the screenshot as the only baseline candidate.
- AC-009: Deploy dry-run manifest propagates visual evidence and visual blockers from verification report.
- AC-010: Delivery report links source artifacts, Design IR, generated project, baseline image, generated screenshot, diff output, and manual follow-up items.
- AC-011: The example Experiment 01 flow no longer reports `baselinePath: null` when a Figma rendered baseline is available.
- AC-012: The workflow still does not require a custom hosting platform or a Figma plugin.
- AC-013: A project-local delivery workflow entrypoint reruns the full Figma-to-preview-to-report path without hand-written generated page edits or ad hoc Node snippets.

## Interface Contracts

### source-adapters

New or updated exported contracts in `packages/source-adapters/src/index.ts`:

- `FigmaReferenceInput`: `{ figmaUrl?: string; fileKey?: string; nodeId?: string; sourceId: string; changeId: string; artifactRoot: string; includeSvg?: boolean; capturedAt?: string; }`.
- `ParsedFigmaReference`: `{ fileKey: string; nodeId: string; sourceUrl: string | null; }`.
- `FigmaApiClient`: injectable client with `getNodeTree(reference)` and `getRenderedImage(reference, format)` methods so unit tests do not call the live Figma API.
- `FigmaSourceMetadata`: schema `source-adapters.figma-source.v0`, `sourceMode`, Figma trace fields, artifact records for node tree, PNG baseline, optional SVG, warnings, and no secrets.
- `parseFigmaReference(input)`: normalizes Figma URLs and direct `fileKey + nodeId` input.
- `fetchFigmaSourceArtifacts(input, client)`: writes the node tree, PNG baseline, optional SVG, and `metadata.json` under `artifacts/<change>/source/`.
- `preserveManualFigmaSourceArtifacts(input)`: records manual fallback artifacts with `sourceMode: "manual-fallback"` and missing automated evidence warnings.

### design-understanding

New or updated exported contracts in `packages/design-understanding/src/index.ts`:

- Extend `SourceArtifactReference` to accept Figma metadata with `sourceMode`, `nodeTreePath`, `baselineImagePath`, and artifact hashes.
- Extend `DesignIrV0.sourceArtifact` to include `sourceMode`, `nodeTreePath`, `baselineImagePath`, and `metadataPath` while preserving existing fields used by current tests.
- `createDesignIrV0(input)` shall copy Figma source evidence into Design IR without reading example-only fixture paths.

### verification-loop

New or updated exported contracts in `packages/verification-loop/src/index.ts`:

- Extend `VerificationReportInput` with optional `baselinePath`, optional `diffOutputPath`, and optional `maxMismatchRatio`.
- Extend `visualDiff` in `VerificationReport` with `baselinePath`, `screenshotPath`, `diffPath`, `mismatchPixels`, `mismatchRatio`, `maxMismatchRatio`, `blockers`, and `reviewGate`.
- Add a comparison function that reads baseline and screenshot PNGs, writes the diff PNG, and returns the visual diff evidence object.
- Keep build, browser render, screenshot capture, and visual comparison evidence as separate report fields.

### deployment-adapters

New or updated exported contracts in `packages/deployment-adapters/src/index.ts`:

- Extend `VerificationReportLike.visualDiff` to include baseline path, screenshot path, diff path, status, blockers, and review gate.
- Extend `DeployDryRunManifest` with `visualEvidence` containing baseline, screenshot, diff, status, known differences, manual follow-ups, blockers, and review gate.
- `createDeployDryRunManifest(input)` shall not mark handoff ready when verification carries visual blockers or review gates.

### delivery-runner

New or updated exported contracts in `packages/delivery-runner/src/index.ts`:

- Extend `VerificationReportLink.visualDiff` with the same visual evidence fields from `verification-loop`.
- Extend `DeliveryReport.visualReview` with baseline path, screenshot path, diff path, mismatch metrics, blockers, and review gate.
- `createDeliveryReport(input)` shall include visual blockers or review gates in `summary.blockers` when a baseline-backed comparison is unavailable, failed, or above threshold.

## Implementation Slices

Implement in these independent project-boundary slices. Do not edit protected scopes from another project task.

### Slice 1: source-adapters-agent

Write scope: `packages/source-adapters/**`

Required reads: `docs/architecture/source-adapters.md`, this requirement.

Files:

- Modify `packages/source-adapters/src/index.ts` for Figma reference parsing, injectable API client contracts, artifact writing, metadata generation, hashing, and secret-safe errors.
- Modify `packages/source-adapters/test/preserve-source-artifact.test.ts` or add adjacent tests for URL parsing, direct input, artifact writes, hashes, optional SVG, manual fallback, missing token behavior, and token redaction.

Verification:

```bash
cd packages/source-adapters && npm test
```

### Slice 2: design-understanding-agent

Write scope: `packages/design-understanding/**`

Required reads: `docs/architecture/design-ir.md`, this requirement, Slice 1 metadata contract.

Files:

- Modify `packages/design-understanding/src/index.ts` so `SourceArtifactReference` and `DesignIrV0.sourceArtifact` preserve Figma source mode, node-tree path, baseline image path, metadata path, and hashes.
- Modify `packages/design-understanding/test/design-ir-v0.test.ts` to prove Design IR carries source metadata and no longer requires example fixture paths.

Verification:

```bash
cd packages/design-understanding && npm test
```

### Slice 3: verification-loop-agent

Write scope: `packages/verification-loop/**`

Required reads: `docs/architecture/verification-loop.md`, this requirement, Slice 1 and Slice 2 contracts.

Files:

- Modify `packages/verification-loop/src/index.ts` for baseline input, PNG diff generation, threshold evaluation, blocker/review-gate semantics, and report serialization fields.
- Modify `packages/verification-loop/test/verification-report.test.ts` to cover pass, needs-review, missing baseline, missing screenshot, diff failure, and report-writing cases.
- Add package dependencies required by the selected PNG diff implementation in `packages/verification-loop/package.json`.

Verification:

```bash
cd packages/verification-loop && npm test
```

### Slice 4: deployment-adapters-agent

Write scope: `packages/deployment-adapters/**`

Required reads: `docs/architecture/deployment-adapters.md`, this requirement, Slice 3 report contract.

Files:

- Modify `packages/deployment-adapters/src/index.ts` to include visual evidence in deploy dry-run manifests and to block handoff on propagated visual blockers or review gates.
- Modify `packages/deployment-adapters/test/dry-run-manifest.test.ts` to cover baseline, screenshot, diff, blocker, and review-gate propagation.

Verification:

```bash
cd packages/deployment-adapters && npm test
```

### Slice 5: delivery-runner-agent

Write scope: `packages/delivery-runner/**`

Required reads: `docs/architecture/delivery-pipeline.md`, `docs/experiments/experiment-01.md`, this requirement, Slice 1 through Slice 4 contracts.

Files:

- Modify `packages/delivery-runner/src/index.ts` to connect source metadata, Design IR source evidence, verification visual evidence, deploy dry-run visual evidence, and delivery report blockers.
- Modify `packages/delivery-runner/test/delivery-report.test.ts` to cover complete visual evidence, missing diff, needs-review diff, failed diff, and delivery report serialization.

Verification:

```bash
cd packages/delivery-runner && npm test
```

## End-To-End Readiness Checks

After all slices are implemented, run these checks from the workspace root:

```bash
cd packages/source-adapters && npm test
cd ../design-understanding && npm test
cd ../verification-loop && npm test
cd ../deployment-adapters && npm test
cd ../delivery-runner && npm test
```

Then run OpenSpec validation for the generated `automate-figma-source-baseline` change and Agent Fabric drift checks using the commands provided by the local workflow capability tooling.

## Impacted Projects

### source-adapters

Primary owner for Figma API ingestion.

Expected changes:

- add Figma URL parsing;
- add Figma API client or fetch wrapper;
- add artifact writer for `figma-node-tree.json`, `figma-frame.png`, optional `figma-frame.svg`, and metadata;
- add tests for URL parsing, metadata shape, hash generation, and secret redaction;
- document required environment variables and fallback mode.

### design-understanding

Consumes the new source evidence.

Expected changes:

- accept source metadata generated by Figma API ingestion;
- reference preserved node-tree path in Design IR;
- avoid depending on example-only fixture paths.

### verification-loop

Primary owner for baseline-backed visual evidence.

Expected changes:

- accept a baseline image path;
- record `baselinePath` in verification reports;
- generate `diffPath` for visual comparison output;
- treat missing/skipped diff as a blocker or review gate when a baseline exists;
- keep build, browser render, screenshot, and visual diff evidence separate.

### deployment-adapters

Carries verification state forward.

Expected changes:

- propagate baseline, screenshot, diff, visual status, known differences, and blockers into deploy dry-run manifests.

### delivery-runner

Orchestrates the full handoff.

Expected changes:

- expose a project-local CLI or script that can run the complete delivery workflow from Figma source reference to delivery report;
- connect source evidence, Design IR, generated project, build/run environment, screenshot capture, verification report, deploy dry-run, and delivery report;
- avoid marking visual delivery complete when baseline-backed comparison is missing.

## Required OpenSpec Change

Create a follow-up change rather than mutating the already completed Experiment 01 change in place.

Change id:

```text
automate-figma-source-baseline
```

Requirement id:

```text
REQ-FIGMA-API-BASELINE
```

The change shall update the AC-005 semantics for Experiment 01-style workflows from "record screenshot paths and manual follow-ups" to "record baseline-backed visual evidence, diff output, and explicit blockers or review gates when baseline comparison cannot run."

## Workflow Notes

- The first implementation slice shall target `source-adapters-agent` only.
- Do not change `verification-loop` until source metadata includes a stable baseline image path.
- Do not edit protected scopes from a source-adapters task; split downstream work by project agent.
- Use the project-local workflow capabilities declared in `agent-workflow/capabilities.json`.
- Run OpenSpec validation and all-runtime Fabric drift checks after generating the change artifacts.

## Resolved Questions

- The first version requires PNG only. SVG is optional and must not block ingestion or verification.
- Image comparison must produce a real diff artifact before reporting `passed` or `needs-review`.
- The default acceptable mismatch ratio is `0.01` with a `pixelmatch` threshold of `0.15`.
- Figma version is captured when available but is not required for the first implementation.
- Baseline images are stored under `artifacts/<change>/source/`; examples and reports reference the canonical source artifact path instead of copying it.
