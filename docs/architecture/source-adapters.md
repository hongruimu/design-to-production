# Source Adapters Architecture

Project ID: `source-adapters`

Purpose: Ingest design sources such as Figma frames, screenshots, SVG, HTML, or future design tools into traceable source artifacts

Stack: `typescript-package`

## Role In The Workspace

Document the stable architecture facts an implementation agent must read before changing `packages/source-adapters`.

## Boundaries

- Write scope: `packages/source-adapters/**`
- Protected scope: `packages/design-understanding/**`, `packages/project-generator/**`, `packages/agent-environment/**`, `packages/verification-loop/**`, `packages/deployment-adapters/**`, `packages/delivery-runner/**`

## Change Notes

- Required read path: `docs/architecture/source-adapters.md`
- Keep this document current when architecture, dependencies, APIs, or runtime constraints change.
- Source artifacts used by the delivery workflow must be reproducible from provider APIs when credentials are available; manual artifacts are fallback evidence and must be marked as such.
