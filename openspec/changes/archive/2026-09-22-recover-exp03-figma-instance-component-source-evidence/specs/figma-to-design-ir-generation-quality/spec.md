## ADDED Requirements

### Requirement: Design IR consumes recovered Figma instance component evidence

Design IR generation SHALL consume recovered Figma instance/component evidence for fallback-backed Experiment 03 sections and classify remaining evidence gaps explicitly.

#### Scenario: Recovered component evidence enriches source node summaries
- **WHEN** source artifacts include recovered instance/component child evidence for Header, Footer, Hero, Feature, CTA, FAQ, or repeated content blocks
- **THEN** Design IR source summaries MUST preserve usable child text, action, asset, component, layout-intent, provenance, confidence, and ambiguity facts for downstream semantic extraction
- **AND** it MUST avoid benchmark-specific node-id logic

#### Scenario: Key reusable section coverage is reported
- **WHEN** Experiment 03 source-consumption evidence is refreshed after recovery
- **THEN** the report MUST state, for Header, Footer, Hero, Feature, CTA, FAQ, and repeated content blocks, whether deeper child evidence is recovered, partially recovered, provider-blocked, unsupported, or still unavailable
- **AND** it MUST include counts for recovered child-bearing sections, shallow instances, empty source nodes, recovered text/action facts, recovered asset/component facts, and remaining `unclassified` findings

#### Scenario: Unresolved evidence gaps remain first-class
- **WHEN** a section still lacks usable source-backed component evidence after recovery
- **THEN** Design IR MUST preserve an explicit `unclassified` or recovery blocker reason instead of treating visual-region fallback as semantic success

#### Scenario: Source evidence recovery does not imply generated output success
- **WHEN** recovered evidence improves source-consumption or Design IR semantics
- **THEN** the system MUST NOT claim generated output changed, raster fallback reduced, visual mismatch improved, stable mismatch reduction, generator promotion, accepted baseline replacement, final broad Experiment 03 acceptance, or global generator improvement
