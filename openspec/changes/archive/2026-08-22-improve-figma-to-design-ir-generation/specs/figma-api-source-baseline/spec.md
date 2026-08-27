## MODIFIED Requirements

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
