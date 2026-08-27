# Agent Environment Architecture

Project ID: `agent-environment`

Purpose: Provide the build/run environment for generated projects, including dependencies, environment variables, build runtime, browser runtime, and agent tools

Stack: `typescript-package-docker-playwright`

## Role In The Workspace

Document the stable architecture facts an implementation agent must read before changing `packages/agent-environment`.

## Boundaries

- Write scope: `packages/agent-environment/**`
- Protected scope: `packages/source-adapters/**`, `packages/design-understanding/**`, `packages/project-generator/**`, `packages/verification-loop/**`, `packages/deployment-adapters/**`, `packages/delivery-runner/**`

## Change Notes

- Required read path: `docs/architecture/agent-environment.md`
- Keep this document current when architecture, dependencies, APIs, or runtime constraints change.
