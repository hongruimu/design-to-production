# Deployment Adapters Architecture

Project ID: `deployment-adapters`

Purpose: Expose deployment tool contracts for Vercel, Cloudflare, AWS, or self-hosted preview targets without binding agents to one provider

Stack: `typescript-package-deployment-adapters`

## Role In The Workspace

Document the stable architecture facts an implementation agent must read before changing `packages/deployment-adapters`.

## Boundaries

- Write scope: `packages/deployment-adapters/**`
- Protected scope: `packages/source-adapters/**`, `packages/design-understanding/**`, `packages/project-generator/**`, `packages/agent-environment/**`, `packages/verification-loop/**`, `packages/delivery-runner/**`

## Change Notes

- Required read path: `docs/architecture/deployment-adapters.md`
- Keep this document current when architecture, dependencies, APIs, or runtime constraints change.
