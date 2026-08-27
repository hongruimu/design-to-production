## Why

Experiment 01 currently proves that a generated website can build, render, and produce a screenshot, but it does not prove that the generated page visually matches the Figma source. The workflow needs reproducible Figma API source ingestion and baseline-backed visual comparison so delivery reports carry real visual evidence instead of `baselinePath: null` review placeholders.

## What Changes

- Add Figma API ingestion that accepts a Figma URL or explicit `fileKey + nodeId` and writes traceable source artifacts.
- Use the rendered Figma PNG as the canonical visual baseline for verification.
- Generate a real PNG visual diff when both baseline and generated screenshot exist.
- Propagate baseline, screenshot, diff, visual status, blockers, and review gates into deploy dry-run and delivery reports.
- Add a project-local delivery workflow entrypoint that can rerun the full Figma-to-preview-to-report path without ad hoc Node snippets.
- Preserve manual local source artifact ingestion as an explicit fallback mode for offline or permission-constrained runs.
- Strengthen Experiment 01 visual evidence semantics from screenshot-only review notes to baseline-backed visual evidence.

## Capabilities

### New Capabilities

- `figma-api-source-baseline`: Figma API source artifact ingestion, traceable baseline metadata, baseline-backed visual comparison, and downstream visual evidence propagation.

### Modified Capabilities

- `experiment-01-cruip-simple-light`: Experiment 01 visual verification semantics now require baseline-backed visual evidence when a Figma rendered baseline is available.

## Impact

- Affected packages: `packages/source-adapters`, `packages/design-understanding`, `packages/project-generator`, `packages/agent-environment`, `packages/verification-loop`, `packages/deployment-adapters`, and `packages/delivery-runner`.
- Affected docs and workflow artifacts: `docs/requirements/figma-api-source-baseline.md`, `openspec/specs/experiment-01-cruip-simple-light/spec.md`, and this change directory.
- New runtime input: `FIGMA_ACCESS_TOKEN` for API-backed ingestion; token values must never be written to artifacts, reports, logs, generated projects, or tests.
- New verification dependency: PNG comparison support in `verification-loop`, with implementation details selected in `design.md`.
- Boundary constraint: implementation must be split by Agent Fabric project write scope; no package task may edit another project's protected scope.
