# Experiment 02 Accepted Baseline Evaluator Plan

**Goal:** Add an offline Experiment 02 evaluator that verifies accepted archive evidence and every Landwind quality gate without changing accepted measurements.

**Architecture:** Keep shared manifest/archive loading in `experiment-baseline-runtime.ts`. Add Experiment 02-specific report parsing and phase evaluation in a new `experiment-02-baseline.ts` module. Persist maintainability expectations in the v1 manifest so the evaluator compares accepted evidence to data rather than hard-coded policy constants.

**Tech Stack:** TypeScript, Node.js test runner, OpenSpec CLI.

## Task 1: Define failing evaluator tests

**Files:**
- Create: `packages/delivery-runner/test/experiment-02-baseline.test.ts`

1. Build a portable temporary archive fixture with matching run/source identity.
2. Assert the accepted fixture passes and preserves `0.009114063539587491` against `0.01`.
3. Add one focused mutation for source, sections, text, assets, desktop semantics, mobile semantics, maintainability, visual metrics, and terminal decision.
4. Run `node --test --experimental-strip-types test/experiment-02-baseline.test.ts` and confirm RED because the evaluator module does not exist.

## Task 2: Extend the manifest gate contract

**Files:**
- Modify: `packages/delivery-runner/src/experiment-evidence-types.ts`
- Modify: `packages/delivery-runner/src/experiment-evidence-contract.ts`
- Modify: `packages/delivery-runner/src/experiment-evidence-migration.ts`
- Modify: `packages/delivery-runner/test/experiment-evidence-contract.test.ts`
- Modify: `packages/delivery-runner/test/experiment-evidence-candidate.test.ts`

1. Add maintainability gate fields to `ExperimentCoverageGates`.
2. Validate gate values as part of baseline construction.
3. Project Experiment 02 v0 evaluation maintainability into candidate v1 gates.
4. Run focused contract and migration tests.

## Task 3: Implement Experiment 02 evaluation

**Files:**
- Create: `packages/delivery-runner/src/experiment-02-baseline.ts`

1. Load the v1 manifest through the shared baseline runtime.
2. Stop at archive integrity failure before quality evaluation.
3. Read manifest-declared evaluation, responsive, and delivery evidence.
4. Evaluate source, coverage, viewport semantics, maintainability, visual, and terminal phases in order.
5. Return structured phase failures without writing evidence or invoking provider APIs.
6. Run the focused evaluator test until GREEN.

## Task 4: Persist the accepted maintainability baseline

**Files:**
- Modify: `examples/experiment-02-generalization-challenge/evidence/accepted/baseline-manifest.json`

1. Add the four accepted maintainability values from `reports/evaluation.json`.
2. Preserve all existing source, coverage, responsive, visual, and acceptance values.
3. Confirm accepted artifacts and hashes remain unchanged.

## Task 5: Verify and close task 5.2

**Files:**
- Modify: `openspec/changes/add-experiment-evidence-regression-foundation/tasks.md`

1. Run `npm --prefix packages/delivery-runner test`.
2. Run `openspec validate add-experiment-evidence-regression-foundation --strict`.
3. Run `git diff --check`.
4. Mark OpenSpec task `5.2` complete only after all checks pass.
