# Experiment Evidence Durability And Regression Foundation

Requirement ID: `REQ-EXPERIMENT-EVIDENCE-REGRESSION-FOUNDATION`

Archived OpenSpec change id: `2026-08-30-add-experiment-evidence-regression-foundation`

Readiness: implemented and archived; storage policy amended on 2026-08-30 to keep accepted binary evidence local and ignored.

## Goal

Turn the locally accepted Experiment 01 and Experiment 02 results into strict, hash-verifiable local regression benchmarks before Experiment 03 introduces multi-page and design-system complexity.

The foundation must let a workspace with materialized accepted evidence:

1. Verify artifact existence, identity, hashes, and run consistency without a Figma token.
2. Regenerate Design IR, generated project source, build evidence, browser screenshot, and visual diff from frozen provider-backed source artifacts.
3. Detect regressions across Experiment 01 and Experiment 02 through stable baseline commands.
4. Require an explicit credentialed provider refresh before accepting a new source snapshot.

A fresh Git checkout is only required to install verification dependencies and run the focused clean-checkout contract tests. When ignored accepted evidence is unavailable, clean-checkout verification must report evidence-dependent checks as skipped and must not claim visual-baseline portability.

## Strategic Context

Experiment 01 established the basic Figma-to-Web and visual-refinement loop. Experiment 02 showed that the workflow could process a larger Landwind page with more sections, text, assets, and responsive evidence while meeting the visual acceptance threshold.

The Experiment 02 retrospective initially recommended generalizing the experiment runner before Experiment 03. An adversarial review found a more immediate risk: the accepted artifacts and generated projects are excluded by the repository-wide `.gitignore`, and the existing baseline evaluator does not require every referenced artifact to exist.

The current situation is therefore:

```text
Local workflow acceptance
  ✓ source, generation, build, browser, screenshot, diff, evaluation

Durable evidence archive
  ✗ ignored artifacts and generated output are not available from a fresh clone

Strict regression proof
  ✗ missing referenced files may be skipped instead of failing verification
```

The next implementation should close this evidence gap before building a fully generic experiment platform.

## Evidence-Backed Problem Statement

### Accepted artifacts are not durable

The root `.gitignore` excludes directories named `generated` and `artifacts`. Experiment definitions and documentation are versioned, but the accepted source metadata, Figma node trees, baseline images, provider assets, Design IR, generated project output, screenshots, visual diffs, and evaluation reports remain local ignored files.

Consequences:

- A fresh clone cannot run the current Experiment 01 baseline from repository evidence alone.
- A fresh clone cannot inspect or verify the accepted Experiment 02 result.
- Archive documentation contains paths that are valid only in the original workspace.
- The repository records acceptance claims without preserving all evidence needed to independently verify them.

### Existing baseline checks do not prove file integrity

The current Experiment 01 baseline evaluator reads selected JSON or text evidence files and skips paths that are missing or unreadable. It checks reported values, path consistency, and secret-like content, but it does not require every referenced artifact to exist or match a recorded hash.

The Experiment 02 delivery report references a build log that is not present in the current artifact tree. This state should fail archive-integrity verification rather than remain accepted silently.

### Offline regeneration is supported internally but not productized

`delivery-runner` supports `source.mode = 'reuse'` with an existing metadata path. Experiment workflows do not expose a stable operator-facing reuse-source command, so offline regeneration still depends on direct API calls or ad hoc scripts.

### Full runner generalization is premature

Experiment 01 and Experiment 02 justify extracting common evidence, baseline, viewport, and source-reuse behavior. They do not yet provide enough information to finalize multi-route, design-system, component-variant, or cross-route reuse abstractions. Experiment 03 should help shape those contracts.

## Definitions

### Accepted Source Snapshot

A provider-backed source artifact set whose source identity, provider version when available, file hashes, and acceptance time are recorded in a baseline manifest.

### Local Accepted Artifact

An artifact materialized under an ignored local accepted-evidence root and verified against its workspace-relative locator, recorded size, and hash. It is not guaranteed to be available from another clone.

### Archive Integrity

Verification that every required accepted artifact exists, has the expected size and hash, belongs to the same accepted run, contains no prohibited secret material, and satisfies its schema contract.

### Cached-source Regeneration

A workflow run that reuses a frozen accepted source snapshot without calling Figma, then regenerates downstream Design IR, project source, build evidence, screenshot, diff, and delivery reports.

### Provider Refresh

A credentialed workflow run that retrieves fresh provider evidence. A provider refresh is required before accepting a new source snapshot but is not required for ordinary offline regression checks.

### Accepted Baseline Manifest

A machine-readable document defining the accepted source snapshot, artifact inventory, hashes, quality gates, runtime assumptions, visual parameters, and explicit update policy for one experiment.

## Desired Outcome

After this requirement is implemented:

1. Experiment 01 and Experiment 02 each have a local accepted baseline manifest.
2. Materialized accepted evidence can be verified without a Figma token.
3. Missing files and hash mismatches fail immediately with an owner phase and actionable path.
4. `baseline:experiment-01`, `baseline:experiment-02`, and `baseline:all` provide deterministic non-zero exits on regression.
5. A stable reuse-source command regenerates downstream evidence without a Figma token.
6. Provider refresh and baseline update remain explicit operations that cannot silently overwrite accepted evidence.
7. Large caches and dependency directories are excluded from accepted evidence.
8. Existing Experiment 01 and Experiment 02 `v0` reports remain readable during migration.

## Scope

### In Scope

- Define accepted artifact classes and storage requirements.
- Add workspace-relative locators, sizes, and SHA-256 hashes to accepted artifact manifests.
- Add a run identifier that links reports produced by one execution.
- Fail archive verification when a required referenced artifact is missing or unreadable.
- Fail archive verification when an artifact hash, size, schema, source identity, or run identity does not match the accepted manifest.
- Define whether each referenced log is required evidence or optional local diagnostics.
- Add Experiment 02 and aggregate baseline commands.
- Productize cached-source regeneration through an operator-facing command or flag.
- Separate archive check, cached-source regeneration, and provider refresh modes.
- Record the minimum runtime fingerprint needed to explain regression differences.
- Keep credentials runtime-only and preserve existing redaction checks.
- Add a Git-visible clean-checkout procedure that verifies repository code and reports unavailable local evidence as skipped.
- Document baseline update and artifact-retention rules.

### Out Of Scope

- Do not implement Experiment 03, multi-page routing, design-system extraction, or component reuse metrics in this requirement.
- Do not require a fully generic experiment runner before Experiment 03.
- Do not build a hosted dashboard, database, artifact browser, or observability platform.
- Do not implement automatic visual repair agents.
- Do not perform a production deployment or add a hosting platform.
- Do not recalibrate accepted Experiment 01 or Experiment 02 visual thresholds unless separate evidence justifies a baseline update.
- Do not commit `node_modules`, `.next`, package-manager caches, browser downloads, temporary servers, or arbitrary debug output.
- Do not claim tamper-proof detection of every possible manual-edit or screenshot-substitution strategy.

## Package And Project Boundaries

This is a cross-project contract and must be implemented through package-scoped slices rather than editing protected scopes from one project task.

### `delivery-runner`

Primary responsibilities:

- Accepted baseline manifest and artifact inventory.
- Archive-integrity evaluator.
- Experiment 02 and aggregate baseline commands.
- Run identity and cross-report consistency checks.
- Reuse-source workflow entrypoint or CLI mode.
- Explicit baseline acceptance and update protocol.
- Git-visible repository snapshot verification orchestration.

### `source-adapters`

Supporting responsibilities:

- Emit workspace-relative source artifact references and optional immutable locators when configured.
- Preserve provider source version, source identity, artifact sizes, and hashes.
- Continue excluding credentials from persisted evidence.
- Expose enough source metadata for cached-source regeneration.

### `agent-environment`

Supporting responsibilities:

- Record actual Node and package-manager versions.
- Record Playwright and Chromium versions or revisions when available.
- Record lockfile and generated-project manifest hashes.
- Avoid treating hardware-level provenance as an initial blocker.

### `verification-loop`

Supporting responsibilities:

- Record compared image dimensions, device scale, Pixelmatch threshold, and product mismatch threshold.
- Preserve screenshot and diff hashes in verification evidence or the accepted manifest.
- Reject missing baseline, screenshot, or diff inputs during regeneration verification.

### Root scripts and documentation

- Expose stable operator commands.
- Document artifact storage and materialization.
- Keep experiment README status consistent with machine-readable baseline state.
- Preserve the distinction between local accepted evidence and durable archived evidence.

## Accepted Artifact Policy

Every baseline manifest must classify artifacts into one of the following categories.

### Local Required Evidence

These artifacts must be present and hash-verifiable before a local baseline can pass:

- Experiment definition.
- Accepted baseline manifest.
- Provider-backed source metadata.
- Figma node tree or equivalent frozen raw source artifact.
- Provider baseline image.
- Provider-exported assets required for regeneration.
- Design IR or sufficient source plus generator version evidence to reproduce it.
- Verification report.
- Delivery report.
- Responsive report when required by the experiment.
- Acceptance evaluation.
- Accepted screenshot and visual diff, or an explicit policy requiring them to be regenerated and hash-checked.

### Regenerable Evidence

These artifacts may be regenerated rather than stored in full, but the accepted manifest must record the expected generator inputs and output hashes:

- Generated project source.
- Build output.
- Browser screenshot.
- Visual diff.
- Derived comparison and taxonomy reports.

The policy must be explicit per artifact. An artifact cannot be both absent and implicitly assumed to exist.

### Local-only Evidence

These artifacts must not be required for archive integrity:

- Access tokens or credentials.
- `node_modules`.
- `.next` and other framework caches.
- Package-manager caches.
- Playwright browser downloads.
- Temporary preview server state.
- Ad hoc screenshots and probes.
- Debug logs not declared by the accepted manifest.

## Baseline Verification Model

### Mode 1: Archive Check

Purpose: verify the accepted snapshot without running generation.

Required behavior:

- Require materialized local accepted artifacts.
- Verify every required file exists.
- Verify size and SHA-256.
- Verify source, experiment, and run identity consistency.
- Verify schemas and accepted gate values.
- Scan persisted text evidence for token-like secrets.
- Fail if a report references a required artifact that is not present.

### Mode 2: Cached-source Regeneration

Purpose: prove current code still produces an acceptable result from frozen provider source artifacts.

Required behavior:

- Use `source.mode = 'reuse'` or its stable public equivalent.
- Make no Figma API request.
- Regenerate Design IR and generated project source.
- Install dependencies in an isolated or clean project environment.
- Run the project build.
- Start the preview server and capture configured screenshots.
- Run visual comparison against the accepted provider baseline.
- Produce a new non-acceptance run directory and reports.
- Compare generated metrics against the accepted manifest.
- Avoid overwriting the accepted snapshot.

### Mode 3: Provider Refresh

Purpose: refresh source evidence when intentionally updating or revalidating the accepted source snapshot.

Required behavior:

- Require a runtime Figma token.
- Record the provider source version and newly captured hashes.
- Write a candidate run rather than overwriting accepted evidence.
- Require explicit operator acceptance and an update reason before changing the accepted manifest.
- Preserve the previous accepted manifest or an auditable history entry.

## Functional Requirements

### FR-001: Baseline Manifest Per Experiment

Experiment 01 and Experiment 02 must each have a machine-readable accepted baseline manifest with source identity, artifact inventory, storage locator, size, hash, visual parameters, quality gates, and accepted time.

### FR-002: Portable Artifact References

Canonical persisted paths must be workspace-relative or immutable external locators. Absolute paths may be recorded only as optional local diagnostic context.

### FR-003: Required File Existence

Archive verification must fail when any required manifest artifact is missing, unreadable, or points to a directory when a file is expected.

### FR-004: Artifact Hash And Size Verification

Archive verification must compare materialized artifact size and SHA-256 against the accepted manifest. Mismatches must fail with sanitized artifact identity and owner phase.

### FR-005: Run Consistency

Reports from one execution must share a stable `runId` or equivalent execution identity. Mixed source, Design IR, screenshot, diff, verification, and delivery evidence must fail acceptance.

### FR-006: Explicit Log Semantics

Every referenced build or runtime log must be marked as required accepted evidence or optional local diagnostics. Reports must not claim a required log path when the file was never written.

### FR-007: No Silent Evidence Skips

Baseline readers must not silently ignore missing required evidence. Optional evidence may be skipped only when the manifest explicitly marks it optional.

### FR-008: Experiment 02 Regression Baseline

Expose an Experiment 02 baseline command that validates source mode, source hashes, section/text/asset coverage, responsive evidence, maintainability gates, visual result, decision state, and required artifact integrity.

### FR-009: Aggregate Regression Command

Expose a command that runs Experiment 01 and Experiment 02 archive checks and returns non-zero when either baseline fails.

### FR-010: Cached-source Operator Workflow

Expose a stable command or CLI flag that regenerates an experiment from accepted source metadata without Figma credentials and clearly labels the resulting evidence as reuse-source rather than provider-refresh evidence.

### FR-011: Accepted Snapshot Protection

Archive check and cached-source regeneration must not overwrite accepted artifacts. Baseline updates require an explicit update mode, reason, and candidate comparison.

For baseline update, a "passing candidate" means update-eligible evidence: coverage, runtime, responsive, maintainability, visual, and terminal-decision gates pass or are not applicable. Generated-source hash drift is reviewable when the generated artifact exists. Cached-source candidates must preserve the accepted source identity, while provider-refresh candidates may introduce new source hashes only when the run, delivery report, and report evidence identities are internally consistent.

### FR-012: Credential Safety

Persisted artifacts, manifests, logs, and ledger records must omit Figma tokens and authorization headers. Verification errors must redact secret values.

### FR-013: Minimum Environment Fingerprint

Cached-source regeneration must record actual Node, npm, Playwright, and Chromium versions plus lockfile and generated-project manifest hashes when available.

### FR-014: Minimal Operational Metrics

New run reports must record stage duration and provider request, batch, retry, and failure counts when the stage performs provider operations. This requirement does not introduce an external metrics backend.

### FR-015: Storage Size Guard

Artifact materialization must reject or warn on accidental inclusion of dependency directories, build caches, or unbounded debug output. Storage policy must be reviewable before large artifacts are added.

### FR-016: Backward-compatible Reading

The implementation must continue reading accepted Experiment 01 and Experiment 02 `v0` evidence while producing the new manifest or report version. Migration must not require rerunning Figma merely to interpret existing local evidence.

### FR-017: Documentation State Consistency

Experiment README and retrospective status must distinguish:

- workflow acceptance,
- durable evidence availability,
- archive-integrity status,
- cached-source regeneration status,
- provider-refresh status.

## Acceptance Criteria

- AC-001: A Git-visible clean-checkout snapshot passes repository-code verification and explicitly reports accepted-evidence checks as skipped when ignored local evidence is unavailable.
- AC-002: `baseline:experiment-01` passes only when all required Experiment 01 files exist and match their accepted hashes.
- AC-003: `baseline:experiment-02` passes only when all required Experiment 02 files exist and match their accepted hashes.
- AC-004: `baseline:all` returns zero only when both experiment baselines pass.
- AC-005: Deleting a required screenshot, diff, source artifact, report, or manifest causes the responsible baseline command to fail and name the missing relative path.
- AC-006: Modifying one byte in a required accepted artifact causes hash verification to fail.
- AC-007: Mixing reports or screenshots from different run ids causes baseline verification to fail.
- AC-008: A referenced required build log that does not exist causes verification to fail; optional logs are not treated as accepted evidence.
- AC-009: Cached-source regeneration completes without reading `FIGMA_ACCESS_TOKEN` or making a Figma API request.
- AC-010: Cached-source regeneration rebuilds the project, captures fresh screenshots, produces fresh visual diffs, and compares results with the accepted gates.
- AC-011: Cached-source regeneration writes candidate evidence separately and does not mutate accepted artifacts.
- AC-012: Provider refresh fails clearly when credentials are absent and writes no fake provider-backed acceptance evidence.
- AC-013: Updating an accepted baseline requires an explicit reason, update-eligible quality evidence, internally consistent candidate identities, and preservation of the previous accepted manifest or history record.
- AC-014: Persisted evidence contains no token-like values or authorization headers.
- AC-015: Accepted artifact policy excludes `node_modules`, `.next`, dependency caches, browser downloads, and temporary preview state.
- AC-016: Reports use portable canonical paths and do not require the original `/Users/...` workspace location.
- AC-017: Current Experiment 01 and Experiment 02 `v0` evidence can be migrated or read without changing their measured acceptance values.
- AC-018: Package tests prove missing files are not silently skipped and optional evidence is skipped only when declared optional.
- AC-019: Fresh-clone verification instructions are documented and executable from the repository root.
- AC-020: The implementation does not introduce Experiment 03 component, routing, design-system, dashboard, or automatic-repair behavior.

## Suggested Operator Commands

Exact command names may change during design, but the operator surface should preserve these semantics:

```bash
# Verify locally materialized accepted evidence only
npm run baseline:experiment-01
npm run baseline:experiment-02
npm run baseline:all

# Regenerate from frozen provider source artifacts without Figma access
npm run regenerate:experiment-01 -- --source-mode=reuse
npm run regenerate:experiment-02 -- --source-mode=reuse

# Refresh provider-backed source evidence; requires local token
npm run refresh:experiment-02

# Explicitly compare and accept a candidate baseline
npm run baseline:experiment-02 -- --mode=update --reason="..."
```

Commands must distinguish archive verification, regeneration, provider refresh, and baseline update rather than combining all behaviors behind an ambiguous workflow command.

## Suggested Implementation Slices

### Slice 1: Artifact Policy And Baseline Manifests

Primary boundary: `delivery-runner`, root documentation, and experiment definitions.

- Define local-required, regenerable, and disposable artifact classes.
- Keep accepted binary evidence ignored while retaining typed storage metadata for a possible future external-store integration.
- Add accepted manifests for Experiment 01 and Experiment 02.
- Record current accepted values without changing visual thresholds.
- Correct required versus optional build-log references.

### Slice 2: Strict Archive-integrity Evaluator

Primary boundary: `delivery-runner`.

- Require every manifest artifact to materialize.
- Verify size, SHA-256, schema, source identity, and run consistency.
- Fail rather than skip missing required files.
- Preserve secret scanning and sanitized errors.
- Add negative tests for missing, changed, mixed, and unsafe evidence.

### Slice 3: Experiment 02 And Aggregate Baselines

Primary boundary: `delivery-runner` plus root scripts.

- Generalize only the baseline evaluator behavior shared by Experiment 01 and Experiment 02.
- Keep experiment-specific manifests and gates.
- Add `baseline:experiment-02` and `baseline:all`.
- Avoid building the final multi-experiment runner abstraction in this slice.

### Slice 4: Cached-source Regeneration

Primary boundary: `delivery-runner`.

- Expose the existing reuse source mode through a stable operator command.
- Regenerate Design IR, project, build, screenshot, diff, and reports.
- Write candidate run evidence under a separate run directory.
- Prove the workflow does not call Figma.

### Slice 5: Workspace-relative Paths And Runtime Fingerprint

Separate package-scoped tasks:

- `source-adapters`: workspace-relative source artifact references and provider identity.
- `agent-environment`: actual runtime and browser versions plus manifest hashes.
- `verification-loop`: image dimensions, scale, threshold, and screenshot/diff hashes.
- `delivery-runner`: common run id and report aggregation.

### Slice 6: Repository-only Clean-checkout Verification

Primary boundary: root scripts, documentation, and later CI configuration if approved.

- Materialize only Git-visible files in a clean checkout.
- Install verification dependencies and run focused clean-checkout contract tests.
- Report accepted-evidence and visual-regression checks as skipped when ignored local evidence is absent.
- Run archive checks for both experiments.
- Run at least one cached-source regeneration path.
- Prove ignored caches are not required.
- Record verification output before declaring the foundation complete.

## Metrics

Track before and after implementation:

- Number of accepted required artifacts.
- Number and total size of Git, LFS, external, regenerable, and local-only artifacts.
- Missing required artifact count.
- Hash mismatch count.
- Mixed-run evidence count.
- Archive-check duration.
- Cached-source regeneration duration.
- Build and browser-capture duration.
- Provider request, batch, retry, and failure counts during provider refresh.
- Baseline pass/fail status per experiment.
- Fresh-clone materialization success.

## Risks And Trade-offs

### Repository size

Provider baselines, screenshots, node trees, and exported assets may make ordinary Git history large. The implementation should not force-add every ignored directory without a reviewed storage policy.

### External artifact availability

External storage avoids Git growth but introduces credentials, retention, and availability concerns. Locators must be immutable and hash-verified.

### Premature abstraction

Combining every Experiment 01 and Experiment 02 path into one universal runner may encode single-page assumptions that Experiment 03 immediately invalidates. Extract only behavior with demonstrated common semantics.

### Non-deterministic rendering

Cached-source regeneration may still differ across browser or font revisions. Runtime fingerprints and accepted visual parameters must make those differences diagnosable rather than silently changing thresholds.

### Baseline update friction

Strict baseline protection increases the work required for intentional improvements. That friction is desirable when it produces an auditable reason, candidate comparison, and preserved previous state.

## Open Questions

1. At what future need should local binary evidence move to an external immutable store?
2. Should generated project source remain local and be compared to an accepted hash, or later use external storage?
3. Should accepted screenshots and diffs remain local, be regenerated, or later use external storage?
4. How much of the Experiment 01 `122 MB` local artifact set is actually required for offline regeneration?
5. Should source node trees and provider assets be deduplicated by content hash across experiments and runs?
6. Should repository-only clean-checkout verification run in CI immediately or remain an explicit local release gate?
7. Should the new run manifest extend the visual-refinement ledger or remain a separate delivery-run record?
8. What retention policy should apply to failed candidate runs and large visual artifacts?

## Relationship To Existing Requirements

- `REQ-EXP01-REGRESSION-BASELINE` established the first accepted baseline evaluator but did not guarantee required-file existence.
- `REQ-EXP02-GENERALIZATION` established the Landwind workflow, responsive evidence, comparison, taxonomy, and final local acceptance.
- `REQ-VISUAL-REFINEMENT-LOOP-CONTRACT` provides phase ownership, decision, and iteration concepts that can be reused by the stricter baseline evaluator.
- `REQ-FIGMA-API-BASELINE` defines provider-backed source artifacts and traceability.
- This requirement strengthens those contracts without changing their accepted visual measurements.

## Gate For Experiment 03

Experiment 03 does not need to wait for a completely generic experiment runner or full observability platform. It should wait until:

1. Accepted Experiment 01 and Experiment 02 evidence has a reviewed local storage policy.
2. Required artifacts can be hash-verified when materialized in the current workspace.
3. Missing evidence fails baseline verification.
4. Experiment 02 has a regression baseline and `baseline:all` exists.
5. Cached-source regeneration is exposed as a stable command and does not overwrite accepted evidence.

After these gates pass, create the Experiment 03 requirement for Synkra design-system and multi-page engineering. Component definition, variant, token, and cross-route reuse metrics should be specified there using evidence from the multi-page source rather than inferred entirely from Experiment 02.
