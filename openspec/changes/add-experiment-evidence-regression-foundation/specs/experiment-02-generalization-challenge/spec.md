## ADDED Requirements

### Requirement: Experiment 02 durable accepted evidence
Experiment 02 SHALL preserve the accepted Landwind source and delivery evidence through a durable baseline manifest without changing the accepted quality measurements.

#### Scenario: Materialize accepted Landwind evidence
- **WHEN** Experiment 02 accepted evidence is materialized in a fresh clone
- **THEN** the provider source snapshot, required exported assets, accepted reports, desktop and mobile evidence, and accepted visual artifacts are retrievable and hash-verifiable without a Figma token.

#### Scenario: Preserve accepted Landwind gates
- **WHEN** the Experiment 02 manifest is created from the accepted local evidence
- **THEN** it preserves the recorded `figma-api` source mode, `10 / 10 / 10` section coverage, `114 / 114 / 0` text coverage, `42 / 42 / 42 / 0 / 0` asset coverage, responsive evidence, `0.009114063539587491` mismatch ratio, and `0.01` product acceptance threshold.

### Requirement: Experiment 02 regression baseline
Experiment 02 SHALL expose an offline regression baseline that distinguishes archive integrity from cached-source regeneration and provider refresh.

#### Scenario: Check Experiment 02 archive integrity
- **WHEN** the Experiment 02 baseline command runs in normal check mode
- **THEN** it verifies required artifacts, hashes, source identity, responsive evidence, maintainability gates, and accepted visual parameters without calling Figma.

#### Scenario: Fail combined baseline on Experiment 02 regression
- **WHEN** Experiment 02 archive or regeneration evidence fails an accepted gate
- **THEN** the aggregate baseline command fails even if Experiment 01 remains passing.

#### Scenario: Keep mobile evidence semantics explicit
- **WHEN** the Experiment 02 baseline evaluates the mobile target
- **THEN** it verifies screenshot capture and horizontal-overflow behavior without presenting the mobile target as a pixel-diff visual baseline.
