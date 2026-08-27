# Delivery Runner

Project ID: `delivery-runner`

Project Root: `packages/delivery-runner`

Purpose: Orchestrate source ingest, design understanding, project generation, agent environment execution, verification, deployment, and accessible website reporting

Stack: `typescript-package-cli`

## Agent Boundary

- Agent: `delivery-runner-agent`
- Write scope: `packages/delivery-runner/**`
- Protected scope: `packages/source-adapters/**`, `packages/design-understanding/**`, `packages/project-generator/**`, `packages/agent-environment/**`, `packages/verification-loop/**`, `packages/deployment-adapters/**`

## Required Reads

- `docs/architecture/delivery-pipeline.md`
- `docs/experiments/experiment-01.md`

## Verification

- Verification commands are not configured yet; bind an existing project or materialize a starter first.

## Delivery Report

`createDeliveryReport` links each preserved step artifact into a final delivery handoff for review.

- Links source artifact metadata, Design IR, generated project path, environment report, build evidence, browser evidence, screenshot evidence, visual review notes, and deployment dry-run handoff.
- Represents the delivery endpoint as an accessible preview URL when deployment handoff provides one.
- Preserves blockers when build, browser render, screenshot, or deployment URL evidence is incomplete.
- Writes a durable JSON report so failed deliveries can be debugged and retried from preserved artifacts.

Run the package verification with:

```bash
npm test --prefix packages/delivery-runner
```
