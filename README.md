# Design To Production

Agent delivery workspace for turning design sources into generated code, verified runtime output, deployment handoff, and an accessible website.

## Requirements

- Node.js `>=24.0.0`
- Use `nvm use` from this directory; `.nvmrc` pins the workspace to Node.js 24.
- Provision local Codex workflow capabilities from this directory before starting feature work:

```bash
node --no-warnings --experimental-strip-types ../agent-fabric/src/cli.ts capabilities provision --target . --runtime codex
node --no-warnings --experimental-strip-types ../agent-fabric/src/cli.ts verify --target . --runtime codex
```

## Experiment Evidence

See `docs/experiments/experiment-evidence-operations.md` for archive checks, cached-source regeneration, provider refresh, explicit baseline updates, and clean-checkout verification.
