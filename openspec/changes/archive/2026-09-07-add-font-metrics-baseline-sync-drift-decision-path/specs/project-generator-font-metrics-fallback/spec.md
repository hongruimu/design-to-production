# project-generator-font-metrics-fallback Delta

## ADDED Requirements

### Requirement: Font Metrics baseline-sync drift decisions are explicit and scoped

`Font Metrics and Fallback` MUST require an explicit, scoped generated-source drift decision before a deterministic Font Metrics replay candidate can be treated as eligible for accepted baseline replacement.

#### Scenario: Scoped Font Metrics drift decision is valid

- **GIVEN** a Font Metrics replay candidate was generated with `font-metrics-baseline-candidate`
- **AND** the candidate includes exact dependency declarations, visual diff evidence, candidate provenance, and generated-source comparison evidence
- **AND** an explicit drift decision binds to the same experiment id, candidate run id, profile, accepted root, candidate root, changed paths, owners, and evidence references
- **WHEN** every changed path is classified as Font Metrics expected drift, metadata/path drift, dependency-deterministic drift, or proven format-only drift
- **THEN** the candidate MAY be evaluated as non-blocking for Font Metrics baseline-sync eligibility
- **AND** the result still MUST NOT claim accepted baseline replacement until a later baseline-sync change updates the exact accepted artifact manifest

#### Scenario: Drift decision is missing or invalid

- **GIVEN** a replay candidate has generated-source drift
- **WHEN** the explicit Font Metrics drift decision is missing, references the wrong run/profile/root, omits a changed path, omits owner or evidence, or lacks required visual/dependency evidence
- **THEN** the candidate MUST remain blocked for accepted baseline replacement
- **AND** accepted generated-source, visual baseline, screenshot, manifest, and evidence artifacts MUST NOT be updated

#### Scenario: Drift is unrelated to Font Metrics

- **GIVEN** a replay candidate includes unrelated semantic output drift, dependency instability, Responsive Constraints drift, Layout Stack drift, or high-impact `unclassified` drift
- **WHEN** baseline-sync eligibility is evaluated
- **THEN** the candidate MUST remain blocked or split for investigation
- **AND** the implementation MUST NOT reclassify unrelated semantic drift as Font Metrics expected drift

#### Scenario: Decision path is implementation-only

- **WHEN** the Font Metrics drift decision path is implemented
- **THEN** default generator behavior and accepted baselines MUST remain unchanged
- **AND** the change MUST forbid Font Metrics promotion, stable mismatch reduction, holdout readiness, accepted baseline replacement, and global generator improvement claims
