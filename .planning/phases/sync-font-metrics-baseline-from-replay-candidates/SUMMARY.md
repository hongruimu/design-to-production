# Summary: sync-font-metrics-baseline-from-replay-candidates

## Result

- Status: ready-to-archive
- Work mode: `baseline-sync`
- Decision: `split-investigation`
- Accepted artifact writes: none
- `packages/**` changes: none
- Promotion or stable mismatch-reduction claim: none

## Completed

- Evaluated Experiment 01 `font-metrics-replay-exp01-v3` and Experiment 02 `font-metrics-replay-exp02-v2` replay candidates.
- Confirmed both candidates were generated with `font-metrics-baseline-candidate` profile.
- Confirmed both candidates pass covered visual evidence thresholds and use exact generated dependency declarations.
- Attempted the official baseline update path for both candidates and confirmed it fails closed before mutation.
- Recorded the blocker: candidate `baseline-comparison.json` reports generated-source baseline sync as `blocked` and update eligibility as `ineligible`.

## Decision Rationale

The replay candidates are better scoped than previous contaminated candidates, but accepted baseline replacement cannot be claimed because the official update gate rejects both candidates. The gate is doing the safe thing: it prevents accepted baseline mutation while generated-source drift remains classified as blocking.

The next safe action is not to manually copy accepted artifacts. The next safe action is to add a narrow baseline-sync source-drift decision path that can prove Font Metrics expected drift is non-blocking for this specific replay scope without weakening semantic drift gates globally.

## Allowed Claims

- Font Metrics replay candidates were evaluated under baseline-sync mode.
- Covered visual evidence passes for both replay candidates.
- Candidate dependency manifests use exact versions.
- Accepted baseline replacement remains blocked and no accepted artifacts were updated.

## Forbidden Claims

- Font Metrics baseline-sync is accepted.
- Font Metrics is promoted.
- Stable mismatch reduction is proven.
- Accepted baseline replacement occurred.
- The generated-source gate can be bypassed.
- The global generator improved for all designs.

## Next Safe Action

Initialize a small follow-up to allow baseline-sync to consume an explicit generated-source drift decision for Font Metrics replay candidates, preserving Visual Diff Hard Gate and fail-closed handling for unrelated semantic drift.
