## 1. Source Selection And Experiment Definition

- [x] 1.1 Select or register the Experiment 02 source design and verify source id, source name, Figma URL or file key, node id, viewport, artifact root, generated project root, and acceptance intent are documented.
- [x] 1.2 Add Experiment 02 metadata/configuration without changing Experiment 01 artifacts and verify `npm run baseline:experiment-01` still passes.
- [x] 1.3 If no real Figma source is available, stop after placeholder registration and verify final acceptance is blocked rather than faked.
- [x] 1.4 Normalize the selected Landwind URL, file key, node id, source name, and selection state and verify inconsistent references are rejected.
- [x] 1.5 Define component-reuse expectations plus desktop/mobile responsive targets and verify reference implementation code is marked validation-only.

## 2. Workflow Entrypoint

- [x] 2.1 Add an Experiment 02 local workflow entrypoint that reuses existing delivery-runner stages and verify it writes artifacts under the Experiment 02 root.
- [x] 2.2 Verify token-backed source runs record `sourceMode: figma-api` and no-token runs are marked as fallback/non-acceptance evidence.
- [x] 2.3 Verify Experiment 02 workflow does not overwrite Experiment 01 artifacts or generated output.
- [x] 2.4 Scale long Figma frame exports and the matching browser baseline consistently so provider rendering and visual comparison use equal pixel dimensions.

## 3. First-pass Evidence And Owner Phase

- [x] 3.1 Run or simulate Experiment 02 evidence generation through the workflow entrypoint and verify Design IR, generated project, build, screenshot, diff, deploy dry-run, and delivery report paths are produced.
- [x] 3.2 Add Experiment 02 evaluation output and verify it reports owner phase, owner package, decision, evidence paths, mismatch ratio when available, blockers, and recommended next step.
- [x] 3.3 Verify maintainability guardrails reject full-page screenshot substitution, hand-edited generated business code, missing placeholders, or untraceable source artifacts for final acceptance.
- [x] 3.4 Capture configured desktop/mobile responsive screenshots and horizontal-overflow evidence in a file-based responsive report.

## 4. Comparison And Failure Taxonomy

- [x] 4.1 Add a lightweight Experiment 01 versus Experiment 02 comparison summary and verify it reports phase, source mode, coverage counts, visual status, mismatch ratio, owner package, and next step.
- [x] 4.2 Record a failure taxonomy seed from observed Experiment 02 artifacts and verify categories are evidence-backed rather than speculative.
- [x] 4.3 Verify the comparison remains file-based and does not introduce a hosted dashboard, database, or service dependency.

## 5. Validation

- [x] 5.1 Run `npm run baseline:experiment-01` and verify Experiment 01 remains passing.
- [x] 5.2 Run relevant package tests for each touched package and verify they pass.
- [x] 5.3 Run `openspec validate add-experiment-02-generalization-challenge --strict` and verify the change is valid.
- [x] 5.4 Run `./node_modules/.bin/agent-fabric verify --target .` and verify Agent Fabric configuration remains valid.
