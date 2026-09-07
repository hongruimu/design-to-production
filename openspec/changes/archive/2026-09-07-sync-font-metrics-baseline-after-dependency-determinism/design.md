# Design: sync-font-metrics-baseline-after-dependency-determinism

## Intent

This change turns the prior Font Metrics lifecycle decision into a concrete `baseline-sync` workflow. It decides whether Font Metrics accepted generated-source and visual baselines can be updated now that generated runtime dependency declarations are deterministic.

## Scope

In scope:

- Inspect Font Metrics candidate and accepted evidence.
- Verify deterministic generated dependency policy evidence.
- Classify generated-source drift for Font Metrics candidate artifacts.
- Review or produce visual evidence required for baseline-sync.
- Decide `accept`, `reject`, or `split-investigation` for an explicit accepted artifact scope.
- Update accepted baseline/evidence artifacts only if the decision is `accept`.

Out of scope:

- `packages/**` business code changes.
- New generator capabilities.
- Provider refresh unless explicitly required and user-run commands are supplied.
- Promotion, stable mismatch reduction, global generator improvement, or holdout generalization claims.

## Baseline-Sync Decision Model

The execution must produce a baseline-sync decision artifact with:

| Field | Requirement |
| --- | --- |
| Capability | Font Metrics and Fallback |
| Work mode | `baseline-sync` |
| Candidate run ids | Exact Experiment 01/02 candidate run ids used |
| Accepted baseline scope | Exact accepted files eligible for update |
| Generated-source drift | accepted, rejected, split, or unclassified with reasons |
| Dependency determinism | pass/block with referenced evidence |
| Visual evidence | report path, screenshot path, diff path, threshold, viewport, timestamp |
| Decision | `accept`, `reject`, or `split-investigation` |
| Accepted writes | exact files, or none |
| Allowed claims | baseline-sync specific claims |
| Forbidden claims | promotion, stable mismatch reduction, global generator improvement |

## Execution Strategy

1. Characterize current accepted Font Metrics evidence and candidate evidence after dependency determinism.
2. Decide whether existing candidate evidence can be reused or whether fresh reuse-source workflow runs are required.
3. If fresh workflow requires network or credentials that the agent cannot access, stop and provide exact user commands.
4. Classify generated-source drift and dependency drift before any accepted writes.
5. If the decision is `accept`, update only the named accepted baseline/evidence files.
6. If the decision is `reject` or `split-investigation`, do not write accepted baseline artifacts and record the next concrete blocker.

## Stop/Split Rules

Stop and split if:

- `packages/**` implementation changes are needed.
- Provider source artifacts must be refreshed with credentials.
- Generated-source drift remains semantic or unclassified.
- Visual evidence is missing, stale, blocked, or outside the accepted scope.
- The accepted artifact scope expands beyond Font Metrics baseline-sync.
- Promotion or stable mismatch-reduction claims are requested.

## Expected Outcome

The expected outcome is either:

- `accept`: accepted Font Metrics baseline artifacts are updated for a named scope and claims remain baseline-sync-only;
- `reject`: no accepted artifacts change and the blocker is recorded;
- `split-investigation`: no accepted artifacts change and a concrete follow-up is named.
