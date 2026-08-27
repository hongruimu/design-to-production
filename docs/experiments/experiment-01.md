# Delivery Runner Architecture

Project ID: `delivery-runner`

Purpose: Orchestrate source ingest, design understanding, project generation, agent environment execution, verification, deployment, and accessible website reporting

Stack: `typescript-package-cli`

## Role In The Workspace

Document the stable architecture facts an implementation agent must read before changing `packages/delivery-runner`.

## Boundaries

- Write scope: `packages/delivery-runner/**`
- Protected scope: `packages/source-adapters/**`, `packages/design-understanding/**`, `packages/project-generator/**`, `packages/agent-environment/**`, `packages/verification-loop/**`, `packages/deployment-adapters/**`

## Change Notes

- Required read path: `docs/experiments/experiment-01.md`
- Keep this document current when architecture, dependencies, APIs, or runtime constraints change.
