# Tasks: Experiment 01: Cruip Simple Light Design To Production

Requirement: `REQ-EXP01-CRUIP`

## Implementation

- [x] source-adapters: read required context for Experiment 01: Cruip Simple Light Design To Production.
- [x] source-adapters: implement changes for Experiment 01: Cruip Simple Light Design To Production.
- [x] design-understanding: read required context for Experiment 01: Cruip Simple Light Design To Production.
- [x] design-understanding: implement changes for Experiment 01: Cruip Simple Light Design To Production.
- [x] project-generator: read required context for Experiment 01: Cruip Simple Light Design To Production.
- [x] project-generator: implement changes for Experiment 01: Cruip Simple Light Design To Production.
- [x] agent-environment: read required context for Experiment 01: Cruip Simple Light Design To Production.
- [x] agent-environment: implement changes for Experiment 01: Cruip Simple Light Design To Production.
- [x] verification-loop: read required context for Experiment 01: Cruip Simple Light Design To Production.
- [x] verification-loop: implement changes for Experiment 01: Cruip Simple Light Design To Production.
- [x] deployment-adapters: read required context for Experiment 01: Cruip Simple Light Design To Production.
- [x] deployment-adapters: implement changes for Experiment 01: Cruip Simple Light Design To Production.
- [x] delivery-runner: read required context for Experiment 01: Cruip Simple Light Design To Production.
- [x] delivery-runner: implement changes for Experiment 01: Cruip Simple Light Design To Production.

## Acceptance Criteria

- [x] `AC-001`: The source artifact is preserved with stable metadata and traceable file paths.
- [x] `AC-002`: The Design IR v0 includes page, section, text, image, button, layout, spacing, and token fields.
- [x] `AC-003`: A generated Next.js project can run npm run build successfully.
- [x] `AC-004`: Playwright can render the generated page and capture a screenshot.
- [x] `AC-005`: The verification report records screenshot paths, known visual differences, and manual follow-up items.
- [x] `AC-006`: The deploy dry-run manifest records provider, mode, artifact path, build command, and expected URL fields.
- [x] `AC-007`: The delivery report links source artifact, Design IR, generated project path, build evidence, browser evidence, and deployment handoff.
- [x] `AC-008`: The workflow does not require building a custom hosting platform.

## Evidence

- source-adapters / AC-001 slice: `npm test --prefix packages/source-adapters` — 2 tests passed; verifies raw artifact copy, stable metadata paths, size, SHA-256 hash, captured timestamp, and unsafe source id rejection.
- design-understanding / AC-002 slice: `npm test --prefix packages/design-understanding` — 2 tests passed; verifies Design IR v0 page, section, text, image, button, layout, spacing, token fields, source artifact traceability, and explicit ambiguous layout recording.
- project-generator / AC-003 generator slice: `npm test --prefix packages/project-generator` — 2 tests passed; verifies Design IR v0 generates a maintainable Next.js App Router file set with `next build` script, semantic page structure, CSS tokens, image alt text, button content, and safe materialization under the output directory.
- agent-environment / AC-003 environment slice: `npm test --prefix packages/agent-environment` — 3 tests passed; verifies explicit install/build/run/browser availability, Docker isolation defaults, Node.js runtime requirement, generated project package inspection, environment report writing, and missing-script issues.
- verification-loop / AC-004 and AC-005 report slice: `npm test --prefix packages/verification-loop` — 4 tests passed; verifies Playwright check planning from environment evidence, separate build/render/screenshot/visual-diff report fields, screenshot paths, known visual differences, manual follow-up items, and deployment handoff blocking when browser evidence is missing.
- deployment-adapters / AC-006 and AC-008 dry-run slice: `npm test --prefix packages/deployment-adapters` — 4 tests passed; verifies provider-neutral deploy dry-run manifest fields, artifact path, build command, expected URL, verification handoff status, deploy/getDeploymentUrl/rollback/inspect operations, blocker propagation, and no custom hosting platform creation.
- delivery-runner / AC-007 report slice: `npm test --prefix packages/delivery-runner` — 3 tests passed; verifies delivery report links source artifact, Design IR, generated project path, environment report, build evidence, browser/screenshot evidence, visual review notes, deployment handoff, and accessible preview URL while preserving blockers for incomplete evidence.
- E2E acceptance / AC-001..AC-008: generated a disposable workflow at `examples/experiment-01-cruip-simple-light`; ran `npm install`, `npm run build`, served the generated Next.js app on `127.0.0.1:3100`, captured a Playwright Chromium screenshot, and produced final reports. Evidence: build log `examples/experiment-01-cruip-simple-light/artifacts/build.log`; screenshot `examples/experiment-01-cruip-simple-light/artifacts/screenshots/home.png`; verification report `examples/experiment-01-cruip-simple-light/artifacts/verification-report.json`; deploy dry-run manifest `examples/experiment-01-cruip-simple-light/artifacts/deploy-dry-run.json`; delivery report `examples/experiment-01-cruip-simple-light/artifacts/delivery-report.json`.
- Workflow validation: `openspec validate --all` — 3 passed, 0 failed.
- Runtime drift validation: `npx --no-install agent-fabric generate --runtime all --target . --check` — all generated runtime files reported `OK`.
- Agent workflow validation: `AGENT_FABRIC_BIN=./node_modules/.bin/agent-fabric tools/agent-workflow-verify.sh` — workflow sources and generated runtime files reported `OK`.
