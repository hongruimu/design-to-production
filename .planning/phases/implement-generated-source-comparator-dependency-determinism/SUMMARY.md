# Summary

## Completed

- Added a focused generated-source comparator module under `packages/delivery-runner/src/generated-source-comparator.ts`.
- Added a focused dependency drift classifier under `packages/delivery-runner/src/generated-source-dependency-drift.ts`.
- Wired comparator evidence into candidate result generation and candidate gate evaluation as the preferred generated-source drift evidence source.
- Preserved strict `archive-check` hash replay and baseline update guards.
- Recorded characterization, verification evidence, and claim boundaries for the GSD phase.

## Changed Files

- `packages/delivery-runner/src/generated-source-comparator.ts`
- `packages/delivery-runner/src/generated-source-dependency-drift.ts`
- `packages/delivery-runner/src/generated-source-drift.ts`
- `packages/delivery-runner/src/experiment-candidate-evaluation.ts`
- `packages/delivery-runner/src/experiment-candidate-result.ts`
- `packages/delivery-runner/test/generated-source-comparator.test.ts`
- `packages/delivery-runner/test/experiment-candidate-evaluation.test.ts`
- `packages/delivery-runner/test/experiment-provider-refresh-result.test.ts`
- `.planning/phases/implement-generated-source-comparator-dependency-determinism/generated-source-comparator-characterization.md`
- `.planning/phases/implement-generated-source-comparator-dependency-determinism/VERIFICATION.md`
- `.planning/phases/implement-generated-source-comparator-dependency-determinism/SUMMARY.md`
- `openspec/changes/implement-generated-source-comparator-dependency-determinism/tasks.md`

## Decisions

- Keep comparator implementation in dedicated delivery-runner modules instead of expanding `index.ts`.
- Treat package manifest runtime field changes as blocking semantic output drift.
- Treat lockfile-only drift as non-blocking dependency drift only when package manifest runtime fields are unchanged.
- Emit explicit `missing-evidence` comparator reports when mismatched source trees cannot be compared locally.
- Do not use comparator evidence to authorize accepted baseline replacement or generator capability promotion.

## Claim Boundaries

- Allowed claim: deterministic generated-source comparator evidence is available for candidate gate decisions.
- Forbidden claim: this proves stable mismatch reduction.
- Forbidden claim: this promotes any generator capability.
- Forbidden claim: this replaces accepted baselines.
- Forbidden claim: this proves global generator improvement.

## Next Safe State

- Handoff completion can be checked after OpenSpec tasks and this evidence are recorded.
- If handoff completion passes, the next safe delivery point is `ready-to-archive`.
