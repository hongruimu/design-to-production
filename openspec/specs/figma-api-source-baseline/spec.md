# Spec: Figma API Source Baseline

## Purpose

Defines how the system ingests Figma API source artifacts, preserves a rendered PNG baseline, compares generated screenshots against that baseline, and propagates visual evidence through delivery handoff reports.

## Requirements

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
The system SHALL fetch the selected Figma node tree and rendered PNG image through an authorized Figma API flow, and the node-tree artifact SHALL preserve enough source structure for downstream Design IR generation when the provider returns it.

#### Scenario: Capture node tree and PNG baseline
- **WHEN** a valid Figma reference and runtime access token are available
- **THEN** source ingestion writes `figma-node-tree.json`, `figma-frame.png`, and `metadata.json` under `artifacts/<change>/source/`.

#### Scenario: Capture generation-relevant node structure
- **WHEN** the Figma API returns hierarchy, text, fills, bounds, effects, corner radius, constraints, children, image references, or component metadata for the selected node
- **THEN** source ingestion preserves those fields in the node-tree artifact instead of reducing the artifact to example-only fixture data.

#### Scenario: Optional SVG capture
- **WHEN** SVG capture is explicitly requested and the Figma API returns SVG content
- **THEN** source ingestion writes `figma-frame.svg` and records it as an optional artifact.

#### Scenario: Missing credentials
- **WHEN** API-backed ingestion is requested without a runtime Figma access token
- **THEN** source ingestion fails before network access and records no token value in errors, logs, or artifacts.

#### Scenario: Manual fallback remains lower-confidence evidence
- **WHEN** manual fallback artifacts are used instead of API-backed node-tree capture
- **THEN** metadata marks the source mode as `manual-fallback` and downstream reports can distinguish that evidence from complete provider API evidence.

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

### Requirement: Provider-backed node asset export
The system SHALL export selected Figma nodes as provider-backed visual assets when API credentials and exportable node identifiers are available.

#### Scenario: Export selected complex nodes
- **WHEN** source ingestion receives a Figma API source reference and selected node identifiers for complex visual regions
- **THEN** it requests provider-rendered image exports for those nodes and persists the returned assets under the source artifact tree.

#### Scenario: Record export metadata
- **WHEN** a Figma node asset export is persisted
- **THEN** source metadata records the source node id, source reference, export format, artifact path, byte size, SHA-256 hash, and capture status for that asset.

#### Scenario: Preserve traceability across repeated runs
- **WHEN** the same source reference is ingested again with the same selected node exports
- **THEN** exported asset metadata remains stable enough for downstream Design IR and delivery reports to trace generated visuals back to the Figma source nodes.

#### Scenario: Explicit fallback for unavailable export
- **WHEN** a selected node cannot be exported because credentials, provider support, or returned asset data are unavailable
- **THEN** source metadata records an explicit fallback reason without emitting a fake provider-backed asset or exposing secrets.

### Requirement: Asset export mode safety
The system SHALL distinguish provider-backed exported assets from manual or generated fallback evidence.

#### Scenario: Mark provider-backed assets
- **WHEN** an asset is exported through the Figma API
- **THEN** metadata identifies it as provider-backed evidence rather than manual fallback evidence.

#### Scenario: Do not silently substitute placeholders
- **WHEN** a Figma-derived visual asset export is requested but cannot be completed
- **THEN** source ingestion records the missing export and fallback reason instead of silently replacing it with `/placeholder.svg` or an untraceable generated placeholder.

### Requirement: Portable provider source artifact references
Figma source evidence SHALL expose portable canonical references suitable for durable storage and cached-source regeneration.

#### Scenario: Persist portable source references
- **WHEN** provider source metadata is written for an accepted candidate
- **THEN** canonical node-tree, baseline image, SVG, and exported-asset references are workspace-relative paths or immutable locators with byte sizes and SHA-256 hashes.

#### Scenario: Retain local path as diagnostic only
- **WHEN** the workflow records an absolute local source artifact path
- **THEN** it marks that path as optional diagnostic context and does not require the original workspace location for materialization.

### Requirement: Frozen Figma source reuse
The system SHALL support downstream generation from a previously captured provider-backed Figma source snapshot without presenting the reuse run as a provider refresh.

#### Scenario: Load frozen provider evidence
- **WHEN** cached-source regeneration receives accepted source metadata and its referenced artifacts
- **THEN** it validates their source identity and hashes before deriving Design IR.

#### Scenario: Label source reuse explicitly
- **WHEN** downstream artifacts are regenerated without a Figma API call
- **THEN** the run records reuse-source execution while preserving the original snapshot's provider-backed provenance.

#### Scenario: Reject incomplete frozen source
- **WHEN** accepted source metadata references a missing or hash-mismatched node tree, baseline image, or required exported asset
- **THEN** cached-source regeneration fails at source completeness and does not generate downstream acceptance evidence.

### Requirement: Figma instance component source evidence recovery

The source adapter SHALL preserve or recover provider-backed Figma instance/component source evidence when shallow instance children block downstream Design IR semantics.

#### Scenario: Instance source evidence is preserved
- **WHEN** the Figma API returns instance, component, component set, variant, component property, child, bound, text, fill, image, effect, or component reference data for a selected node or descendant
- **THEN** source ingestion MUST preserve those fields in source artifacts or recovery reports without reducing them to screenshot-only evidence
- **AND** it MUST record provenance linking recovered evidence to file key, node id, source URL when available, capture timestamp, and source mode

#### Scenario: Component evidence requires additional provider access
- **WHEN** deeper component/instance evidence is unavailable from existing artifacts but may be recoverable with provider credentials
- **THEN** the workflow MUST stop and provide a concrete user-run command that uses `FIGMA_ACCESS_TOKEN` without logging or persisting the token
- **AND** it MUST classify the current evidence state as provider-access-required instead of silently falling back to screenshots

#### Scenario: Component evidence remains unavailable
- **WHEN** provider APIs or existing artifacts cannot supply deeper component/instance children or definitions
- **THEN** source ingestion MUST record explicit recovery blockers such as `component-definition-unavailable`, `instance-children-shallow`, `provider-response-omitted-children`, or `unsupported-component-evidence`
- **AND** downstream Design IR reports MUST be able to distinguish those blockers from ordinary semantic extraction misses

#### Scenario: Secret-safe evidence capture is enforced
- **WHEN** provider-backed recovery runs
- **THEN** logs, metadata, reports, errors, generated artifacts, and source evidence MUST NOT include Figma access tokens or other secret values

### Requirement: Figma provider component definition depth evidence

The source adapter SHALL recover or explicitly classify provider-backed component-definition and direct-node-depth evidence when selected Figma nodes expose shallow instances or empty containers that block Design IR semantics.

#### Scenario: Component definition evidence is recovered
- **WHEN** a Figma node has a component reference and provider APIs return a component definition, component set, variant, instance child, component property, text, asset, layout, or bound field for that reference
- **THEN** source ingestion MUST preserve the recovered evidence in source artifacts or recovery reports
- **AND** it MUST record provenance including file key, requested node id, recovered source node id, component id when available, source URL when available, capture timestamp, source mode, and recovery method.

#### Scenario: Direct node depth evidence is recovered
- **WHEN** a previously still-unavailable section can be refreshed through a provider-backed direct node request that returns children or semantic source fields
- **THEN** source ingestion MUST preserve the deeper node evidence without replacing it with screenshot-only fallback evidence
- **AND** it MUST distinguish direct-node-refresh evidence from component-definition evidence.

#### Scenario: Provider access is required
- **WHEN** deeper component-definition or direct-node-depth evidence cannot be determined without provider credentials
- **THEN** the workflow MUST stop and provide a concrete user-run command that uses `FIGMA_ACCESS_TOKEN` without logging or persisting the token
- **AND** it MUST classify the current state as `provider-access-required` rather than silently falling back to screenshots.

#### Scenario: Provider depth evidence remains unavailable
- **WHEN** provider APIs or source artifacts cannot supply component definitions, instance descendants, direct-node children, or usable semantic fields
- **THEN** source ingestion MUST record explicit blockers such as `provider-response-omitted-children`, `component-definition-unavailable`, `unsupported-component-evidence`, or `unrecoverable-source-gap`
- **AND** it MUST keep those blockers distinct from ordinary semantic extraction misses.

#### Scenario: Provider depth recovery remains secret-safe
- **WHEN** provider-backed depth recovery runs or fails
- **THEN** logs, metadata, reports, errors, generated artifacts, and source evidence MUST NOT include Figma access tokens or other secret values.

### Requirement: Provider depth artifacts integrate with source preparation

The Figma source adapter SHALL integrate provider-depth component-definition and direct-node evidence into source-preparation artifacts when deterministic provider-depth inputs are available.

#### Scenario: Provider depth summary is linked to source artifacts
- **WHEN** provider-depth evidence exists for Experiment 03 source nodes, component definitions, direct section nodes, or recovered descendants
- **THEN** source preparation MUST associate that evidence with the relevant file key, requested node id, recovered node id, section family when known, recovery method, source mode, capture timestamp, and artifact provenance
- **AND** it MUST preserve whether the evidence came from component-definition recovery, direct-node refresh, archived summary evidence, or user-supplied provider artifacts.

#### Scenario: Provider depth inputs are missing
- **WHEN** provider-depth integration is requested but required provider artifacts are absent, stale, invalid, or inaccessible without credentials
- **THEN** source preparation MUST record a first-class blocker such as `provider-depth-artifact-missing`, `provider-depth-artifact-invalid`, `provider-access-required`, or `provider-depth-insufficient`
- **AND** it MUST provide a secret-safe user-run command when token-backed provider access is required.

#### Scenario: Raw provider data remains controlled
- **WHEN** provider-depth artifacts are large raw provider responses
- **THEN** source preparation MUST NOT require committing those raw JSON responses
- **AND** it MAY commit small deterministic summaries that omit secrets and preserve enough provenance for reproducible review.

#### Scenario: Provider depth integration remains non-output-affecting
- **WHEN** provider-depth evidence is integrated into source preparation
- **THEN** the source adapter MUST NOT mutate generated app output, accepted baselines, screenshots, visual thresholds, or `packages/project-generator/**` behavior.
