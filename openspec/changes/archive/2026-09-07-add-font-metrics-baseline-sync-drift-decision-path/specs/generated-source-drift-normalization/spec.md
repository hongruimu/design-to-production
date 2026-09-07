# generated-source-drift-normalization Delta

## ADDED Requirements

### Requirement: Baseline-sync drift decisions are fail-closed and scoped

Generated-source drift normalization MUST support explicit baseline-sync drift decisions without weakening global semantic drift rules.

#### Scenario: Decision is scoped to one candidate

- **GIVEN** a baseline-sync drift decision is supplied for a candidate
- **WHEN** generated-source drift is evaluated
- **THEN** the decision MUST apply only to the named experiment id, candidate run id, profile, accepted root, candidate root, and changed paths
- **AND** unmatched drift MUST remain classified by the default generated-source comparator policy

#### Scenario: Decision authorizes expected capability drift

- **GIVEN** a decision classifies a path as expected capability drift
- **WHEN** the path is output-affecting
- **THEN** the decision MUST include visual evidence references and a passing visual result
- **AND** the generated-source policy MUST preserve forbidden claims for promotion, stable mismatch reduction, accepted baseline replacement, and global generator improvement

#### Scenario: Decision attempts broad semantic weakening

- **GIVEN** a decision attempts to make `semantic-output-drift` globally non-blocking or omits path-level evidence
- **WHEN** the decision is validated
- **THEN** validation MUST fail closed
- **AND** generated-source baseline-sync eligibility MUST remain blocked

#### Scenario: Decision evidence is incomplete

- **GIVEN** a decision omits owner, evidence, dependency determinism, visual evidence for output-affecting drift, or claim boundaries
- **WHEN** candidate gates are evaluated
- **THEN** the drift MUST remain blocking or missing-evidence
- **AND** the report MUST record the missing field and next action
