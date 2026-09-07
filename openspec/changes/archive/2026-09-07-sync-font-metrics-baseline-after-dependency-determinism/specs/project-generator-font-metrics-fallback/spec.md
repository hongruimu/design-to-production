# project-generator-font-metrics-fallback Delta

## ADDED Requirements

### Requirement: Font Metrics baseline-sync is explicit after dependency determinism

`Font Metrics and Fallback` MUST require an explicit baseline-sync decision before accepted generated-source, visual baseline, screenshot, or evidence artifacts are updated after dependency determinism.

#### Scenario: Baseline-sync evidence is complete
- **WHEN** Font Metrics candidate evidence includes deterministic generated dependency declarations, generated-source drift classification, browser render evidence, target and generated screenshots, visual diff or mismatch report, threshold, viewport, command, timestamp, and protected-scope review
- **THEN** the baseline-sync decision may choose `accept` for an explicit accepted artifact scope
- **AND** the decision records allowed claims and forbidden claims separately from promotion

#### Scenario: Generated-source drift remains blocking
- **WHEN** generated-source drift is semantic, unrelated, unclassified, or lacks deterministic dependency evidence
- **THEN** the baseline-sync decision MUST choose `reject` or `split-investigation`
- **AND** accepted generated-source and visual baseline artifacts MUST NOT be updated by that change

#### Scenario: Baseline-sync is accepted
- **WHEN** the baseline-sync decision accepts a Font Metrics candidate
- **THEN** only the accepted artifacts named in the decision may be updated
- **AND** the change MUST still forbid capability promotion, stable mismatch reduction, and global generator improvement claims

#### Scenario: Baseline-sync requires user-only provider or token access
- **WHEN** provider credentials, token-only commands, or network access are required to refresh source artifacts or reproduce evidence
- **THEN** the change records the exact command for the user to run and blocks baseline-sync completion until the result is inspected
