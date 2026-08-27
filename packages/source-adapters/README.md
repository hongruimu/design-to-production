# Source Adapters

Project ID: `source-adapters`

Project Root: `packages/source-adapters`

Purpose: Ingest design sources such as Figma frames, screenshots, SVG, HTML, or future design tools into traceable source artifacts

Stack: `typescript-package`

## Agent Boundary

- Agent: `source-adapters-agent`
- Write scope: `packages/source-adapters/**`
- Protected scope: `packages/design-understanding/**`, `packages/project-generator/**`, `packages/agent-environment/**`, `packages/verification-loop/**`, `packages/deployment-adapters/**`, `packages/delivery-runner/**`

## Required Reads

- `docs/architecture/source-adapters.md`
- `docs/experiments/experiment-01.md`

## Verification

- Verification commands are not configured yet; bind an existing project or materialize a starter first.

## Source Artifact Preservation

`preserveSourceArtifact` copies a raw design source file into a stable artifact directory and writes matching metadata for downstream traceability.

- Raw artifact path: `<artifactRoot>/raw/<sourceId><original-extension>`
- Metadata path: `<artifactRoot>/metadata/<sourceId>.json`
- Metadata includes source kind, source id, original path, raw artifact path, metadata path, byte size, SHA-256 hash, and capture timestamp.

Run the package verification with:

```bash
npm test --prefix packages/source-adapters
```
