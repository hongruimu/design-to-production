## ADDED Requirements

### Requirement: Recursive Figma section coverage
The system SHALL recursively inspect nested Figma containers to discover logical sections when top-level nodes are generic wrappers.

#### Scenario: Expand generic section container
- **WHEN** Design IR generation receives an API-backed Figma node tree whose root contains a generic container such as `Sections`
- **THEN** it inspects nested children to identify logical landing-page regions instead of treating the wrapper as one ambiguous section.

#### Scenario: Preserve nested ordering and bounds
- **WHEN** nested Figma children are classified as logical sections
- **THEN** the Design IR preserves their source ordering, source node ids, bounds, and section-level traceability.

#### Scenario: Record ambiguous nested regions
- **WHEN** a nested region cannot be confidently classified as a section, content node, or asset node
- **THEN** the Design IR records the ambiguity with source node traceability rather than silently omitting the region.

### Requirement: Generation coverage diagnostics
The system SHALL report section, text, asset, and ambiguity coverage for Figma-derived Design IR.

#### Scenario: Report section coverage
- **WHEN** Design IR is generated from a Figma API node tree
- **THEN** the evidence records discovered section count, classified section count, ambiguous region count, and source-backed section identifiers.

#### Scenario: Report text coverage
- **WHEN** Figma source nodes contain visible text
- **THEN** the evidence records mapped and unmapped text node counts with enough traceability to diagnose omitted text.

#### Scenario: Report asset coverage
- **WHEN** Figma source nodes contain selected or detected complex visual regions
- **THEN** the evidence records exported, linked, failed, and deferred asset counts.

### Requirement: Asset-aware Design IR linkage
The system SHALL link provider-exported Figma assets to Design IR sections without replacing the page with a full-page screenshot.

#### Scenario: Link exported assets by source node
- **WHEN** source artifacts include provider-backed exported node assets
- **THEN** Design IR references those assets from the corresponding section or visual region using source node ids and artifact metadata.

#### Scenario: Record failed asset linkage
- **WHEN** an expected exported asset cannot be linked to a Design IR section or visual region
- **THEN** Design IR records a failed linkage or fallback reason with source node traceability.

#### Scenario: Avoid full-page screenshot implementation
- **WHEN** Design IR contains source-backed assets for complex regions
- **THEN** downstream generation can use those region assets while preserving semantic HTML/CSS for document structure, text, and calls to action.

### Requirement: Section-and-asset quality target
The system SHALL measure whether recursive section extraction and provider-backed assets materially improve Experiment 01 visual quality.

#### Scenario: Compare against latest mismatch evidence
- **WHEN** the Experiment 01 workflow runs after this change
- **THEN** delivery evidence compares the new mismatch ratio against the latest observed `0.5154` mismatch evidence.

#### Scenario: First milestone target
- **WHEN** generated output includes recursive section coverage and provider-backed complex assets
- **THEN** the mismatch ratio is below `0.25` or delivery evidence records concrete known differences tied to omitted sections, failed exports, or deferred visual regions.
