# project-generator-font-metrics-fallback Delta

## ADDED Requirements

### Requirement: Font Metrics baseline-sync consumes explicit drift decisions

`Font Metrics and Fallback` MUST allow accepted baseline replacement only through a baseline-sync change that consumes explicit scoped generated-source drift decisions and passes all official gates.

#### Scenario: Accepted baseline replacement is authorized

- **GIVEN** a deterministic Font Metrics replay candidate was generated with `font-metrics-baseline-candidate`
- **AND** an explicit generated-source drift decision applies to the same experiment id, candidate run id, profile, accepted root, candidate root, changed paths, owners, and evidence references
- **AND** Visual Diff Hard Gate evidence, dependency determinism evidence, and candidate provenance are complete and passing
- **WHEN** the official baseline update path reports the candidate as eligible
- **THEN** the baseline-sync change MAY update only the accepted artifacts named in the explicit accepted scope
- **AND** the change MUST record the accepted artifact manifest diff and update decision evidence

#### Scenario: Baseline-sync gate fails

- **GIVEN** a Font Metrics replay candidate is evaluated for accepted baseline replacement
- **WHEN** the explicit drift decision is missing or invalid, visual evidence is missing or failing, dependency determinism is missing or failing, official update eligibility is ineligible, unrelated semantic drift is present, or high-impact `unclassified` drift remains open
- **THEN** the baseline-sync decision MUST choose `reject` or `split-investigation`
- **AND** accepted generated-source, visual baseline, screenshot, manifest, provider, and evidence artifacts MUST remain unchanged

#### Scenario: Baseline-sync is not promotion

- **WHEN** a Font Metrics baseline-sync change accepts or rejects a replay candidate
- **THEN** the result MUST preserve separate claims for accepted baseline replacement, capability promotion, stable mismatch reduction, holdout readiness, and global generator improvement
- **AND** the change MUST NOT claim Font Metrics promotion, stable mismatch reduction, holdout readiness, or global generator improvement
