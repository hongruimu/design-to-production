# Tasks: implement-generated-source-comparator-dependency-determinism

## 1. Characterize

- [x] 1.1 Inspect current generated-source hashing, candidate artifact creation, candidate evaluation, and baseline update flows in `packages/delivery-runner/**`.
- [x] 1.2 Identify existing source-diff evidence from governed probes and whether it can be reused or adapted.
- [x] 1.3 Record comparator inputs, excluded paths, strict replay invariants, and dependency-drift ambiguity in GSD characterization artifacts.

## 2. Contract

- [x] 2.1 Define generated-source comparator report schema with file inventory, diff items, classification, evidence, owner, blocking status, allowed claims, and forbidden claims.
- [x] 2.2 Define dependency determinism policy for package manifest drift, lockfile-only drift, and missing dependency evidence.
- [x] 2.3 Define candidate evaluation consumption behavior and stale/missing comparator report failure modes.

## 3. Implementation

- [x] 3.1 Add focused delivery-runner comparator modules without expanding `index.ts` or touching the project-generator package.
- [x] 3.2 Add deterministic file tree comparison with stable ordering and excluded build/dependency artifacts.
- [x] 3.3 Add dependency drift classification helpers that fail closed when runtime dependency semantics cannot be proven unchanged.
- [x] 3.4 Wire comparator output into candidate result/evaluation paths as the preferred generated-source drift evidence source.
- [x] 3.5 Preserve strict `archive-check` replay and baseline update guards.

## 4. Tests

- [x] 4.1 Add comparator tests for changed, added, removed, unchanged, and deterministic ordering cases.
- [x] 4.2 Add classification tests for metadata/path, format-only, dependency-only, semantic, unclassified, missing evidence, and missing owner cases.
- [x] 4.3 Add candidate evaluation tests proving comparator output can pass non-blocking candidates and blocks missing or stale comparator reports.
- [x] 4.4 Add baseline update tests proving comparator output alone cannot replace accepted baseline unless baseline sync is explicitly current.

## 5. Verification

- [x] 5.1 Run `npm run test:delivery-runner`.
- [x] 5.2 Run `npm run test:clean-checkout`.
- [x] 5.3 Run `npx openspec validate implement-generated-source-comparator-dependency-determinism --strict`.
- [x] 5.4 Run `npx agent-fabric doctor --target .`, `npx agent-fabric generate --target . --runtime all --check`, and `git diff --check`.

## 6. Drift And Claims

- [x] 6.1 Confirm no accepted baselines, accepted screenshots, or generated page output are updated.
- [x] 6.2 Confirm Visual Diff Hard Gate remains mandatory for future output-affecting generator changes.
- [x] 6.3 Record allowed and forbidden claims in GSD verification artifacts.
