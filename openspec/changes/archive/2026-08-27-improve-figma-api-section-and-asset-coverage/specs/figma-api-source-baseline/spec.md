## ADDED Requirements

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
