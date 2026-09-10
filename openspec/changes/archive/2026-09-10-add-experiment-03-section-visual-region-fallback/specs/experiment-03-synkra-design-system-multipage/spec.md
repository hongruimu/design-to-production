# experiment-03-synkra-design-system-multipage Specification Delta

## ADDED Requirements

### Requirement: Experiment 03 section visual-region fallback evidence is bounded and traceable

Experiment 03 SHALL allow section-level visual-region fallback evidence only as a bounded degraded fallback for high-residual empty or sparse sections.

#### Scenario: High-residual empty sections use explicit visual-region fallback evidence

- **GIVEN** Experiment 03 visual evidence identifies high-residual sections whose Design IR semantic content is empty or materially sparse
- **WHEN** an implementation change renders those sections with source-backed visual-region fallback
- **THEN** each fallback region MUST record source page or route, source node id when available, viewport or viewport mapping, bounds, artifact path, artifact hash when available, fallback reason, confidence, and degraded semantic status
- **AND** unresolved internal semantics MUST remain visible as `unclassified` or equivalent unresolved evidence
- **AND** the fallback MUST be scoped to section-level regions rather than full-page screenshot substitution
- **AND** generated output MUST preserve traceability to the fallback evidence
- **AND** accepted baselines, accepted screenshots, accepted generated source, generator promotion, and stable mismatch-reduction claims MUST remain unchanged unless separate gates explicitly authorize them
