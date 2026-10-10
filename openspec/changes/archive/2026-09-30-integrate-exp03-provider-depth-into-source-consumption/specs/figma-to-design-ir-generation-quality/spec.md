## ADDED Requirements

### Requirement: Design IR consumes integrated provider depth evidence for Experiment 03 decisions

Design IR source-consumption SHALL consume integrated provider-depth source evidence and produce an explicit Experiment 03 decision report before downstream generator work is selected.

#### Scenario: Provider depth facts enrich source-consumption evidence
- **WHEN** source-consumption receives provider-depth-backed component-definition or direct-node evidence
- **THEN** it MUST preserve source-backed child, text, action, component, asset, layout-intent, provenance, confidence, ambiguity, and blocker facts where available
- **AND** it MUST keep those facts distinct from visual-region fallback screenshots and generated output evidence.

#### Scenario: Before and after metrics are reported
- **WHEN** Experiment 03 source-consumption is refreshed after provider-depth integration
- **THEN** the report MUST compare before and after metrics for source-backed sections, fallback-backed sections, provider-depth-backed sections, recovered descendants, text descendants, text DOM readiness, component recognition, action facts, asset classification, provider-blocked findings, still-unavailable findings, unsupported findings, unrecoverable findings, and `unclassified` findings.

#### Scenario: Family readiness is reported
- **WHEN** provider-depth evidence is consumed for Experiment 03
- **THEN** the report MUST state readiness or blockers for Header, Footer, Hero, Feature, CTA, FAQ, repeated content, and other section families
- **AND** it MUST identify which family, if any, is ready for a bounded downstream generator slice.

#### Scenario: Decision outcome is explicit
- **WHEN** the Experiment 03 provider-depth consumption milestone completes
- **THEN** the decision report MUST choose exactly one outcome: `go-generator-slice`, `no-go-current-route`, or `provider-data-required`
- **AND** it MUST record the evidence and rationale supporting that outcome.

#### Scenario: Provider depth consumption does not overclaim generator success
- **WHEN** provider-depth source-consumption evidence improves or fails to improve semantic coverage
- **THEN** the system MUST NOT claim generated output changed, raster fallback reduced, visual mismatch improved, stable mismatch reduction, generator promotion, accepted baseline replacement, final broad Experiment 03 acceptance, or global generator improvement.
