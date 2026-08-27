# Deployment Adapters

Project ID: `deployment-adapters`

Project Root: `packages/deployment-adapters`

Purpose: Expose deployment tool contracts for Vercel, Cloudflare, AWS, or self-hosted preview targets without binding agents to one provider

Stack: `typescript-package-deployment-adapters`

## Agent Boundary

- Agent: `deployment-adapters-agent`
- Write scope: `packages/deployment-adapters/**`
- Protected scope: `packages/source-adapters/**`, `packages/design-understanding/**`, `packages/project-generator/**`, `packages/agent-environment/**`, `packages/verification-loop/**`, `packages/delivery-runner/**`

## Required Reads

- `docs/architecture/deployment-adapters.md`
- `docs/architecture/delivery-pipeline.md`

## Verification

- Verification commands are not configured yet; bind an existing project or materialize a starter first.

## Dry-Run Deployment Manifest

`createDeployDryRunManifest` and `createDeploymentAdapter` expose provider-neutral deployment handoff operations without building a hosting platform.

- Records provider, mode, artifact path, build command, expected URL, verification status, screenshot path, known visual differences, and manual follow-ups.
- Supports replaceable providers through the common `deploy`, `getDeploymentUrl`, `rollback`, and `inspect` adapter operations.
- Keeps Phase 1 local-only by using `mode: "dry-run"` and `hostingPlatformBuilt: false`.
- Carries verification blockers forward when browser or screenshot evidence is not ready for handoff.

Run the package verification with:

```bash
npm test --prefix packages/deployment-adapters
```
