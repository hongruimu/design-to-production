# Project Generator Architecture

Project ID: `project-generator`

Purpose: Generate runnable web projects such as Next.js or static HTML from Design IR and delivery constraints

Stack: `typescript-package-nextjs-output`

## Role In The Workspace

Document the stable architecture facts an implementation agent must read before changing `packages/project-generator`.

## Boundaries

- Write scope: `packages/project-generator/**`
- Protected scope: `packages/source-adapters/**`, `packages/design-understanding/**`, `packages/agent-environment/**`, `packages/verification-loop/**`, `packages/deployment-adapters/**`, `packages/delivery-runner/**`

## Change Notes

- Required read path: `docs/architecture/project-generator.md`
- Keep this document current when architecture, dependencies, APIs, or runtime constraints change.
- The generator must expose a stable stage entrypoint that `delivery-runner` can invoke to regenerate generated projects from Design IR without hand-written page edits.
