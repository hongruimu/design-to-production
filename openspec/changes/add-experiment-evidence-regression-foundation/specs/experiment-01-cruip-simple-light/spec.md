## ADDED Requirements

### Requirement: Experiment 01 durable accepted evidence
Experiment 01 SHALL not be treated as a portable golden baseline until its required accepted evidence can be materialized and hash-verified from a fresh clone.

#### Scenario: Materialize Experiment 01 accepted evidence
- **WHEN** an operator checks out the repository and materializes accepted evidence without a Figma token
- **THEN** the Experiment 01 source snapshot, baseline manifest, required reports, and required visual evidence are available through their durable locators.

#### Scenario: Reject incomplete Experiment 01 archive
- **WHEN** any required Experiment 01 artifact is missing or fails its accepted size or hash check
- **THEN** the Experiment 01 baseline fails before reporting golden-baseline acceptance.

### Requirement: Experiment 01 cached-source regeneration
Experiment 01 SHALL support downstream regeneration from its frozen provider-backed source snapshot without modifying accepted artifacts.

#### Scenario: Regenerate Experiment 01 offline
- **WHEN** the Experiment 01 cached-source regeneration command runs
- **THEN** it regenerates Design IR, project source, build evidence, screenshot, visual diff, and evaluation without making a Figma API request.

#### Scenario: Preserve Experiment 01 accepted baseline
- **WHEN** regenerated Experiment 01 evidence differs from the accepted result
- **THEN** the command reports the responsible phase and preserves the accepted manifest and artifacts unchanged.
