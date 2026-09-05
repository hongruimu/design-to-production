# Tasks: classify-generated-source-drift-for-candidate-gates

## 1. Characterize

- [x] 1.1 Inspect current generated-source hash and candidate evaluation flow in `packages/delivery-runner/**`.
- [x] 1.2 Reproduce or fixture the Responsive Constraints drift pattern: visual/responsive pass with generated-source strict hash mismatch.
- [x] 1.3 Record strict baseline replay requirements that must remain unchanged.

## 2. Contract

- [x] 2.1 Define generated-source drift record types and classifications.
- [x] 2.2 Define candidate implementation policy separately from strict baseline replay policy.
- [x] 2.3 Define report fields for strict hash status, drift status, candidate gate status, baseline sync status, allowed claims, and forbidden claims.

## 3. Implementation

- [x] 3.1 Add focused delivery-runner modules for generated-source drift inventory/classification and policy decisions.
- [x] 3.2 Update candidate evaluation to preserve strict hash failure while allowing classified non-blocking drift in candidate implementation mode.
- [x] 3.3 Update workflow output/report shaping so implementation-safe candidates are not reported as generic failures solely because baseline sync is deferred.

## 4. Tests

- [x] 4.1 Add tests for metadata/path drift, dependency drift, expected capability drift, and format-only drift as non-blocking for candidate implementation.
- [x] 4.2 Add tests for semantic-output drift and `unclassified` drift as blocking.
- [x] 4.3 Add tests proving strict baseline replay still fails on generated-source hash mismatch.
- [x] 4.4 Add report-shape tests proving candidate gate status and baseline sync status are distinct.

## 5. Verification

- [x] 5.1 Run `npm run test:delivery-runner`.
- [x] 5.2 Run `npm run test:clean-checkout`.
- [x] 5.3 Run `npx openspec validate classify-generated-source-drift-for-candidate-gates --strict`.
- [x] 5.4 Run `npx agent-fabric doctor --target .`, `npx agent-fabric generate --target . --runtime all --check`, and `git diff --check`.

## 6. Drift And Claims

- [x] 6.1 Confirm no accepted baselines or evidence are updated.
- [x] 6.2 Confirm Visual Diff Hard Gate remains mandatory for output-affecting generator changes.
- [x] 6.3 Record allowed and forbidden claims in GSD verification artifacts.
