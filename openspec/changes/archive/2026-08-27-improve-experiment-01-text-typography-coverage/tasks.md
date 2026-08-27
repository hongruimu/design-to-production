## 1. Evidence Inspection

- [x] 1.1 Inspect the current daily runner evaluation and list the 25 unmapped text node ids with nearby source-node context.
- [x] 1.2 Classify each node as semantic, duplicate, hidden, decorative, asset-rendered, or ambiguous.

## 2. Design IR Coverage Tests

- [x] 2.1 Add failing `packages/design-understanding` tests for preserving/accounting source-backed text nodes.
- [x] 2.2 Add tests for ignored/decorative text accounting if nodes should not become semantic content.

## 3. Design IR Implementation

- [x] 3.1 Update `packages/design-understanding` text coverage logic to map or explicitly account for the investigated nodes.
- [x] 3.2 Preserve typography intent needed by downstream generation without coupling Design IR to Next.js.

## 4. Evidence Refresh

- [x] 4.1 Regenerate or refresh Experiment 01 artifacts through the workflow/stage entrypoint, not by hand-editing generated business page code.
- [x] 4.2 Run `node --experimental-strip-types ./run-experiment-01-daily-runner.mjs` and record the updated owner phase, decision, and mismatch ratio.

## 5. Final Validation

- [x] 5.1 Run relevant `packages/design-understanding` tests.
- [x] 5.2 Run relevant `packages/delivery-runner` daily runner tests or syntax checks if reporting changes.
- [x] 5.3 Run `openspec validate improve-experiment-01-text-typography-coverage --strict`.
- [x] 5.4 Run `./node_modules/.bin/agent-fabric verify --target .`.
