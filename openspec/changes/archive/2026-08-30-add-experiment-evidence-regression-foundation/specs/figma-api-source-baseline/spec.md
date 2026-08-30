## ADDED Requirements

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
