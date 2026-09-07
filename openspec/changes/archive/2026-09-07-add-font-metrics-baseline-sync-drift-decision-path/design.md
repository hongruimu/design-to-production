# Design: add-font-metrics-baseline-sync-drift-decision-path

## Overview

This change adds a fail-closed, scoped generated-source drift decision path for Font Metrics baseline-sync replay candidates. It does not accept baselines. It only enables candidate evaluation/update logic to consume an explicit decision that says which generated-source drift is authorized for a specific Font Metrics replay candidate.

## Current Blocker

`sync-font-metrics-baseline-from-replay-candidates` reviewed `font-metrics-replay-exp01-v3` and `font-metrics-replay-exp02-v2`. Both candidates passed covered visual evidence and used exact dependencies, but the official baseline update command rejected both before mutation because update eligibility remained ineligible and baseline-sync status remained blocked.

The blocker is not missing visual evidence. The blocker is that generated-source drift remains classified as blocking and no explicit baseline-sync drift decision can be consumed by the official update path.

## Decision Contract

A valid Font Metrics baseline-sync drift decision must record:

- capability id: `font-metrics-fallback`
- decision mode: baseline-sync drift authorization
- experiment id and candidate run id
- candidate profile, expected `font-metrics-baseline-candidate`
- accepted source root and candidate source root
- allowed changed paths or path patterns
- per-path classification and owner
- evidence references for visual diff, dependency determinism, and candidate provenance
- source-to-target accepted artifact scope when used by a later baseline-sync change
- allowed claims and forbidden claims
- decision result: `non-blocking`, `blocking`, or `missing-evidence`

## Fail-Closed Rules

The evaluator must keep baseline-sync blocked when:

- the decision is missing
- the decision references the wrong experiment, run id, profile, or root
- a changed path is not covered by the decision
- a path is classified as semantic unrelated drift or high-impact `unclassified`
- dependency determinism evidence is missing
- required visual evidence is missing for output-affecting expected capability drift
- owner, evidence, or forbidden claims are missing
- the decision tries to globally reclassify `semantic-output-drift` as non-blocking

## Allowed Non-Blocking Drift

The decision may mark drift non-blocking only when each item is one of:

- `expected-capability-drift` for scoped Font Metrics replay paths with visual evidence
- `metadata-path-drift` for deterministic run/path/provenance metadata
- `dependency-drift` only when deterministic dependency evidence proves the drift is authorized and runtime semantics are understood
- `format-only-drift` only with deterministic equivalence evidence

## Integration Boundary

The implementation should be modular under `packages/delivery-runner/**` if package code is required. Decision parsing and validation should live in a focused module instead of `index.ts`. Candidate evaluation/update code may consume the validated decision, but default generated output and accepted artifacts must remain unchanged in this change.

## Verification Strategy

- Unit tests for missing decision, invalid run/profile/root, uncovered path, unrelated semantic drift, missing evidence, and valid scoped Font Metrics expected drift.
- Fixture or report-level checks using the existing replay candidates where possible.
- Official baseline update path should remain fail-closed unless the explicit decision is valid and all gates pass.
- Protected-scope check must prove no accepted artifacts changed during this implementation change.
- OpenSpec validation, Agent Fabric doctor/generate checks, and `git diff --check` must pass.

## Claim Boundaries

This change can claim only that the drift decision path exists and is fail-closed. It cannot claim accepted baseline replacement, Font Metrics promotion, stable mismatch reduction, holdout readiness, or global generator improvement.
