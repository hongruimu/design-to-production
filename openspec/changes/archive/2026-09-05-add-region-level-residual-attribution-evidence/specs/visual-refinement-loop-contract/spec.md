## ADDED Requirements

### Requirement: Region-level residual attribution evidence is produced from visual artifacts

The visual refinement evidence system SHALL produce deterministic region-level residual attribution from existing visual diff artifacts without modifying generated page output.

#### Scenario: Attribution inputs are recorded
- **WHEN** region-level residual attribution runs
- **THEN** the report records target screenshot path, generated screenshot path, visual diff or mismatch report path, Design IR path, optional section/component bounds source, viewport, render scale, threshold, command, timestamp, and artifact identity

#### Scenario: Residual pixels are mapped to regions
- **WHEN** target and generated screenshots share comparable dimensions or a declared scale transform
- **THEN** residual mismatch is summarized by page section or region with pixel count, region area, mismatch ratio, bounding box, confidence, and evidence paths

#### Scenario: Component-level attribution is attempted safely
- **WHEN** component or source bounds are available from Design IR or generated metadata
- **THEN** residual mismatch may be summarized by component with source id, component role, pixel count, mismatch ratio, confidence, and candidate capability hints

#### Scenario: Missing bounds stay unclassified
- **WHEN** section or component bounds are missing, ambiguous, stale, or cannot be aligned to screenshot coordinates
- **THEN** the report records the finding as `unclassified` with the missing input, confidence impact, and required follow-up instead of forcing a candidate capability

#### Scenario: Candidate hints do not become selections
- **WHEN** attribution output includes candidate capability hints such as Layout Stack, Typography, Asset and Vector Handling, Token and Theme Emission, Responsive Constraints, verification scaling, or source/Design IR gaps
- **THEN** the report labels them as evidence hints only and does not select, implement, promote, or replace baselines for any capability

#### Scenario: Generated output remains unchanged
- **WHEN** region-level attribution evidence is produced
- **THEN** generated project source, generated screenshots, accepted screenshots, accepted baselines, and accepted evidence artifacts are not modified; only derived report artifacts may be written
