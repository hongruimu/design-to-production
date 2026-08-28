## 1. Accepted Evidence Contract

- [x] 1.1 In `packages/delivery-runner`, define versioned experiment run and accepted baseline manifest types covering artifact classification, portable locators, sizes, hashes, run identity, gates, runtime fingerprint, and update history; verify focused schema construction tests pass.
- [x] 1.2 In `packages/delivery-runner`, implement canonical workspace-relative path normalization plus deterministic file and generated-source tree hashing with explicit cache exclusions; verify tests cover path separators, ordering, ignored directories, and byte changes.
- [x] 1.3 Add compatibility readers that project existing Experiment 01 and Experiment 02 `v0` reports into candidate `v1` manifest inputs without changing accepted metrics; verify fixture tests preserve recorded source mode, coverage, viewport roles, mismatch ratios, and thresholds.
- [x] 1.4 Define required, optional, regenerable, and local-only artifact semantics in the accepted manifest and verify invalid or ambiguous classifications are rejected.

## 2. Strict Archive Integrity

- [x] 2.1 In `packages/delivery-runner`, add artifact materialization and integrity evaluation that requires every declared required file to exist with the expected kind, size, and SHA-256; verify missing, unreadable, directory-instead-of-file, size mismatch, and hash mismatch tests fail deterministically.
- [x] 2.2 Replace silent missing-evidence skips in baseline evaluation with manifest-aware required/optional behavior and verify required evidence fails while explicitly optional evidence is reported without causing an unrelated failure.
- [x] 2.3 Add run-id and source-identity consistency checks across source, Design IR, environment, verification, delivery, responsive, and evaluation evidence; verify mixed-run and mixed-source fixtures fail at workflow readiness.
- [x] 2.4 Preserve secret scanning for materialized text evidence and verify token-like content fails with sanitized diagnostics that never echo the matched value.
- [x] 2.5 Make build and runtime log references explicitly required or optional and verify the current missing Experiment 02 build-log reference cannot pass as required evidence or be fabricated during migration.

## 3. Portable Evidence Producers

- [x] 3.1 In `packages/source-adapters`, emit portable canonical references for node trees, baselines, SVGs, and exported assets while retaining any absolute path as optional diagnostics; verify API-backed and fallback source metadata tests pass.
- [x] 3.2 In `packages/source-adapters`, validate frozen source artifact identity and hashes before reuse and verify missing or modified node trees, baselines, and required assets fail at source completeness without generating downstream evidence.
- [x] 3.3 In `packages/agent-environment`, record actual Node, npm, Playwright, and Chromium versions plus lockfile and generated-project manifest hashes when available; verify reports remain valid when optional version probes are unavailable.
- [x] 3.4 In `packages/verification-loop`, record baseline/screenshot/diff hashes, logical viewport, compared dimensions, render scale, device scale factor, per-pixel threshold, and product threshold; verify existing comparison behavior and calibrated Experiment 02 values remain unchanged.
- [x] 3.5 In `packages/delivery-runner`, propagate one run identity through all newly written reports and verify source-linked reports produced by one workflow resolve to the same id.

## 4. Accepted Evidence Storage And Migration

- [x] 4.1 Add curated `examples/<experiment>/evidence/accepted/` roots and narrowly scoped regular-Git attributes for accepted structured and binary evidence; verify accepted binaries do not use an LFS filter and unrelated repository files remain unaffected.
- [x] 4.2 Inventory the current Experiment 01 and Experiment 02 local artifacts, classify each as durable, regenerable, optional, or local-only, and verify no `node_modules`, `.next`, package cache, browser download, or temporary server file enters the accepted inventory.
- [x] 4.3 Generate candidate Experiment 01 and Experiment 02 `v1` run manifests and accepted baseline manifests from current `v0` evidence, reporting unresolved files instead of accepting incomplete manifests; verify accepted source and visual measurements match the existing records exactly.
- [x] 4.4 Materialize the reviewed structured and binary evidence into each accepted evidence root using regular Git, then verify every required manifest entry exists and matches its recorded size and hash.
- [x] 4.5 Record generated project source as regenerable evidence with a deterministic accepted tree hash rather than committing installed dependencies or framework caches; verify a clean generated-source tree reproduces the recorded hash.

## 5. Experiment Baseline Commands

- [x] 5.1 Generalize shared baseline manifest loading and integrity evaluation in `packages/delivery-runner` while preserving experiment-specific gate definitions; verify Experiment 01 baseline tests continue to pass without changing accepted thresholds.
- [x] 5.2 Add the Experiment 02 accepted baseline evaluator for source, section/text/asset coverage, desktop and mobile semantics, maintainability, visual metrics, and terminal decision; verify focused tests include each failure phase and preserve `0.009114063539587491` against the `0.01` product gate.
- [x] 5.3 Add `baseline:experiment-02` at the repository root and verify it exits zero only for complete accepted evidence and non-zero for missing, changed, mixed, fallback, or unsafe evidence.
- [x] 5.4 Add `baseline:all` at the repository root and verify it runs Experiment 01 and Experiment 02 checks, preserves both results in output, and exits non-zero when either experiment fails.
- [x] 5.5 Keep archive checks read-only and verify normal baseline commands do not fetch Figma, regenerate artifacts, mutate manifests, or write accepted files.

## 6. Cached-source Regeneration And Baseline Updates

- [x] 6.1 Expose a stable Experiment 01 and Experiment 02 reuse-source command or flag through `delivery-runner` and root scripts; verify it loads accepted source metadata without reading `FIGMA_ACCESS_TOKEN` or invoking Figma client methods.
- [x] 6.2 Write cached-source regeneration outputs under ignored candidate run directories with new run ids and verify accepted evidence roots remain byte-identical after the run.
- [x] 6.3 Regenerate Design IR, project source, build evidence, configured screenshots, visual diffs, responsive evidence, and delivery evaluation from frozen source artifacts; verify candidate reports compare all applicable gates with the accepted manifest.
- [x] 6.4 Add explicit provider-refresh behavior that requires a runtime token and writes candidate evidence without automatic acceptance; verify missing credentials fail before network access and no provider-backed evidence is faked.
- [x] 6.5 Add explicit baseline-update behavior that requires an update reason and a passing candidate, records old/new identities and metrics, and preserves previous manifest history; verify normal check and regeneration modes cannot update the baseline.

## 7. Fresh-clone And Documentation Verification

- [ ] 7.1 Add operator documentation for regular-Git accepted evidence, archive checks, cached-source regeneration, provider refresh, and explicit baseline updates; verify every documented command exists in package scripts or the delivery-runner CLI.
- [ ] 7.2 Add a clean-checkout verification script or documented procedure that materializes accepted evidence, runs `baseline:all`, and runs at least one cached-source regeneration; verify it does not depend on ignored artifacts from the original workspace.
- [ ] 7.3 Update Experiment 01 and Experiment 02 README/retrospective status from local acceptance to durable archive readiness only after clean-checkout verification passes; verify documentation and machine-readable baseline state agree.
- [ ] 7.4 Run `npm --prefix packages/source-adapters test`, `npm --prefix packages/agent-environment test`, `npm --prefix packages/verification-loop test`, and `npm --prefix packages/delivery-runner test`; record pass/fail counts as final change evidence.
- [ ] 7.5 Run `npm run baseline:experiment-01`, `npm run baseline:experiment-02`, `npm run baseline:all`, and the cached-source regeneration verification; record commands, results, run ids, and artifact locations without credentials.
- [ ] 7.6 Run `openspec validate add-experiment-evidence-regression-foundation --strict` and `./node_modules/.bin/agent-fabric verify --target .`; do not mark the change complete until both validations pass.
