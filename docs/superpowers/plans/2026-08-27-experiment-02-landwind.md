# Experiment 02 Landwind Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Reframe Experiment 02 around the Landwind Figma source to validate component reuse and desktop/mobile responsive behavior without using Landwind's existing implementation as generation input.

**Architecture:** Keep `packages/delivery-runner` as the only implementation boundary. Extend the Experiment 02 definition and preflight so source identity is internally consistent, exploratory token-backed runs can proceed before final viewport confirmation, and responsive targets produce isolated screenshot/report paths while the primary desktop frame remains the visual-diff baseline.

**Tech Stack:** TypeScript, Node.js 24 test runner, Figma REST API through `source-adapters`, Playwright, OpenSpec.

**Spec:** `openspec/changes/add-experiment-02-generalization-challenge/design.md`

## Global Constraints

- Keep implementation changes inside `packages/delivery-runner/**`; root scripts, docs, OpenSpec artifacts, and example metadata may be updated as orchestration inputs.
- Do not modify protected package implementations.
- Do not use the existing Landwind HTML/Tailwind repository as generation input.
- Do not expose or persist `FIGMA_ACCESS_TOKEN`.
- Keep `npm run baseline:experiment-01` passing.

---

### Task 1: Align Experiment Definition

**Files:**
- Modify: `docs/requirements/experiment-02-generalization-challenge.md`
- Modify: `openspec/changes/add-experiment-02-generalization-challenge/proposal.md`
- Modify: `openspec/changes/add-experiment-02-generalization-challenge/design.md`
- Modify: `openspec/changes/add-experiment-02-generalization-challenge/specs/experiment-02-generalization-challenge/spec.md`
- Modify: `openspec/changes/add-experiment-02-generalization-challenge/tasks.md`
- Modify: `examples/experiment-02-generalization-challenge/experiment.json`
- Modify: `examples/experiment-02-generalization-challenge/README.md`

**Interfaces:**
- Consumes: Approved Simple Light → Landwind → Synkra experiment sequence.
- Produces: Landwind source identity, component challenge metadata, desktop/mobile viewport definitions, and source-code reference restrictions.

- [ ] Update the requirement and OpenSpec artifacts to name Landwind and define component/responsive acceptance.
- [ ] Correct the selected Figma node to match the URL and record the source as selected.
- [ ] Keep viewport confirmation and token-backed evidence explicitly pending.
- [ ] Run `openspec validate add-experiment-02-generalization-challenge --strict`.

### Task 2: Validate Source Consistency

**Files:**
- Modify: `packages/delivery-runner/test/experiment-02-generalization.test.ts`
- Modify: `packages/delivery-runner/src/experiment-02-generalization.ts`

**Interfaces:**
- Consumes: `Experiment02Definition.source`.
- Produces: Preflight rejection for mismatched URL/file key/node ID and separate execution versus final-acceptance blockers.

- [ ] Add failing tests for mismatched URL/file key/node ID.
- [ ] Add a failing test proving token-backed exploratory runs can proceed with unconfirmed viewport while final acceptance stays blocked.
- [ ] Run the focused tests and confirm the expected failures.
- [ ] Implement source-reference consistency and acceptance-only viewport blockers.
- [ ] Run the focused tests and confirm they pass.

### Task 3: Add Responsive Evidence Targets

**Files:**
- Modify: `packages/delivery-runner/test/experiment-02-generalization.test.ts`
- Modify: `packages/delivery-runner/src/experiment-02-generalization.ts`
- Modify: `run-experiment-02-workflow.mjs`

**Interfaces:**
- Consumes: `Experiment02Definition.responsiveViewports`.
- Produces: `createExperiment02ResponsivePlan()` and `artifacts/responsive/report.json` containing screenshot paths and horizontal-overflow evidence.

- [ ] Add failing tests for desktop/mobile target paths and validation.
- [ ] Run the focused tests and confirm the expected failures.
- [ ] Implement the responsive target planner and report writer.
- [ ] Capture configured responsive screenshots during token-backed workflow runs.
- [ ] Run focused and package tests.

### Task 4: Document Operator Workflow

**Files:**
- Modify: `examples/experiment-02-generalization-challenge/README.md`
- Modify: `openspec/changes/add-experiment-02-generalization-challenge/evidence/slice-1-source-registration.md`
- Modify: `openspec/changes/add-experiment-02-generalization-challenge/evidence/slice-2-workflow-entrypoint.md`

**Interfaces:**
- Consumes: Token-backed root workflow command.
- Produces: Secret-safe operator instructions and clear expected artifacts/blockers.

- [ ] Document the no-token preflight command.
- [ ] Document the operator-run token command without requesting the token in chat.
- [ ] Record which evidence remains blocked until the operator runs it.

### Task 5: Verify And Hand Off

**Files:**
- Modify: `openspec/changes/add-experiment-02-generalization-challenge/tasks.md`

**Interfaces:**
- Consumes: All implementation and documentation changes.
- Produces: Fresh local verification and a token-backed command for the operator.

- [ ] Run `npm --prefix packages/delivery-runner test`.
- [ ] Run `npm run baseline:experiment-01`.
- [ ] Run `openspec validate add-experiment-02-generalization-challenge --strict`.
- [ ] Run `./node_modules/.bin/agent-fabric verify --target .`.
- [ ] Run the no-token Experiment 02 preflight and confirm it blocks without leaking secrets.
- [ ] Provide the exact token-backed workflow command for the operator.

### Task 6: Recover Long-frame Figma Rendering

**Files:**
- Modify: `packages/source-adapters/src/index.ts`
- Modify: `packages/source-adapters/test/preserve-source-artifact.test.ts`
- Modify: `packages/delivery-runner/src/experiment-02-generalization.ts`
- Modify: `packages/delivery-runner/test/experiment-02-generalization.test.ts`
- Modify: `run-experiment-02-workflow.mjs`

**Interfaces:**
- Consumes: Figma node bounds from the API node-tree response.
- Produces: Source metadata `figma.renderScale` and a browser screenshot using the same device scale factor.

- [x] Reproduce the Landwind full-frame render failure boundary from captured node-tree evidence.
- [x] Add a failing test for long-frame render scaling.
- [x] Select a power-of-two scale that keeps the longest dimension within 4096 pixels.
- [x] Record the render scale in provider-backed source metadata.
- [x] Reuse the scale for the primary browser screenshot.
- [x] Run source-adapters and delivery-runner tests.
