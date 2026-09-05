# Summary

## Completed

- Tightened generated-source comparator classification so code-like files no longer use broad whitespace or semicolon normalization as `format-only-drift` proof.
- Added deterministic JSON structural equality as the supported file-type-specific format-only proof.
- Added regression tests for string, JSX, invalid JSON, dependency drift, metadata drift, and candidate report behavior.
- Updated OpenSpec tasks and GSD verification evidence.

## Changed Files

- `packages/delivery-runner/src/generated-source-comparator.ts`
- `packages/delivery-runner/test/generated-source-comparator.test.ts`
- `packages/delivery-runner/test/experiment-provider-refresh-result.test.ts`
- `openspec/changes/tighten-format-only-drift-classification/tasks.md`
- `.planning/phases/tighten-format-only-drift-classification/format-only-drift-characterization.md`
- `.planning/phases/tighten-format-only-drift-classification/VERIFICATION.md`
- `.planning/phases/tighten-format-only-drift-classification/SUMMARY.md`

## Decisions

- Code-like generated-source files fail closed as semantic drift unless a future file-type-specific equivalence proof is added.
- JSON format-only drift is allowed only when both files parse successfully and stable serialized structures match.
- Broad whitespace, punctuation, and semicolon normalization is no longer used as sufficient proof for code-like generated-source files.

## Claim Boundaries

- Allowed claim: comparator format-only classification is more conservative.
- Forbidden claim: stable mismatch reduction.
- Forbidden claim: capability promotion.
- Forbidden claim: accepted baseline replacement.
- Forbidden claim: global generator improvement.

## Next Safe State

- Handoff completion can be checked after recorded evidence.
- If handoff completion passes, the next safe state is `ready-to-archive`.
