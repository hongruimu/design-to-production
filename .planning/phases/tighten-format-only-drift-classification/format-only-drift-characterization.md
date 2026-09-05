# Format-Only Drift Characterization

## Current Behavior

- `packages/delivery-runner/src/generated-source-comparator.ts` currently compares changed file contents after broad whitespace and semicolon normalization.
- If normalized contents match, the comparator emits `format-only-drift`, which is non-blocking for candidate implementation.
- This is acceptable only when the comparator has enough evidence that the difference cannot affect source semantics, runtime behavior, or rendered output.

## Risk

- Code-like generated-source files can contain semantically meaningful whitespace inside strings, JSX text, template literals, comments consumed by tooling, CSS, HTML, or generated runtime code.
- Broad normalization can hide real semantic drift, causing Candidate Implementation Gate and Baseline Sync Gate to rely on under-evidenced non-blocking classification.

## Code-Like Extensions That Should Fail Closed

- JavaScript and TypeScript: `.js`, `.jsx`, `.ts`, `.tsx`, `.mjs`, `.cjs`, `.mts`, `.cts`.
- Styles and markup: `.css`, `.scss`, `.sass`, `.less`, `.html`, `.htm`, `.svg`.
- Other render-affecting source can be added later when observed.

## Decision

- Code-like files must not be classified as `format-only-drift` from broad whitespace, punctuation, or semicolon normalization alone.
- Ambiguous code-like drift should classify as `semantic-output-drift` and block candidate completion until a stronger file-type-specific equivalence proof exists.
- JSON can still be treated as format-only only when deterministic JSON parsing and stable serialization prove structural equality.

## Claim Boundaries

- Allowed claim: comparator classification is more conservative for code-like generated-source drift.
- Forbidden claim: stable mismatch reduction.
- Forbidden claim: capability promotion.
- Forbidden claim: accepted baseline replacement.
- Forbidden claim: global generator improvement.

## Scope

- No project-generator package changes.
- No generated page output changes.
- No accepted evidence, accepted screenshots, or baseline updates.
