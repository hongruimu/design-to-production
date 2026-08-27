## ADDED Requirements

### Requirement: Experiment 01 section and asset coverage evidence
The system SHALL use the Experiment 01 workflow as the end-to-end acceptance surface for recursive Figma section extraction and provider-backed asset coverage.

#### Scenario: Regenerate full evidence chain
- **WHEN** the Experiment 01 workflow runs with Figma API credentials and current source references
- **THEN** it regenerates source metadata, Design IR, generated app, build evidence, browser screenshot, visual diff, deploy dry-run manifest, and delivery report from source-backed artifacts.

#### Scenario: Include coverage metrics in delivery evidence
- **WHEN** the workflow completes Design IR generation and visual verification
- **THEN** the delivery report includes section coverage, text coverage, asset coverage, mismatch ratio, known differences, review gate status, and explicit blockers.

#### Scenario: Preserve maintainable generated structure
- **WHEN** provider-backed assets are rendered in the generated Experiment 01 page
- **THEN** the page keeps semantic sections, visible text, buttons, and layout structure instead of collapsing into a single full-page Figma screenshot.

#### Scenario: Keep review gate active for remaining visual gaps
- **WHEN** visual mismatch remains above the configured threshold after the section and asset coverage improvements
- **THEN** the delivery report remains blocked or needs review and explains the remaining known differences.
