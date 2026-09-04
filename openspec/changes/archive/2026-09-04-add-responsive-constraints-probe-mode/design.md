# Design: add-responsive-constraints-probe-mode

## Context

The first governed capability discovery probe batch needs comparable evidence across Typography, Layout Stack, and Responsive Constraints. Typography and Layout Stack have deterministic probe modes and visual/source evidence. Responsive Constraints still fails closed as `unsupported-intervention-mode`, so the batch cannot complete full ranking without either adding Responsive evidence or explicitly narrowing scope.

## Five-Step Loop

### Characterize

- Current blocker: `responsive-constraints-probe` is unsupported and has no visual/source evidence.
- Existing evidence: Typography and Layout Stack have passed governed probe reports and Visual Diff Hard Gate evidence.
- Candidate category: Responsive constraints, breakpoints, and container behavior.
- High-impact unknowns: whether a responsive-only intervention can be isolated without broad layout, typography, asset, dependency, or semantic drift.

### Select

- Selected slice: one deterministic `responsive-constraints-probe` intervention mode.
- Rejected alternatives:
  - implement Responsive Constraints directly in `packages/project-generator/**`, because this would bypass candidate ranking;
  - select from two candidates only, because it weakens the original three-candidate probe batch unless explicitly rescoped;
  - broad CSS/page rewrites, because they make capability attribution unclassifiable.

### Contract

The runner must:

- recognize `responsive-constraints-probe` as a supported mode;
- edit only files inside the manifest `generatedProjectRoot`;
- reject missing or unsafe targets before visual evidence runs;
- classify applied responsive-only drift as `expected-capability-drift`;
- classify blocked, unsafe, or broad drift as `unclassified` with blockers;
- preserve unsupported-mode behavior for any undeclared mode;
- write report fields for intervention, changed files, source diff classification, visual diff, allowed claims, forbidden claims, and blockers.

The batch must:

- consume Responsive probe evidence only as candidate-ranking evidence;
- reject overclaims about selection, promotion, baseline replacement, default generator improvement, or stable mismatch reduction;
- remain blocked if Responsive evidence is missing, unclassified, or lacks visual diff evidence.

### Compile

Implementation should live in focused delivery-runner modules rather than growing `index.ts`:

- add a focused responsive intervention module if implementation is needed;
- update governed probe runner dispatch in a minimal way;
- update tests near existing governed probe runner tests;
- update GSD verification and probe-batch evidence after execution.

### Prove

Required proof:

- targeted tests for success and fail-closed behavior;
- full delivery-runner tests if shared runner behavior changes;
- `npm run probe:governed` on the Responsive manifest;
- Visual Diff Hard Gate evidence with target and generated screenshots, visual report, threshold, viewport, command, timestamp, result, and blockers;
- OpenSpec validation, Agent Fabric doctor/generate checks, and `git diff --check`.

## Issue Analysis

Problem: Responsive Constraints lacks comparable evidence while Typography and Layout have governed evidence.
Problem Type: Evidence Gap, Capability Effect Attribution, Gate Bypass Risk.
Affected Gate: Visual Diff Hard Gate, source diff classification, candidate ranking, future implementation selection, promotion.
Evidence Observed: active batch report records Responsive as `unsupported-intervention-mode`, `unclassified`, and without visual diff evidence.
First-Principles Impact: ranking requires evidence that isolates a candidate capability's effect; unsupported mode is a safe blocker, not evidence.
Root Cause: the runner intentionally supports only previously implemented candidate modes.
Adversarial Objections: adding a probe mode may bias toward an artificial CSS trick; requiring a third candidate may delay selection; using Experiment 02 may introduce unrelated responsive differences.
Decision: add the smallest deterministic Responsive probe mode, keep claims candidate-only, and require visual/source evidence before ranking.
Minimal Fix: implement one bounded runner intervention and run its manifest.
Durable Fix: keep future candidate discovery behind governed manifests, source-drift classification, and Visual Diff Hard Gate.
Verification Evidence: targeted tests, full delivery-runner tests, Responsive probe report, source diff report, visual diff report, handoff completion checks.
Allowed Claims: Responsive probe evidence collected when proof exists.
Forbidden Claims: Responsive selected, promoted, stable, baseline replacing, or default generator improving.

## Architecture Drift Check

- No `packages/project-generator/**` default behavior change is allowed.
- No accepted evidence or promoted spec update is allowed during implementation.
- Main architecture docs should not change unless a durable methodology changes; this follow-up is expected to stay within existing governed probe architecture.
- The active probe batch should be updated with Responsive evidence after execution, but not with a capability selection unless a separate decision supports it.
