# Generated Source Comparator Characterization

## Current Hashing And Artifact Inputs

- `packages/delivery-runner/src/experiment-evidence-hashing.ts` computes generated-source tree hashes with `sha256-relative-path-file-digest-v1` by hashing each included relative path and file digest in stable sorted order.
- Default excluded directories are `.git`, `.next`, and `node_modules`, so build cache and dependency installation outputs are not part of generated-source replay identity.
- Candidate generated-source artifacts are produced by `createGeneratedSourceTreeArtifact()` through `createExperimentCandidateArtifacts()` and recorded in the candidate run manifest as the `generated-source` artifact.
- Accepted generated-source artifacts are read from the accepted baseline manifest; local comparison is possible only when the accepted artifact locator points to a materialized workspace-relative directory.

## Current Candidate Consumption

- `evaluateExperimentCandidateGates()` compares accepted and candidate generated-source artifact hashes through `evaluateGeneratedSourcePolicy()`.
- Exact hash equality keeps `strictGeneratedSourceStatus` and `baselineSyncStatus` current.
- Hash mismatch in `archive-check` mode remains blocking because strict accepted-baseline replay requires generated-source hash equality.
- Hash mismatch in candidate modes may pass only when generated-source drift evidence is classified, evidenced, owned, and non-blocking.

## Gap Addressed By This Change

- Prior candidate evaluation could consume generated-source drift evidence but did not create deterministic file-level evidence from the accepted and candidate generated-source trees.
- Dependency drift was ambiguous: a lockfile-only change and a runtime dependency manifest change both surfaced as generated-source hash mismatch unless manually classified.
- Missing local source trees need explicit `missing-evidence` output with owner and recovery action so candidate gates fail closed instead of relying on implicit absence.

## Comparator Contract

- Inventory both trees with stable relative paths, file hashes, file sizes, excluded directories, and tree hashes.
- Emit deterministic diff items ordered by path with `added`, `changed`, or `removed` change types.
- Classify drift as `metadata-path-drift`, `format-only-drift`, `dependency-drift`, `expected-capability-drift`, `semantic-output-drift`, or `unclassified`.
- Keep semantic, unclassified, missing-evidence, missing-owner, and missing-dependency-proof cases blocking.
- Keep comparator evidence separate from accepted baseline replacement; baseline update still requires explicit `baselineSyncStatus: current`.

## Dependency Determinism Policy

- `package.json` runtime/build-impact fields include dependency maps, package manager, engines, module type, scripts, overrides, and resolutions.
- Lockfile-only drift is non-blocking only when package manifest runtime fields are unchanged.
- Package manifest runtime field changes are classified as `semantic-output-drift` and remain blocking.

## Claim Boundaries

- Allowed claim: deterministic generated-source comparator evidence can support candidate gate decisions when other runtime, responsive, maintainability, and visual gates pass.
- Forbidden claim: stable mismatch reduction.
- Forbidden claim: capability promotion.
- Forbidden claim: accepted baseline replacement.
- Forbidden claim: global generator improvement.

## Scope Confirmation

- No `packages/project-generator/**` files are modified.
- No accepted evidence, accepted screenshots, or generated page output are updated.
- Visual Diff Hard Gate remains mandatory for output-affecting generator changes and expected capability drift.
