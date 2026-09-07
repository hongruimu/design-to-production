# Design: add-font-metrics-only-baseline-candidate-replay-seam

## Overview

This change adds the missing implementation seam needed to produce clean Font Metrics-only baseline-sync candidates after dependency determinism. The seam must be explicit, candidate-scoped, and deterministic. It must not alter normal generator behavior, accepted baselines, or promotion state.

## Five-Step Loop

### 1. Characterize

- Current behavior, evidence, or baseline: current deterministic replay includes later generator capabilities; Experiment 02 output contains Layout Stack semantic drift, while old Font Metrics candidates have broad dependency ranges.
- Problem boundary: candidate generation needs an explicit way to include Font Metrics and exact dependencies while excluding unrelated later capabilities.
- Known unknowns or `unclassified` items: exact implementation seam shape should be discovered during execution; any unexpected source or visual drift must be classified or split.

### 2. Select

- Selected smallest safe slice: add a candidate-scoped replay option/seam for Font Metrics-only output and wire it only where candidate evidence generation needs it.
- Alternatives rejected: accepting current deterministic output because it includes Layout Stack; accepting old Font Metrics output because dependencies are nondeterministic; broad capability runtime rewrite because it exceeds the immediate blocker.
- Selection evidence: archived `create-font-metrics-deterministic-baseline-sync-candidate` decision selected `split-required` and named this concrete follow-up.

### 3. Contract

- API, CLI, schema, artifact, or documentation contract changes: introduce an explicit replay/candidate contract or option that is off by default and documented in OpenSpec/GSD evidence.
- Compatibility and migration expectations: normal delivery workflow output remains unchanged unless the candidate replay mode is explicitly requested.
- Unsupported, degraded, or legacy behavior: if replay cannot isolate Font Metrics-only behavior without broad rewrite or hidden fixture logic, stop and split rather than weakening gates.

### 4. Compile

- Implementation seam or documentation landing point: prefer focused modules under `packages/project-generator/src/` for capability selection/replay behavior; keep `index.ts` changes minimal and adapter-like.
- Fallback or rollback path: disabling/removing the explicit replay option returns the system to current default behavior; accepted baselines remain untouched.
- Module boundaries and ownership: `project-generator` owns the generator seam; delivery-runner may only invoke it if necessary for candidate-scoped workflows; verification-loop owns visual evidence and must not be replaced by source checks.

### 5. Prove

- Verification commands: focused project-generator tests if available or added, Experiment 01/02 candidate workflows with explicit replay mode, OpenSpec validation, Agent Fabric doctor/generate checks, `git diff --check`, protected-scope checks, and handoff checks.
- Evidence artifacts: candidate generated projects, dependency manifests, generated-source drift reports, browser screenshots, visual diff/mismatch reports, GSD `VERIFICATION.md`, and candidate decision summary.
- Completion bar: default behavior remains unchanged or explicitly verified, candidate replay evidence is present for Experiment 01/02, accepted artifacts remain unchanged, and allowed/forbidden claims are recorded.

## Implementation Approach

The implementation should prefer a small capability-selection/replay abstraction rather than ad hoc conditionals scattered through render code. A likely shape is:

- A focused module that defines generator capability modes or replay profiles.
- A project-generator input option for explicit candidate replay mode.
- Minimal adapter wiring in `index.ts` to pass the profile into existing capability compilers/renderers.
- Candidate workflow wiring only if needed to run Experiment 01/02 with the replay profile.

The exact API may change during execution, but it must remain deterministic, off by default, and not fixture-specific.

## Evidence Plan

The implementation phase must produce fresh evidence for both experiments:

- Experiment 01 candidate replay output and visual diff report.
- Experiment 02 candidate replay output and visual diff report.
- Source drift classification proving Layout Stack and Responsive Constraints are excluded from the Font Metrics-only replay candidate, or a blocker if exclusion fails.
- Dependency evidence proving exact generated dependency declarations.

## Guardrails

- Do not update `evidence/accepted/**` or accepted generated-source baselines.
- Do not claim baseline-sync acceptance or promotion.
- Do not disable later capabilities globally.
- Do not encode experiment names, Figma file keys, node IDs, or fixture-specific selectors into the replay seam.
- Keep TypeScript changes modular; avoid putting the main implementation into `packages/project-generator/src/index.ts`.
