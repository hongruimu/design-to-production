# project-generator-font-metrics-fallback Delta

## ADDED Requirements

### Requirement: Font Metrics-only baseline candidate replay seam

`Font Metrics and Fallback` MUST provide a deterministic candidate-scoped replay seam that can generate Font Metrics-only output with exact generated runtime dependencies without changing default generator behavior.

#### Scenario: Candidate replay is explicitly scoped

- **GIVEN** the default generator includes multiple implemented capabilities
- **WHEN** Font Metrics-only baseline candidate replay is requested through the explicit replay seam
- **THEN** the generated candidate output MUST include Font Metrics and deterministic generated runtime dependency behavior
- **AND** it MUST exclude later generator capability output such as Responsive Constraints or Layout Stack unless explicitly allowed by that replay contract
- **AND** it MUST NOT change default generator output for normal delivery workflows
- **AND** the replay contract MUST NOT depend on experiment names, file keys, node IDs, or fixture-specific selectors

#### Scenario: Candidate replay evidence is complete

- **WHEN** the Font Metrics-only replay seam produces candidate output for baseline-sync reconsideration
- **THEN** the evidence MUST include generated project artifacts, exact dependency declarations, generated-source drift classification, browser render evidence, target and generated screenshots, visual diff or mismatch report, threshold, viewport, command, timestamp, and artifact paths
- **AND** generated-source drift MUST be classified as Font Metrics-only, metadata/path drift, dependency lock drift, semantic unrelated drift, or `unclassified`
- **AND** accepted generated-source, visual baseline, screenshot, provider, or evidence artifacts MUST NOT be updated by this implementation change
- **AND** the implementation change MUST NOT claim Font Metrics promotion, stable mismatch reduction, accepted baseline replacement, or global generator improvement

#### Scenario: Replay seam cannot isolate Font Metrics-only output

- **GIVEN** the replay seam still emits Responsive Constraints, Layout Stack, unrelated semantic output, dependency instability, or high-impact `unclassified` drift
- **WHEN** the candidate is assessed for Font Metrics-only baseline-sync readiness
- **THEN** the candidate MUST be marked ineligible for baseline-sync
- **AND** the implementation MUST record the blocker and next safe action rather than weakening generated-source or visual evidence gates
