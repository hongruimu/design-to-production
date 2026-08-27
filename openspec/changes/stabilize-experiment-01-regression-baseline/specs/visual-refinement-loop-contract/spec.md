## ADDED Requirements

### Requirement: Regression baseline evaluator
The visual refinement workflow SHALL provide a local regression baseline evaluator that consumes existing evidence and returns deterministic pass or fail results without performing autonomous code repair.

#### Scenario: Evaluate existing visual refinement evidence
- **WHEN** the regression baseline evaluator runs against a configured experiment baseline
- **THEN** it reads the baseline manifest and existing source, Design IR, generated project, environment, verification, delivery, deploy dry-run, and daily-runner evidence paths without refetching source data by default.

#### Scenario: Fail on first responsible phase
- **WHEN** a regression gate fails
- **THEN** the evaluator reports the responsible visual refinement phase, owner package, reason, and supporting evidence paths.

#### Scenario: Preserve manual repair boundary
- **WHEN** the evaluator detects a regression
- **THEN** it does not edit business code, does not regenerate accepted artifacts unless explicitly requested, and does not open or archive OpenSpec changes automatically.

### Requirement: Baseline manifest
The visual refinement workflow SHALL define a machine-readable baseline manifest for accepted experiment evidence.

#### Scenario: Record accepted gates
- **WHEN** an experiment baseline is created or updated
- **THEN** the manifest records source mode expectations, coverage thresholds, runtime requirements, visual thresholds, viewport assumptions, accepted daily-runner decisions, artifact paths, and update notes.

#### Scenario: Support deterministic check mode
- **WHEN** the evaluator runs in check mode
- **THEN** it treats the manifest as read-only and fails rather than modifying accepted thresholds or artifact expectations.

### Requirement: Artifact safety checks
The visual refinement workflow SHALL verify artifact safety before accepting regression evidence.

#### Scenario: Detect secret-like evidence
- **WHEN** accepted evidence files are scanned
- **THEN** token-like secrets, bearer tokens, API keys, and authorization headers cause the regression baseline evaluator to fail with sanitized diagnostics.

#### Scenario: Detect mixed artifact sets
- **WHEN** source metadata, Design IR, verification report, delivery report, or daily-runner evaluation appear to come from inconsistent workflow runs
- **THEN** the evaluator fails with a stale-or-mixed-artifacts reason instead of reporting acceptance.

### Requirement: Explicit baseline update workflow
The visual refinement workflow SHALL separate normal regression checks from intentional baseline updates.

#### Scenario: Update only on explicit request
- **WHEN** an operator runs the normal regression baseline check
- **THEN** accepted baseline expectations are not overwritten.

#### Scenario: Explain accepted baseline changes
- **WHEN** an operator runs an explicit baseline update
- **THEN** the workflow records why the baseline changed, which artifacts changed, old and new visual mismatch values when available, and whether maintainability improved, regressed, or stayed equivalent.
