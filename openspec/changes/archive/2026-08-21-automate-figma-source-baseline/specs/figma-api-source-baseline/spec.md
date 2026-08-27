## Purpose

Defines how the system ingests Figma API source artifacts, preserves a rendered PNG baseline, compares generated screenshots against that baseline, and propagates visual evidence through delivery handoff reports.

## ADDED Requirements

### Requirement: Figma source reference input
The system SHALL accept a Figma source reference as either a full Figma URL or explicit file key and node id values.

#### Scenario: Parse Figma URL
- **WHEN** source ingestion receives a valid Figma URL containing a file key and node id
- **THEN** it extracts the file key, node id, and original source URL for downstream metadata.

#### Scenario: Accept direct identifiers
- **WHEN** source ingestion receives explicit file key and node id values without a URL
- **THEN** it uses those values as the selected Figma source reference.

#### Scenario: Reject incomplete reference
- **WHEN** source ingestion receives neither a parseable Figma URL nor both direct identifier values
- **THEN** it fails before artifact writing and reports the missing reference fields without exposing secrets.

### Requirement: Figma API artifact capture
The system SHALL fetch the selected Figma node tree and rendered PNG image through an authorized Figma API flow.

#### Scenario: Capture node tree and PNG baseline
- **WHEN** a valid Figma reference and runtime access token are available
- **THEN** source ingestion writes `figma-node-tree.json`, `figma-frame.png`, and `metadata.json` under `artifacts/<change>/source/`.

#### Scenario: Optional SVG capture
- **WHEN** SVG capture is explicitly requested and the Figma API returns SVG content
- **THEN** source ingestion writes `figma-frame.svg` and records it as an optional artifact.

#### Scenario: Missing credentials
- **WHEN** API-backed ingestion is requested without a runtime Figma access token
- **THEN** source ingestion fails before network access and records no token value in errors, logs, or artifacts.

### Requirement: Traceable source metadata
The system SHALL preserve source artifact metadata that is stable, traceable, and secret-safe.

#### Scenario: Metadata records artifact evidence
- **WHEN** source artifacts are captured
- **THEN** metadata records schema version, source id, source mode, Figma file key, Figma node id, source URL when provided, capture timestamp, artifact paths, byte sizes, SHA-256 hashes, warnings, and any available Figma version fields.

#### Scenario: Metadata omits secrets
- **WHEN** metadata, logs, reports, generated projects, test fixtures, or error messages are written
- **THEN** they do not include Figma access tokens or other secret values.

#### Scenario: Manual fallback is explicit
- **WHEN** local artifacts are preserved without Figma API access
- **THEN** metadata marks the source mode as `manual-fallback` and records warnings for missing automated API evidence.

### Requirement: Design IR source traceability
The system SHALL carry preserved Figma source evidence into Design IR without depending on example-only fixture paths.

#### Scenario: Design IR references Figma source evidence
- **WHEN** Design IR is created from Figma API source metadata
- **THEN** it references the preserved node tree path, baseline image path, metadata path, source mode, and relevant hashes.

#### Scenario: Design IR supports manual fallback evidence
- **WHEN** Design IR is created from manual fallback metadata
- **THEN** it preserves the manual source mode and available artifact references without presenting them as API-fetched evidence.

### Requirement: Baseline-backed visual comparison
The system SHALL use the rendered Figma PNG as the visual baseline when it exists and SHALL compare it against the generated browser screenshot.

#### Scenario: Comparison passes within threshold
- **WHEN** a baseline PNG and generated screenshot exist and the mismatch ratio is at or below `0.01`
- **THEN** verification records visual status `passed`, baseline path, screenshot path, diff path, mismatch metrics, and no visual blocker.

#### Scenario: Comparison needs review above threshold
- **WHEN** a baseline PNG and generated screenshot exist and the mismatch ratio is above `0.01`
- **THEN** verification records visual status `needs-review`, baseline path, screenshot path, diff path, mismatch metrics, and an explicit review gate.

#### Scenario: Comparison cannot run
- **WHEN** a baseline PNG exists but screenshot comparison is skipped, missing, or fails
- **THEN** verification records visual status `failed` or `not-run` with an explicit blocker or review gate.

#### Scenario: No baseline exists
- **WHEN** no Figma baseline is available
- **THEN** verification records visual status `not-run` and explains that baseline-backed comparison was unavailable.

### Requirement: Visual evidence propagation
The system SHALL propagate baseline-backed visual evidence and blockers through deploy dry-run and delivery reports.

#### Scenario: Deploy dry-run includes visual evidence
- **WHEN** a deploy dry-run manifest is created from verification output
- **THEN** it includes baseline path, screenshot path, diff path when produced, visual status, known differences, manual follow-ups, blockers, and review gate state.

#### Scenario: Delivery report includes visual evidence
- **WHEN** a delivery report is created from upstream artifacts
- **THEN** it links source artifacts, Design IR, generated project, baseline image, generated screenshot, diff output, known differences, manual follow-ups, blockers, and review gate state.

#### Scenario: Visual blocker prevents silent readiness
- **WHEN** verification has a visual blocker, failed comparison, missing comparison, or review gate
- **THEN** deploy dry-run and delivery summaries do not silently mark the result as fully ready.

### Requirement: Executable delivery workflow entrypoint
The system SHALL provide a project-local delivery workflow entrypoint that reruns the full source-to-preview-to-report path without ad hoc scripts or hand-written generated page edits.

#### Scenario: Run full local delivery workflow
- **WHEN** a valid Figma source reference is provided to the delivery workflow entrypoint
- **THEN** the workflow ingests or reuses source artifacts, regenerates Design IR, regenerates the web project, builds or runs the generated project, captures a browser screenshot, performs baseline-backed visual comparison, writes deploy dry-run output, and writes the delivery report.

#### Scenario: Generated app is reproducible output
- **WHEN** the delivery workflow regenerates the app from Design IR
- **THEN** the generated app is treated as an output artifact and does not require manual page edits to satisfy the workflow.

#### Scenario: Missing workflow stage blocks completion
- **WHEN** any required stage lacks a callable entrypoint or cannot produce its expected artifact
- **THEN** the delivery workflow records the missing stage as a blocker instead of reporting final delivery readiness.
