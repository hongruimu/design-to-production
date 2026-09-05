# Generated-Source Gate Characterization

## Current Gate

- `packages/delivery-runner/src/experiment-candidate-evaluation.ts` previously treated generated-source as a single strict hash equality check between the accepted manifest artifact and candidate run artifact.
- `packages/delivery-runner/src/experiment-evidence-hashing.ts` hashes generated-source trees by relative path plus file digest and excludes `.git`, `.next`, and `node_modules`.
- That strict hash remains the correct rule for baseline replay, clean-checkout reproducibility, and accepted evidence replacement.

## Observed Drift Pattern

- Responsive Constraints implementation evidence produced passing visual and responsive evidence, but `baseline-comparison.json` failed at `generated-source` because generated source differed from the accepted baseline.
- The observed drift mixed expected capability output, metadata/path differences, dependency lock differences, and formatting-level changes.
- Treating every mismatch as a generic implementation failure made a visually safe candidate indistinguishable from an unsafe baseline replacement.

## Gate Split

- `baselineComparisonStatus` records strict generated-source hash equality and remains failed on mismatch.
- `candidateGateStatus` records whether an implementation candidate may complete after generated-source drift is classified and required runtime/responsive/maintainability/visual gates pass.
- `baselineSyncStatus` records whether accepted baseline replacement is `current`, `deferred`, or `blocked`.

## Blocking Rules

- Non-blocking for candidate completion: `expected-capability-drift`, `metadata-path-drift`, `dependency-drift`, and `format-only-drift`, only with explicit drift evidence and passing required gates.
- Blocking for candidate completion: `semantic-output-drift`, `unclassified`, and missing drift evidence.
- Strict `archive-check` baseline replay still fails on generated-source hash mismatch even if drift evidence is non-blocking for implementation candidates.

## Claim Boundaries

- Allowed claim: a candidate implementation may complete within the verified runtime, responsive, maintainability, and visual scope.
- Forbidden claims: stable mismatch reduction, capability promotion, accepted baseline replacement, and global generator improvement.
- Visual Diff Hard Gate is preserved for output-affecting generator changes and cannot be replaced by generated-source classification.
