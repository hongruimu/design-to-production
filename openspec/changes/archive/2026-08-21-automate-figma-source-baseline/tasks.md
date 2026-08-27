## 1. Source Adapter Ingestion

- [x] 1.1 In `packages/source-adapters`, add failing tests for parsing Figma URLs and direct `fileKey + nodeId` references, and verify them with `cd packages/source-adapters && npm test`.
- [x] 1.2 Implement Figma reference parsing and verify URL, direct-input, and invalid-reference tests pass with `cd packages/source-adapters && npm test`.
- [x] 1.3 Add failing tests for injectable Figma API node-tree and PNG capture writing `figma-node-tree.json`, `figma-frame.png`, and `metadata.json`, and verify them with `cd packages/source-adapters && npm test`.
- [x] 1.4 Implement API-backed artifact capture, hashing, stable paths, optional SVG handling, and metadata schema `source-adapters.figma-source.v0`, then verify with `cd packages/source-adapters && npm test`.
- [x] 1.5 Add and satisfy tests for token redaction, missing credentials, and `manual-fallback` metadata warnings, then verify with `cd packages/source-adapters && npm test`.

## 2. Design IR Source Traceability

- [x] 2.1 In `packages/design-understanding`, add failing tests proving Design IR preserves Figma source mode, node-tree path, baseline image path, metadata path, and hashes, then verify with `cd packages/design-understanding && npm test`.
- [x] 2.2 Extend the Design IR source artifact contract while preserving existing fields, then verify with `cd packages/design-understanding && npm test`.
- [x] 2.3 Add and satisfy a manual-fallback Design IR test showing fallback evidence is not presented as API-fetched evidence, then verify with `cd packages/design-understanding && npm test`.

## 3. Baseline Visual Verification

- [x] 3.1 In `packages/verification-loop`, add package-local PNG diff dependencies and verify dependency installation or lockfile update according to the repo package workflow.
- [x] 3.2 Add failing tests for baseline/screenshot comparison passing at or below mismatch ratio `0.01`, then verify with `cd packages/verification-loop && npm test`.
- [x] 3.3 Implement PNG diff generation with baseline path, screenshot path, diff path, mismatch pixels, mismatch ratio, and max mismatch ratio in the report, then verify with `cd packages/verification-loop && npm test`.
- [x] 3.4 Add and satisfy tests for above-threshold `needs-review`, missing baseline `not-run`, missing screenshot, and comparison failure blockers, then verify with `cd packages/verification-loop && npm test`.
- [x] 3.5 Verify build, browser, screenshot, and visual diff evidence remain separate report sections with `cd packages/verification-loop && npm test`.

## 4. Deployment Handoff Propagation

- [x] 4.1 In `packages/deployment-adapters`, add failing tests proving deploy dry-run manifests include baseline, screenshot, diff, visual status, known differences, manual follow-ups, blockers, and review gate fields, then verify with `cd packages/deployment-adapters && npm test`.
- [x] 4.2 Implement visual evidence propagation in deploy dry-run manifests, then verify with `cd packages/deployment-adapters && npm test`.
- [x] 4.3 Add and satisfy tests showing visual blockers or review gates prevent ready handoff, then verify with `cd packages/deployment-adapters && npm test`.

## 5. Delivery Report Propagation

- [x] 5.1 In `packages/delivery-runner`, add failing tests proving delivery reports include source artifacts, Design IR, baseline image, generated screenshot, diff output, mismatch metrics, known differences, manual follow-ups, blockers, and review gate state, then verify with `cd packages/delivery-runner && npm test`.
- [x] 5.2 Implement visual evidence propagation into delivery reports and summaries, then verify with `cd packages/delivery-runner && npm test`.
- [x] 5.3 Add and satisfy tests showing missing, failed, or above-threshold baseline comparison prevents silent full readiness, then verify with `cd packages/delivery-runner && npm test`.

## 6. Cross-Project Validation

- [x] 6.1 Run affected package tests in order and verify all pass: `cd packages/source-adapters && npm test`, `cd ../design-understanding && npm test`, `cd ../verification-loop && npm test`, `cd ../deployment-adapters && npm test`, `cd ../delivery-runner && npm test`.
- [x] 6.2 Validate this OpenSpec change with `openspec validate automate-figma-source-baseline --strict`.
- [x] 6.3 Run Agent Fabric verification with `./node_modules/.bin/agent-fabric verify --target .` and record any drift or capability failures before requesting review.

## 7. Executable Delivery Workflow

- [x] 7.1 In `packages/project-generator`, expose or document a stable callable stage entrypoint that regenerates the generated project from Design IR without hand-written page edits, then verify with `cd packages/project-generator && npm test`.
- [x] 7.2 In `packages/agent-environment`, expose the install/build/run/browser stage data required by a workflow runner, then verify with `cd packages/agent-environment && npm test`.
- [x] 7.3 In `packages/delivery-runner`, add a failing test for a project-local workflow entrypoint that runs source ingest or reuse, Design IR generation, project generation, environment build/run planning, screenshot verification, visual diff, deploy dry-run, and delivery report wiring.
- [x] 7.4 Implement the delivery workflow entrypoint without hard-coded ad hoc Node snippets or hand-written generated page edits, then verify with `cd packages/delivery-runner && npm test`.
- [x] 7.5 Run an Experiment 01 workflow check proving the command regenerates source evidence, Design IR, generated app, verification report, deploy dry-run manifest, and delivery report from a fresh or explicitly reused artifact set.
