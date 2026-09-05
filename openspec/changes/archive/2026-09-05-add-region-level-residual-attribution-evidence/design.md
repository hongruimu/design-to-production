# Design: add-region-level-residual-attribution-evidence

## Overview

This change defines the first evidence-tooling slice needed after post-Responsive attribution. The tool should convert existing visual artifacts into a region/component residual attribution report, making future capability selection less dependent on full-page mismatch ratios.

The change is not a generator capability and must not change generated output. It creates a report seam that can later support capability scoring and `unclassified` governance.

## Five-Step Loop

### 1. Characterize

- Current behavior, evidence, or baseline: visual reports contain full-page mismatch ratios and artifact paths; post-Responsive attribution found this too aggregate to select a generator capability.
- Problem boundary: derived verification/evidence report only.
- Known unknowns or `unclassified` items: component bounds may be incomplete or not aligned to screenshot coordinates; first slice may need to stop at section-level attribution.

### 2. Select

- Selected smallest safe slice: region-level residual attribution from existing screenshots/diff report plus Design IR section/component metadata.
- Alternatives rejected: directly implementing Layout Stack, changing visual thresholds, manually annotating regions, or building a full visual inspection dashboard.
- Selection evidence: `.planning/phases/attribute-residual-mismatch-after-responsive-constraints/POST_RESPONSIVE_ATTRIBUTION.md` identifies evidence granularity as the blocker.

### 3. Contract

- API, CLI, schema, artifact, or documentation contract changes: add a report contract to `visual-refinement-loop-contract`.
- Compatibility and migration expectations: existing visual reports remain valid; the attribution report is additive.
- Unsupported, degraded, or legacy behavior: missing or stale region/component bounds must produce `unclassified` findings rather than guessed capability assignments.

### 4. Compile

- Implementation seam or documentation landing point: future implementation should use focused modules under `packages/verification-loop/**` or `packages/delivery-runner/**`; do not expand package `index.ts` files unnecessarily.
- Fallback or rollback path: if component bounds are unavailable, emit section-level attribution and explicit `component-unclassified` findings.
- Module boundaries and ownership: `verification-loop` owns visual artifact analysis; `delivery-runner` may own workflow projection/wiring if needed; `project-generator` must remain unchanged.

### 5. Prove

- Verification commands or skipped-check rationale: OpenSpec validation, focused unit tests in the future implementation, generated-runtime checks, Agent Fabric doctor, and `git diff --check`.
- Evidence to capture: a deterministic attribution report generated from existing Experiment 02 artifacts, with no generated output changes.
- Visual diff hard gate: not applicable unless generated page output changes; existing visual artifacts are inputs, not newly produced output evidence.

## Report Contract

The future report should include:

- `schemaVersion`
- `artifactIdentity`: experiment id, run id, source artifact hash, baseline hash when available
- `inputs`: target screenshot, generated screenshot, diff report, Design IR, optional bounds source, viewport, render scale, threshold, command, timestamp
- `regions`: section/region id, name, logical bounds, screenshot bounds, pixel count, area, mismatch ratio, bounding box, confidence, evidence paths
- `components`: component/source id, role, bounds, pixel count, mismatch ratio, candidate hints, confidence when available
- `unclassified`: missing bounds, coordinate mismatch, unsupported image dimensions, ambiguous component ownership, or insufficient semantic evidence
- `candidateHints`: evidence-only hints with forbidden-claim reminders
- `summary`: top residual regions, blocking unknowns, and whether evidence can feed capability scoring

## Visual Diff Hard Gate

- Required: no.
- Reason: this evidence tool reads existing visual artifacts and writes derived reports only.
- Constraint: the output can support selection decisions, but cannot substitute for future Visual Diff Hard Gate evidence on any output-affecting implementation.

## Architecture Drift Control

- Confirm this change strengthens evidence granularity without making Agent Fabric or GSD the source of visual truth.
- Confirm OpenSpec owns the durable report contract.
- Confirm future implementation does not mutate generated output, screenshots, accepted evidence, or baselines.

## Risks And Mitigations

- Risk: region-level pixels are mistaken for root cause. Mitigation: label output as attribution evidence with confidence and candidate hints, not final capability selection.
- Risk: missing component bounds lead to false precision. Mitigation: fail into `unclassified` with missing-input reason.
- Risk: visual-threshold logic drifts. Mitigation: consume existing threshold and diff metadata; do not alter pass/fail rules in this slice.
- Risk: package boundary drift. Mitigation: prefer `verification-loop` for image analysis and only use `delivery-runner` for orchestration/report projection if needed.
