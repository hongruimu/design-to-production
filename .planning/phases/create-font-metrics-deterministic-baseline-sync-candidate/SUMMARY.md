# Summary: create-font-metrics-deterministic-baseline-sync-candidate

## Result

- Status: ready-to-archive
- Work mode: `baseline-sync`
- Decision: `split-required`
- Candidate-ready status: not ready for combined Experiment 01/02 Font Metrics baseline-sync scope
- Accepted artifact writes: none
- Packages business-code changes: none
- Next concrete change: `add-font-metrics-only-baseline-candidate-replay-seam`

## Decision

A clean deterministic Font Metrics-only candidate is not available for the combined baseline-sync scope.

- Experiment 01 current deterministic candidate is locally clean: exact dependencies, visual pass, and only metadata/path plus format-only generated-source drift against the old Font Metrics candidate.
- Experiment 02 current deterministic candidate is not Font Metrics-only: it includes Layout Stack semantic output in `app/page.tsx` and `app/globals.css`.
- Old Font Metrics candidates remain insufficient after dependency determinism because their root generated dependency declarations use broad semver ranges.

## Completed

- Reviewed prior split baseline-sync decision and dependency determinism evidence.
- Compared old Font Metrics candidates against post-dependency deterministic candidates.
- Classified Experiment 01 as locally candidate-clean and Experiment 02 as semantically contaminated by Layout Stack.
- Recorded `split-required` instead of weakening baseline-sync or Visual Diff Hard Gate requirements.
- Preserved accepted baselines, provider artifacts, generated accepted source, and `packages/**` business code unchanged.

## Allowed Claims

- Deterministic Font Metrics-only candidate readiness was assessed.
- Experiment 01 has clean deterministic candidate evidence.
- Experiment 02 blocks combined Font Metrics candidate readiness due to Layout Stack semantic drift.
- The safe decision is `split-required`.
- No accepted artifacts or `packages/**` business code were changed.

## Forbidden Claims

- Font Metrics baseline-sync is accepted.
- Font Metrics is promoted.
- Stable mismatch reduction is proven.
- Accepted baseline replacement occurred.
- Current generator output is globally accepted as the new baseline.
- Layout Stack output is accepted as Font Metrics evidence.

## Next Safe Action

Initialize `add-font-metrics-only-baseline-candidate-replay-seam` as an `implementation-iteration` change.

The follow-up should add the smallest deterministic replay/candidate seam that can produce Font Metrics-only output with exact dependencies while keeping default generator behavior unchanged and preserving all baseline-sync, promotion, and visual evidence gates.
