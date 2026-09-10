# Spec Delta: Figma To Design IR Generation Quality

## ADDED Requirements

### Requirement: Nested visible section content preservation
The system SHALL preserve visible text-like and button-like descendants from Figma section, component, and instance subtrees as section-local Design IR content candidates when those descendants are source-backed and visible.

#### Scenario: Preserve nested visible section content
- **WHEN** Design IR is generated from an API-backed Figma node tree containing section, component, or instance descendants with visible text-like or button-like nodes
- **THEN** the Design IR preserves those descendants as section-local generated content candidates with source node id, text value, source bounds, relative bounds when available, role hint, typography/style hints when available, extraction strategy, and confidence
- **AND** the Design IR does not silently drop those descendants merely because the parent section has a coarse semantic kind.

#### Scenario: Deduplicate recovered nested content
- **WHEN** a visible descendant is already represented by an existing section text or button field
- **THEN** nested-content extraction deduplicates it deterministically instead of rendering duplicate visible copy.

#### Scenario: Preserve unresolved nested content as classified evidence
- **WHEN** nested descendants cannot be safely represented as text-like or button-like content
- **THEN** the Design IR records the unresolved case as classified or `unclassified` evidence instead of pretending the content was generated.

### Requirement: Nested content fallback generation
The system SHALL render supported section-local nested content candidates through a deterministic generator fallback when no richer typed renderer exists for the section.

#### Scenario: Render recovered nested section content through fallback
- **WHEN** project generation receives section-local nested content candidates and no richer typed renderer exists for that section
- **THEN** the generated page renders the recovered nested content deterministically within the section using source-backed text, bounds, and style hints
- **AND** the generated page preserves existing fallback behavior for sections without nested content.

#### Scenario: Keep nested content rendering bounded
- **WHEN** nested content rendering cannot preserve asset, component, or layout semantics without a broad compiler rewrite
- **THEN** the generator renders only supported text-like and button-like content and records unsupported semantics for later attribution.
