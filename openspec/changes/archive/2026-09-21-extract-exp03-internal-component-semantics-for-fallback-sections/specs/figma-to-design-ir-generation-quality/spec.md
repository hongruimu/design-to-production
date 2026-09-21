## MODIFIED Requirements

### Requirement: Multi-section Design IR generation
The system SHALL derive a multi-section Design IR from Figma source structure when enough Figma node data is available.

#### Scenario: Derive major landing page sections
- **WHEN** Design IR is generated from an API-backed Experiment 01 Figma node tree containing the Cruip Simple Light page structure
- **THEN** the Design IR includes logical representations for header, hero, product preview, integration graphic area, dark feature section, testimonial, CTA, and footer sections.

#### Scenario: Preserve visible content
- **WHEN** Figma nodes contain visible text, button labels, and footer link labels
- **THEN** the Design IR preserves that content in section-specific nodes instead of replacing it with generic placeholder copy.

#### Scenario: Record incomplete understanding
- **WHEN** a Figma region cannot be confidently mapped to a semantic section, layout intent, or asset reference
- **THEN** the Design IR records an ambiguity or follow-up note for that region instead of silently omitting it.

#### Scenario: Extract internal component semantics for fallback-backed sections
- **WHEN** a fallback-backed Figma section contains source-backed internal children with text, button-like, asset-like, repeated, grouped, or layout-significant structure
- **THEN** Design IR generation MUST extract supported internal component semantic facts including component kind, text role, action role, asset/vector hint, layout intent, provenance, confidence, and ambiguity
- **AND** it MUST attach the facts to the relevant section without requiring downstream generator-specific behavior or experiment-id keying
- **AND** unsupported or ambiguous internal structures MUST remain `unclassified` with source-backed reasons instead of being silently treated as semantic generation success.

#### Scenario: Report semantic coverage movement for internal component extraction
- **WHEN** internal component semantic extraction runs for Experiment 03 fallback-backed sections
- **THEN** source-consumption evidence MUST report movement in component recognition, text/action readiness, section semantic coverage, asset-vs-raster/internal component classification, and remaining `unclassified` findings
- **AND** the evidence MUST NOT claim generated output changes, raster fallback reduction, stable mismatch reduction, promotion, accepted baseline replacement, final broad Experiment 03 acceptance, or global generator improvement.
