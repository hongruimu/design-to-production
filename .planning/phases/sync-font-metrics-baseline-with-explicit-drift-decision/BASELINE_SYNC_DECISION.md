# Baseline Sync Decision: sync-font-metrics-baseline-with-explicit-drift-decision

## Decision

- Outcome: `split-investigation`
- Accepted artifact writes: none
- Evaluated candidates:
  - Experiment 01: `font-metrics-replay-exp01-v3`
  - Experiment 02: `font-metrics-replay-exp02-v2`

## Rationale

The current deterministic Font Metrics replay candidates still contain generated-source drift that cannot be safely authorized as Font Metrics-only expected drift. Because the explicit drift decision seam is intentionally scoped and fail-closed, no `generated-source-baseline-sync-drift-decision.json` was written into candidate reports for accepted baseline replacement.

## Candidate Findings

- Experiment 01 visual evidence passes with mismatch ratio `0.008882187661577817` under max `0.01`, but generated-source drift includes blocking `app/globals.css` and `app/page.tsx` changes that contain layout/responsive/section-decoration or insufficiently scoped provenance changes.
- Experiment 02 visual evidence passes with mismatch ratio `0.009114063539587491` under max `0.01`, but generated-source drift includes blocking `app/globals.css` changes that contain layout/responsive/section-decoration behavior.
- Package manifest and lockfile drift are plausibly dependency-determinism related, but they are not sufficient to accept the candidate while output-affecting non-Font-Metrics drift remains open.

## Official Update Results

- Experiment 01 command: `EXPERIMENT_CANDIDATE_RUN_ID=font-metrics-replay-exp01-v3 EXPERIMENT_BASELINE_UPDATE_REASON='Font Metrics baseline-sync with explicit drift decision evaluation; expected to fail closed if gates are not satisfied.' npm run baseline:update:experiment-01`
  - Exit: `1`
  - Result: failed closed before mutation with `Baseline update candidate must pass update eligibility checks.`
- Experiment 02 command: `EXPERIMENT_CANDIDATE_RUN_ID=font-metrics-replay-exp02-v2 EXPERIMENT_BASELINE_UPDATE_REASON='Font Metrics baseline-sync with explicit drift decision evaluation; expected to fail closed if gates are not satisfied.' npm run baseline:update:experiment-02`
  - Exit: `1`
  - Result: failed closed before mutation with `Baseline update candidate must pass update eligibility checks.`

## Allowed Claims

- The baseline-sync attempt evaluated both deterministic Font Metrics replay candidates.
- Baseline replacement is not accepted for the evaluated candidates.
- The official update path failed closed and accepted artifacts remained unchanged.

## Forbidden Claims

- Accepted baseline replacement occurred.
- Font Metrics is promoted.
- Stable mismatch reduction is proven.
- Holdout readiness is proven.
- The global generator improved.
