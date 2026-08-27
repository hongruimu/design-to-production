# Verification Loop Architecture

Project ID: `verification-loop`

Purpose: Run browser checks, Playwright screenshots, visual comparison, and verification reports for generated websites

Stack: `typescript-package-playwright`

## Role In The Workspace

Document the stable architecture facts an implementation agent must read before changing `packages/verification-loop`.

## Boundaries

- Write scope: `packages/verification-loop/**`
- Protected scope: `packages/source-adapters/**`, `packages/design-understanding/**`, `packages/project-generator/**`, `packages/agent-environment/**`, `packages/deployment-adapters/**`, `packages/delivery-runner/**`

## Change Notes

- Required read path: `docs/architecture/verification-loop.md`
- Keep this document current when architecture, dependencies, APIs, or runtime constraints change.
