# Generated Runtime Dependency Determinism Report

## Decision

- Change: `implement-generated-runtime-dependency-determinism-policy`
- Work mode: `implementation-iteration`
- Implementation status: implemented with fresh effect evidence
- Policy seam: `packages/project-generator/src/generated-runtime-dependencies.ts`
- Output-affecting status: yes; generated `package.json` dependency declarations changed from broad semver ranges to exact versions.
- Visual Diff Hard Gate: satisfied for Experiment 01 and Experiment 02 with fresh reuse-source workflow evidence.
- Next safe state: `handoff-completion-check`.

## Issue Analysis: Workflow Manifest Mutation

Problem: Experiment workflows reintroduced broad semver drift after `project-generator` emitted deterministic dependencies.
Problem Type: `Implementation Defect`, `Evidence Gap`, `Workflow Gap`.
Affected Gate: Visual Diff Hard Gate, Generated Source Drift Gate, Baseline Sync Gate, Archive Gate.
Evidence Observed: User and local runs produced generated `package.json` files where direct dependencies were exact except `devDependencies.playwright` was rewritten to `^1.63.0`; `run-experiment-01-workflow.mjs` and `run-experiment-02-workflow.mjs` both ran `npm install playwright --save-dev` after the initial manifest-driven `npm install`.
First-Principles Impact: A generated source dependency policy cannot be deterministic if a later workflow step mutates the generated manifest outside the policy seam.
Root Cause: Playwright was treated as an ad hoc workflow install instead of a generated runtime/dev dependency owned by the package manifest policy.
Adversarial Objections: Moving Playwright into generated manifests changes generated source and lockfiles, so this is output-affecting and cannot be treated as a pure tooling cleanup. Existing accepted generated-source baselines remain stale and must not be silently replaced.
Decision: Add exact Playwright to the focused generated runtime dependency policy and remove redundant workflow `npm install playwright --save-dev` mutations.
Minimal Fix: Emit `playwright: 1.63.0` from `project-generator` and run only manifest-driven `npm install` in experiment workflows.
Durable Fix: Keep generated runtime dependency ownership centralized in `generated-runtime-dependencies.ts`; future workflow installs must not mutate generated manifests unless a separate change authorizes it.
Verification Evidence: `npm test --prefix packages/project-generator` passed; fresh Experiment 01 and Experiment 02 workflows produced generated manifests with no `^` or `~` dependency ranges and visual diff checks passed.
Allowed Claims: The scoped generated runtime dependency policy includes Playwright and prevents broad semver ranges in generated manifests for covered dependencies; visual safety passed for the fresh candidate runs.
Forbidden Claims: No accepted baseline replacement, no stable mismatch reduction, no Font Metrics promotion, no global generator improvement, and no claim that all generated-source drift is resolved.

## Implemented Behavior

Generated project package manifests now use a focused deterministic dependency policy instead of inline semver ranges in `index.ts`, and experiment workflows no longer mutate generated `package.json` by installing Playwright separately.

Deterministic runtime dependency versions:

| Dependency | Version |
| --- | --- |
| `@fontsource/inter` | `5.3.0` |
| `next` | `15.5.25` |
| `react` | `19.2.8` |
| `react-dom` | `19.2.8` |
| `@types/node` | `22.20.1` |
| `@types/react` | `19.2.18` |
| `@types/react-dom` | `19.2.5` |
| `playwright` | `1.63.0` |
| `typescript` | `5.9.3` |

The chosen versions match installed versions observed in existing dependency evidence and current workflow installs, so the direct dependency policy no longer emits broad ranges such as `^15.0.0`, `^19.0.0`, `^5.3.0`, or `^1.63.0`.

## Files Changed

| File | Purpose |
| --- | --- |
| `packages/project-generator/src/generated-runtime-dependencies.ts` | New focused module for generated runtime dependency policy, including exact Playwright. |
| `packages/project-generator/src/index.ts` | Calls the dependency policy from `createPackageJson` instead of inlining ranges. |
| `packages/project-generator/test/nextjs-generator.test.ts` | Verifies exact dependency versions and rejects broad `^`/`~` ranges in generated manifests. |
| `run-experiment-01-workflow.mjs` | Removes redundant Playwright install that mutated generated manifests after generation. |
| `run-experiment-02-workflow.mjs` | Removes redundant Playwright install that mutated generated manifests after generation. |

## TDD Evidence

- RED: `npm test --prefix packages/project-generator` failed after the test expected `devDependencies.playwright` version `1.63.0` while production did not emit Playwright from the generator policy.
- GREEN: after adding Playwright to the focused dependency policy module, `npm test --prefix packages/project-generator` passed with 39/39 tests.

## Generated Output Evidence

Fresh generated manifests observed:

| Experiment | Run ID | Generated manifest status |
| --- | --- | --- |
| Experiment 01 | `dependency-determinism-exp01-fixed2` | Generated `package.json` contains exact versions for Next, React, Fontsource, TypeScript, types packages, and Playwright; no `^` or `~` ranges. |
| Experiment 02 | `dependency-determinism-exp02-fixed` | Generated `package.json` contains exact versions for Next, React, Fontsource, TypeScript, types packages, and Playwright; no `^` or `~` ranges. |

Generated manifests:

- Experiment 01: `examples/experiment-01-cruip-simple-light/artifacts/candidates/dependency-determinism-exp01-fixed2/generated/cruip-simple-light/package.json`
- Experiment 02: `examples/experiment-02-generalization-challenge/artifacts/candidates/dependency-determinism-exp02-fixed/generated/app/package.json`

## Visual Diff Hard Gate Status

- Required: yes
- Status: passed
- Experiment 01 command: `EXPERIMENT_01_RUN_ID=dependency-determinism-exp01-fixed2 npm run workflow:experiment-01:reuse-source`
- Experiment 01 timestamp: `2026-09-06T11:04:06.893Z`
- Experiment 01 browser render: passed on `http://127.0.0.1:3101/`
- Experiment 01 generated screenshot: `examples/experiment-01-cruip-simple-light/artifacts/candidates/dependency-determinism-exp01-fixed2/artifacts/screenshots/home-workflow.png`
- Experiment 01 visual diff: `examples/experiment-01-cruip-simple-light/artifacts/candidates/dependency-determinism-exp01-fixed2/artifacts/diff/home-workflow.png`
- Experiment 01 viewport: `1440x4083`, device scale factor `1`
- Experiment 01 mismatch: `0.008882187661577817 <= 0.01`
- Experiment 02 command: `EXPERIMENT_02_RUN_ID=dependency-determinism-exp02-fixed npm run workflow:experiment-02:reuse-source`
- Experiment 02 timestamp: `2026-09-06T11:03:03.726Z`
- Experiment 02 browser render: passed on `http://127.0.0.1:3202/`
- Experiment 02 generated screenshot: `examples/experiment-02-generalization-challenge/artifacts/candidates/dependency-determinism-exp02-fixed/artifacts/screenshots/home-workflow.png`
- Experiment 02 visual diff: `examples/experiment-02-generalization-challenge/artifacts/candidates/dependency-determinism-exp02-fixed/artifacts/diff/home-workflow.png`
- Experiment 02 viewport: `1440x5344`, render scale/device scale factor `0.5`
- Experiment 02 mismatch: `0.009114063539587491 <= 0.01`

## Generated Source Gate Note

Both fresh workflows exited with code `1` because the candidate baseline-comparison gate still fails at `generated-source`. That failure is expected for this implementation change and is not evidence of visual failure:

- Experiment 01 visual check passed, but generated-source drift remains because accepted generated-source baselines have not been synchronized with current generator output.
- Experiment 02 visual check passed, but generated-source drift remains for the same reason.
- This change intentionally does not update accepted baselines or accepted generated-source evidence.
- A later `baseline-sync` work mode must decide whether and how to replace accepted generated-source baselines.

## Claim Boundary

### Allowed

- A deterministic generated runtime dependency policy seam has been implemented in `project-generator`.
- Generated package manifests no longer emit broad semver ranges for scoped generated runtime dependencies covered by tests.
- Experiment workflows no longer mutate generated manifests by installing Playwright separately.
- Fresh Experiment 01 and Experiment 02 browser visual checks pass within the existing mismatch thresholds.

### Forbidden

- Accepted baseline replacement.
- Font Metrics promotion.
- Stable mismatch reduction.
- Visual improvement.
- Full lockfile drift authorization.
- Global `project-generator` improvement.
- Claiming all generated-source drift is resolved.
