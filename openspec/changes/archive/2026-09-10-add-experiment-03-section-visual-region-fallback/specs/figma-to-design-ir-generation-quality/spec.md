# figma-to-design-ir-generation-quality Specification Delta

## ADDED Requirements

### Requirement: Design IR preserves source-backed degraded visual fallbacks for incomplete semantics

The Design IR generation pipeline SHALL preserve explicit degraded visual fallback facts when source semantic extraction is insufficient but source-backed visual evidence exists.

#### Scenario: Section visual-region fallback facts are preserved without semantic promotion

- **GIVEN** a source section has insufficient semantic facts for deterministic component generation
- **AND** source-backed visual-region evidence exists for that section
- **WHEN** Design IR evidence is generated or enriched
- **THEN** the section MAY include an explicit visual-region fallback record with provenance, bounds, artifact reference, confidence, fallback reason, degraded semantic status, and unresolved `unclassified` findings
- **AND** the fallback record MUST NOT be emitted as a recognized semantic component unless a later component-recognition capability proves that contract
- **AND** downstream generators MUST be able to ignore the fallback record and preserve legacy behavior
- **AND** any generator that renders the fallback MUST do so deterministically from the recorded facts and artifact references
