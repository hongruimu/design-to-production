## ADDED Requirements

### Requirement: Experiment 01 composite visual fidelity evidence
The system SHALL use the Experiment 01 workflow to validate whether hero and feature composite visual-region coverage improves the latest real-token visual baseline.

#### Scenario: Compare against latest composite coverage baseline
- **WHEN** the Experiment 01 workflow runs after composite visual-region coverage improvements
- **THEN** delivery evidence compares the mismatch ratio against the latest real-token `0.0130` baseline.

#### Scenario: Preserve strict visual review gate
- **WHEN** the regenerated page still exceeds the configured `0.01` mismatch threshold
- **THEN** the delivery report remains `needs-review` or blocked and records the remaining known differences.

#### Scenario: Record region-level follow-up evidence
- **WHEN** mismatch remains concentrated in hero, feature, footer, or hero-orbit regions
- **THEN** implementation evidence records the dominant regions and ties follow-up work to concrete source-backed visual gaps.

#### Scenario: Export footer chrome visuals
- **WHEN** footer mismatch is dominated by source-only logo or social icon vectors
- **THEN** the Experiment 01 workflow requests targeted provider exports for those footer chrome nodes instead of relying on hand-authored placeholder icons.
