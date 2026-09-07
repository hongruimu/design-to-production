# Summary: sync-font-metrics-baseline-with-explicit-drift-decision

## Outcome

- Status: ready-to-archive
- Work mode: `baseline-sync`
- Decision: `split-investigation`
- Accepted artifact writes: none
- `packages/**` changes: none
- Promotion or stable mismatch-reduction claim: none

## Completed

- Evaluated existing deterministic Font Metrics replay candidates:
  - Experiment 01 `font-metrics-replay-exp01-v3`
  - Experiment 02 `font-metrics-replay-exp02-v2`
- Inspected Visual Diff Hard Gate evidence for both candidates; both visual reports pass their configured thresholds.
- Classified generated-source drift by path and recorded evidence under `.planning/phases/sync-font-metrics-baseline-with-explicit-drift-decision/evidence/`.
- Ran official baseline update commands for both candidates and confirmed they fail closed before mutation.
- Confirmed accepted evidence and generated accepted artifacts remain unchanged.

## Decision Rationale

The explicit drift decision seam should not be used to bless all semantic drift. The selected replay candidates still contain generated-source changes outside Font Metrics-only authority, especially layout/responsive/section-decoration CSS drift. Because accepted baselines become future regression truth, the safe decision is `split-investigation` rather than accepted baseline replacement.

## Allowed Claims

- The baseline-sync attempt evaluated both existing deterministic Font Metrics replay candidates.
- Both selected candidates have passing visual evidence under their configured thresholds.
- Accepted baseline replacement remains blocked for these candidates.
- Official baseline update commands failed closed and no accepted artifacts were updated.

## Forbidden Claims

- Font Metrics baseline-sync is accepted.
- Accepted baseline replacement occurred.
- Font Metrics is promoted.
- Stable mismatch reduction is proven.
- Holdout readiness is proven.
- Global generator improvement is proven.

## Next Safe Action

Create a follow-up that either regenerates cleaner Font Metrics-only candidates against the current accepted baseline shape or adds a governed candidate-preparation/evidence step that can separate Font Metrics expected drift from layout/responsive/provenance drift before another baseline-sync attempt.
