# generated-source-drift-normalization Delta

## ADDED Requirements

### Requirement: Baseline-sync acceptance requires applied scoped drift decision evidence

Generated-source drift normalization MUST require applied scoped drift decision evidence before generated-source drift can be treated as accepted-baseline-sync eligible.

#### Scenario: Applied decision authorizes baseline-sync eligibility

- **GIVEN** generated-source comparator output contains drift between accepted and candidate generated-source roots
- **AND** a validated baseline-sync drift decision has been applied to the comparator output
- **WHEN** the baseline-sync update path evaluates generated-source policy
- **THEN** non-blocking drift MAY contribute to baseline-sync eligibility only for the candidate and paths named by the applied decision marker
- **AND** the report MUST preserve forbidden claims for promotion, stable mismatch reduction, accepted baseline replacement without official update success, and global generator improvement

#### Scenario: Non-blocking drift lacks applied decision evidence

- **GIVEN** generated-source drift is classified as non-blocking by comparator or candidate evidence
- **WHEN** no applied scoped baseline-sync drift decision marker is present
- **THEN** baseline-sync status MUST remain deferred or blocked
- **AND** accepted baseline artifacts MUST NOT be replaced from generated-source comparator evidence alone

#### Scenario: Baseline-sync accepts exact artifact scope

- **GIVEN** generated-source drift is authorized by an applied scoped decision marker
- **AND** the official baseline update path accepts the candidate
- **WHEN** accepted artifacts are replaced
- **THEN** only artifacts in the explicit accepted scope MAY change
- **AND** package business code, default generator behavior, provider source artifacts, and unrelated accepted artifacts MUST remain unchanged
