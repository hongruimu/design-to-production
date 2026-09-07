# Design: sync-font-metrics-baseline-with-explicit-drift-decision

## Overview

This change performs the first governed Font Metrics baseline-sync attempt after the explicit generated-source drift decision path was implemented. It is a `baseline-sync` work-mode change: it may update accepted baseline artifacts only through the official update path and only when all required gates pass.

## Current State

The project has already archived these prerequisites:

- `add-font-metrics-only-baseline-candidate-replay-seam`: created the `font-metrics-baseline-candidate` replay profile.
- `sync-font-metrics-baseline-from-replay-candidates`: found replay candidates visually passing and dependency-deterministic, but blocked by generated-source drift.
- `add-font-metrics-baseline-sync-drift-decision-path`: implemented a fail-closed decision seam so scoped Font Metrics generated-source drift can be consumed without weakening global semantic drift rules.

The next unresolved question is whether a candidate can pass official baseline-sync/update gates and safely replace accepted artifacts.

## Baseline-Sync Inputs

Execution must identify or create the following for each candidate under evaluation:

- experiment id
- candidate run id
- `font-metrics-baseline-candidate` generation profile
- accepted generated-source root and candidate generated-source root
- generated project artifacts
- browser render evidence
- target screenshot
- generated screenshot
- visual diff or mismatch report
- threshold, viewport, command, timestamp, and result
- deterministic dependency evidence
- generated-source comparator report
- explicit `generated-source-baseline-sync-drift-decision.json`
- accepted artifact scope proposed for replacement

## Decision Rules

The baseline-sync decision must choose exactly one outcome per evaluated candidate:

- `accept`: all gates pass and exact accepted artifact scope is updated through the official path.
- `reject`: evidence proves the candidate should not replace accepted baselines.
- `split-investigation`: a blocker exists that requires a separate change before accepted baselines can change.

`accept` is allowed only when:

- the candidate provenance is reproducible and scoped to Font Metrics replay;
- Visual Diff Hard Gate evidence is present, fresh or explicitly cited as valid for this baseline-sync, and passing;
- dependency determinism evidence passes;
- generated-source drift has an applied scoped decision marker from the explicit decision seam;
- official baseline update eligibility is `eligible`;
- the accepted artifact manifest diff matches the explicit accepted scope;
- no unrelated semantic drift or high-impact `unclassified` drift is present.

## Implementation Boundary

This change must not modify `packages/**` business code. If the official baseline-sync/update path requires package changes, execution must stop and split an `implementation-iteration` follow-up.

Accepted artifact writes, if any, must come from the official baseline update command path, not manual copying. If the command requires provider credentials or token-backed refresh, the agent must stop and provide exact commands for the user to run.

## Evidence Recording

GSD phase artifacts must record:

- Work mode declaration and excluded modes.
- Candidate ids, artifact paths, and evidence provenance.
- Explicit drift decision file path and validation result.
- Visual Diff Hard Gate evidence and pass/fail result.
- Dependency determinism evidence.
- Official baseline update command and result.
- Exact accepted artifacts changed, or an explicit statement that none changed.
- Allowed and forbidden claims.
- Next safe action.

## Claim Boundaries

This change may claim accepted baseline replacement only if it actually updates the scoped accepted artifacts through passing gates. It must not claim Font Metrics promotion, stable mismatch reduction, holdout readiness, or global generator improvement. If the result is `reject` or `split-investigation`, it may only claim the decision outcome and blocker evidence.

## Risks And Mitigations

- Risk: a drift decision is mistaken for baseline acceptance.
  - Mitigation: baseline acceptance requires official update eligibility and exact accepted artifact scope.
- Risk: passing visual threshold is mistaken for stable mismatch reduction.
  - Mitigation: stable mismatch reduction remains a separate promotion/holdout claim.
- Risk: accepted artifacts are manually copied.
  - Mitigation: tasks require official update command output and manifest diff evidence.
- Risk: unrelated semantic drift is hidden under Font Metrics.
  - Mitigation: unmatched semantic or high-impact `unclassified` drift forces `reject` or `split-investigation`.
