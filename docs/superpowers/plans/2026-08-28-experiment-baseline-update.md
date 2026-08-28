# Experiment Baseline Update Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add an explicit, auditable, transactional baseline-update operation for passing Experiment 01 and Experiment 02 candidate runs.

**Architecture:** Candidate creation records actual gates and a complete provider-source artifact inventory. A separate baseline-update operation validates the candidate, builds a proposed accepted manifest, stages a complete accepted root with previous-manifest history, verifies the staged snapshot, and atomically swaps it into place without provider access.

**Tech Stack:** TypeScript on Node.js 24, Node built-in test runner, JSON manifests, SHA-256 integrity checks, repository-root `.mjs` command wrappers.

**Spec:** `openspec/changes/add-experiment-evidence-regression-foundation/design.md`

## Global Constraints

- Keep all new `packages/delivery-runner` TypeScript behavior in focused modules; `src/index.ts` may only re-export public contracts.
- Do not modify generated business page code.
- Do not access Figma or read `FIGMA_ACCESS_TOKEN` during baseline update.
- Do not mutate accepted evidence from archive-check, cached-source, or provider-refresh modes.
- Require a non-empty update reason and a passing candidate before accepted writes.
- Preserve the previous accepted manifests and append old/new identities and gates to update history.
- Use regular Git paths for accepted evidence and keep caches, dependencies, and temporary files excluded.
- Do not create commits or branches.

---

### Task 1: Candidate Gate Snapshot

**Files:**
- Create: `packages/delivery-runner/src/experiment-candidate-gates.ts`
- Modify: `packages/delivery-runner/src/experiment-candidate-result.ts`
- Test: `packages/delivery-runner/test/experiment-candidate-gates.test.ts`
- Test: `packages/delivery-runner/test/experiment-candidate-result.test.ts`

**Interfaces:**
- Consumes: Candidate delivery, verification, responsive, and evaluation reports.
- Produces: `projectExperimentCandidateGates(...) => ExperimentCoverageGates` and `candidateGates` on newly written comparison reports.

- [ ] Write tests requiring actual section, text, asset, responsive, maintainability, visual, and terminal-decision values in the candidate comparison report.
- [ ] Run the focused tests and confirm failure because candidate gate projection does not exist.
- [ ] Implement the focused projection module and add the snapshot to comparison output.
- [ ] Run the focused tests and confirm they pass.

### Task 2: Complete Provider Source Inventory

**Files:**
- Create: `packages/delivery-runner/src/experiment-provider-source-artifacts.ts`
- Modify: `run-experiment-01-workflow.mjs`
- Modify: `run-experiment-02-workflow.mjs`
- Test: `packages/delivery-runner/test/experiment-provider-source-artifacts.test.ts`
- Test: `packages/delivery-runner/test/experiment-provider-refresh-result.test.ts`

**Interfaces:**
- Consumes: Portable Figma source metadata and the candidate root.
- Produces: Candidate file entries for node tree, baseline image, optional SVG, and every successfully exported node asset.

- [ ] Write tests requiring all provider source artifacts to be inside the candidate root and rejecting missing, escaped, or hash-inconsistent references.
- [ ] Run the focused tests and confirm failure because provider source artifacts are not collected.
- [ ] Implement provider-source collection and add the resulting entries only to provider-refresh candidate manifests.
- [ ] Run the focused tests and confirm they pass.

### Task 3: Baseline Update Policy And Manifest

**Files:**
- Create: `packages/delivery-runner/src/experiment-baseline-update-operation.ts`
- Create: `packages/delivery-runner/src/experiment-baseline-update-manifest.ts`
- Modify: `packages/delivery-runner/src/experiment-evidence-types.ts`
- Modify: `packages/delivery-runner/src/experiment-evidence-contract.ts`
- Test: `packages/delivery-runner/test/experiment-baseline-update-operation.test.ts`
- Test: `packages/delivery-runner/test/experiment-baseline-update-manifest.test.ts`

**Interfaces:**
- Consumes: Current accepted manifest, candidate run manifest, candidate comparison, update reason, and previous manifest bytes.
- Produces: Validated `baseline-update` operation metadata and a proposed baseline manifest with appended update history.

- [ ] Write tests rejecting empty reasons, failed candidates, unsupported run modes, mismatched identities, missing candidate gates, and unsafe artifact mappings.
- [ ] Run the focused tests and confirm failure because the baseline-update contracts do not exist.
- [ ] Implement the operation and manifest builders, including previous manifest hash and history locator validation.
- [ ] Run the focused tests and confirm they pass.

### Task 4: Transactional Accepted Snapshot Update

**Files:**
- Create: `packages/delivery-runner/src/experiment-baseline-update-files.ts`
- Create: `packages/delivery-runner/src/experiment-baseline-update.ts`
- Test: `packages/delivery-runner/test/experiment-baseline-update-files.test.ts`
- Test: `packages/delivery-runner/test/experiment-baseline-update.test.ts`

**Interfaces:**
- Consumes: Validated update operation, current accepted root, candidate root, and proposed manifest.
- Produces: A fully verified accepted snapshot plus immutable previous-manifest history, or no accepted-root change on failure.

- [ ] Write tests for staging, provider artifact replacement, unchanged-source reuse, history preservation, secret rejection, path escape rejection, and rollback after an injected swap failure.
- [ ] Run the focused tests and confirm failure because transactional update behavior does not exist.
- [ ] Implement staged file materialization, staged archive validation, atomic root replacement, and rollback.
- [ ] Run the focused tests and confirm they pass.

### Task 5: Explicit Operator Commands

**Files:**
- Create: `packages/delivery-runner/src/experiment-baseline-update-command.ts`
- Create: `run-experiment-baseline-update.mjs`
- Modify: `packages/delivery-runner/src/index.ts`
- Modify: `package.json`
- Test: `packages/delivery-runner/test/experiment-baseline-update-command.test.ts`

**Interfaces:**
- Consumes: Experiment identifier, candidate run id, and update reason supplied at runtime.
- Produces: Separate Experiment 01 and Experiment 02 baseline-update commands with structured, credential-free output.

- [ ] Write tests requiring explicit reason and candidate id, rejecting candidate-root escapes, and proving existing modes cannot invoke accepted writes.
- [ ] Run the focused tests and confirm failure because the commands do not exist.
- [ ] Implement the command adapter, root wrapper, package scripts, and export-only `index.ts` changes.
- [ ] Run the focused tests and confirm they pass.

### Task 6: Verification And OpenSpec Evidence

**Files:**
- Create: `openspec/changes/add-experiment-evidence-regression-foundation/task-6.5-baseline-update-evidence.md`
- Modify: `openspec/changes/add-experiment-evidence-regression-foundation/tasks.md`

**Interfaces:**
- Consumes: Focused test results, full package tests, baseline results, and validation results.
- Produces: Reviewable task evidence and the completed `6.5` checkbox only if every specified behavior passes.

- [ ] Run all new focused tests and the complete `packages/delivery-runner` test suite.
- [ ] Run `npm run baseline:all` and verify accepted evidence remains unchanged during normal checks.
- [ ] Run `openspec validate add-experiment-evidence-regression-foundation --strict`, `./node_modules/.bin/agent-fabric verify --target .`, and `git diff --check`.
- [ ] Record exact results and mark task `6.5` complete only when the full gate passes.
