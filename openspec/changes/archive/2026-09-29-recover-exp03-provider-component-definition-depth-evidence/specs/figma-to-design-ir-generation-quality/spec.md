## ADDED Requirements

### Requirement: Design IR consumes provider depth recovery evidence

Design IR generation SHALL consume provider-backed component-definition and direct-node-depth evidence for Experiment 03 sections and preserve unresolved provider blockers as first-class source evidence.

#### Scenario: Provider depth evidence enriches source summaries
- **WHEN** source artifacts include component-definition-backed or direct-node-refresh evidence for Header, Footer, Hero, Feature, CTA, FAQ, repeated content, or related blocks
- **THEN** Design IR source summaries MUST preserve usable child, text, action, asset, component, layout-intent, provenance, confidence, and ambiguity facts for downstream semantic extraction
- **AND** it MUST avoid benchmark-specific node-id logic.

#### Scenario: Provider depth coverage is reported by family
- **WHEN** Experiment 03 source-consumption evidence is refreshed after provider depth recovery
- **THEN** the report MUST state, for Header, Footer, Hero, Feature, CTA, FAQ, repeated-content, and other families, whether depth evidence is recovered, partially recovered, provider-blocked, unsupported, unrecoverable, still unavailable, or unclassified
- **AND** it MUST include counts for recovered descendants, component-definition-backed facts, direct-node-refresh facts, component-property facts, recovered asset/component facts, provider-blocked sections, unsupported sections, unrecoverable sections, and remaining `unclassified` findings.

#### Scenario: Provider blockers remain first-class
- **WHEN** a section still lacks usable provider-backed source evidence after depth recovery
- **THEN** Design IR MUST preserve the provider blocker reason instead of treating visual-region fallback, screenshot crops, or generated DOM as semantic source success.

#### Scenario: Provider depth recovery does not imply generated output success
- **WHEN** provider depth evidence improves source-consumption or Design IR evidence
- **THEN** the system MUST NOT claim generated output changed, raster fallback reduced, visual mismatch improved, stable mismatch reduction, generator promotion, accepted baseline replacement, final broad Experiment 03 acceptance, or global generator improvement.
