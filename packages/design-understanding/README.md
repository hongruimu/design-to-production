# Design Understanding

Project ID: `design-understanding`

Project Root: `packages/design-understanding`

Purpose: Normalize design source artifacts into Design IR, layout intent, component hints, and design token candidates

Stack: `typescript-package`

## Agent Boundary

- Agent: `design-understanding-agent`
- Write scope: `packages/design-understanding/**`
- Protected scope: `packages/source-adapters/**`, `packages/project-generator/**`, `packages/agent-environment/**`, `packages/verification-loop/**`, `packages/deployment-adapters/**`, `packages/delivery-runner/**`

## Required Reads

- `docs/architecture/design-ir.md`
- `docs/experiments/experiment-01.md`

## Verification

- Verification commands are not configured yet; bind an existing project or materialize a starter first.

## Design IR v0

`createDesignIrV0` normalizes preserved source artifact metadata into a source-agnostic Design IR shape for downstream generators.

- Source traceability links the upstream raw artifact path, metadata path, original source path, hash, and capture timestamp.
- Page and section records include layout intent, spacing, text, image, and button fields.
- Token candidates are grouped by colors, spacing, and typography.
- Ambiguous layout is represented explicitly with `layout.intent: "ambiguous"` and `layout.ambiguities` instead of forcing absolute positioning.

Run the package verification with:

```bash
npm test --prefix packages/design-understanding
```
