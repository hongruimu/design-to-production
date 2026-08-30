## Purpose

Defines how locally materialized experiment evidence remains hash-verifiable and regenerable while Git-visible repository snapshots report evidence-dependent verification honestly when binary evidence is absent.

## Requirements

### Requirement: Accepted artifact classification
The system SHALL classify every accepted experiment artifact as local required evidence, regenerable evidence, or disposable evidence before the experiment can be treated as a verified local regression benchmark.

#### Scenario: Classify required local evidence
- **WHEN** an accepted baseline manifest is created
- **THEN** every source artifact, report, visual artifact, and acceptance record required for local archive verification has a workspace-relative locator, byte size, SHA-256 hash, and required status.

#### Scenario: Classify regenerable evidence
- **WHEN** generated project source, build output, screenshot, diff, or another derived artifact is not stored in full
- **THEN** the manifest marks it regenerable and records the accepted inputs, expected output identity, and regeneration gate.

#### Scenario: Exclude disposable evidence
- **WHEN** the artifact policy evaluates dependency directories, build caches, browser downloads, temporary server state, credentials, or undeclared debug output
- **THEN** it marks them local-only and does not require them for archive integrity.

### Requirement: Accepted baseline manifest
The system SHALL define one machine-readable accepted baseline manifest per experiment using workspace-relative artifact references.

#### Scenario: Record accepted identity and gates
- **WHEN** an experiment baseline is accepted
- **THEN** the manifest records experiment identity, accepted time, source identity, source and baseline hashes, artifact inventory, run identity, runtime fingerprint, visual parameters, quality gates, and baseline update policy.

#### Scenario: Avoid host-specific canonical paths
- **WHEN** a manifest or accepted report persists artifact references
- **THEN** canonical references are workspace-relative paths and any absolute host path is optional diagnostic context only.

### Requirement: Strict archive integrity
The system SHALL fail local archive verification when materialized required accepted evidence is absent, changed, unsafe, or internally inconsistent.

#### Scenario: Reject missing required artifact
- **WHEN** a required manifest artifact is missing, unreadable, or has the wrong file kind
- **THEN** archive verification fails with the responsible phase and portable artifact reference instead of silently skipping the artifact.

#### Scenario: Reject changed artifact
- **WHEN** a required artifact byte size or SHA-256 does not match the accepted manifest
- **THEN** archive verification fails without updating the accepted hash.

#### Scenario: Reject mixed-run evidence
- **WHEN** accepted source, Design IR, visual, verification, delivery, or evaluation evidence has inconsistent run identity or source identity
- **THEN** archive verification fails with a stale-or-mixed-evidence result.

#### Scenario: Reject secret-bearing evidence
- **WHEN** accepted text evidence contains a Figma token, authorization header, API key, password, or equivalent secret pattern
- **THEN** archive verification fails with sanitized diagnostics that do not echo the secret value.

#### Scenario: Enforce declared log semantics
- **WHEN** a report references a build or runtime log
- **THEN** the accepted manifest declares the log required or optional, and verification fails only when a required declared log is unavailable.

### Requirement: Experiment regression command surface
The system SHALL expose deterministic regression commands for Experiment 01, Experiment 02, and the combined accepted experiment set.

#### Scenario: Verify Experiment 02 baseline
- **WHEN** the Experiment 02 baseline command evaluates the accepted Landwind manifest
- **THEN** it verifies archive integrity, provider-backed source identity, section/text/asset coverage, responsive evidence, maintainability gates, accepted visual parameters, and terminal acceptance decision.

#### Scenario: Verify all accepted experiments
- **WHEN** the aggregate baseline command runs
- **THEN** it evaluates Experiment 01 and Experiment 02 and returns non-zero if either baseline fails.

### Requirement: Cached-source regeneration
The system SHALL provide an explicit no-token regeneration mode that rebuilds downstream evidence from frozen provider-backed source artifacts.

#### Scenario: Regenerate without provider access
- **WHEN** an operator runs cached-source regeneration for an accepted experiment
- **THEN** the workflow does not require or read `FIGMA_ACCESS_TOKEN`, makes no Figma API request, and regenerates Design IR, generated project source, build evidence, browser screenshot, visual diff, and reports.

#### Scenario: Isolate candidate evidence
- **WHEN** cached-source regeneration writes new evidence
- **THEN** it writes a candidate run with a new run identity and does not overwrite the accepted snapshot.

#### Scenario: Compare candidate against accepted gates
- **WHEN** cached-source regeneration completes
- **THEN** it reports whether regenerated coverage, runtime, responsive, maintainability, and visual evidence satisfy the accepted manifest.

### Requirement: Explicit provider refresh and baseline update
The system SHALL separate credentialed provider refresh from normal archive checks, cached-source regeneration, and accepted baseline updates.

#### Scenario: Require credentials for provider refresh
- **WHEN** provider refresh is requested without a runtime Figma token
- **THEN** it fails before network access and writes no fake provider-backed acceptance evidence.

#### Scenario: Preserve accepted snapshot during refresh
- **WHEN** a credentialed provider refresh completes
- **THEN** it writes candidate evidence and does not replace the accepted manifest automatically.

#### Scenario: Require explicit baseline acceptance
- **WHEN** an operator accepts candidate evidence as a new baseline
- **THEN** the workflow requires an update reason, records old and new accepted identities and metrics, and preserves an auditable previous manifest or history record.

#### Scenario: Accept reviewed identity drift
- **WHEN** a cached-source or provider-refresh candidate passes every coverage, runtime, responsive, maintainability, visual, and terminal-decision gate but differs from the accepted source or generated-source hashes
- **THEN** baseline update eligibility allows generated-source drift, allows internally consistent provider-refresh source drift, rejects cached-source source drift, and records the resulting identities only through the explicit baseline-update operation.

### Requirement: Minimum reproducibility fingerprint
The system SHALL record the minimum environment and visual fingerprint required to diagnose differences between accepted and regenerated evidence.

#### Scenario: Record execution fingerprint
- **WHEN** build and browser verification run
- **THEN** the evidence records actual Node, package-manager, Playwright, and Chromium versions plus lockfile and generated-project manifest hashes when available.

#### Scenario: Record visual comparison parameters
- **WHEN** a visual comparison runs
- **THEN** the evidence records logical viewport, compared image dimensions, render scale, device scale factor, per-pixel threshold, product mismatch threshold, mismatch pixels, and mismatch ratio.

### Requirement: Backward-compatible evidence migration
The system SHALL continue to interpret accepted Experiment 01 and Experiment 02 `v0` evidence while adopting the new accepted manifest contract.

#### Scenario: Read existing local evidence
- **WHEN** migration reads an existing `v0` source, verification, delivery, responsive, or evaluation report
- **THEN** it preserves the recorded source and quality measurements and reports any missing new integrity fields instead of changing accepted values.

#### Scenario: Require explicit materialization before portable acceptance
- **WHEN** migrated `v0` evidence exists only in ignored local directories
- **THEN** the system may create a candidate accepted manifest but reports only local acceptance after required artifacts have workspace-relative locators and verified hashes.

### Requirement: Repository-only clean-checkout verification
The system SHALL distinguish Git-visible repository verification from accepted-evidence and visual-regression verification.

#### Scenario: Verify Git-visible code without accepted evidence
- **WHEN** clean-checkout verification runs without both accepted baseline manifests in the Git-visible snapshot
- **THEN** it installs required verification dependencies, runs the focused clean-checkout contract tests, reports accepted evidence as skipped, and does not claim visual-baseline portability.

#### Scenario: Verify accepted evidence when explicitly available
- **WHEN** both accepted baseline manifests and their required artifacts are available in the Git-visible snapshot
- **THEN** clean-checkout verification additionally runs the combined baseline and cached-source regeneration checks without a Figma token.
