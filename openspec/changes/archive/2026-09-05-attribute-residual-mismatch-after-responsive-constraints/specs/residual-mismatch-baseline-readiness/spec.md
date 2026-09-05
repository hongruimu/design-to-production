## ADDED Requirements

### Requirement: Post-Responsive residual mismatch is attributed before next capability selection

The system SHALL attribute residual mismatch after the Responsive Constraints implementation before selecting Layout Stack or any other next output-affecting `project-generator` capability.

#### Scenario: Post-Responsive evidence is inventoried
- **WHEN** post-Responsive attribution starts
- **THEN** the assessment records the current Responsive Constraints implementation evidence, accepted visual evidence, candidate generated screenshots, visual diff reports, responsive reports, generated-source comparator output, baseline comparison status, viewport, threshold, command, timestamp, and artifact source for every included item

#### Scenario: Region-level residual findings are classified
- **WHEN** a residual visual mismatch region, responsive issue, source drift item, or evidence gap is included
- **THEN** the finding records owner stage, thirteen-layer problem-space category when generator-owned, candidate capability, confidence, evidence path, reason, impact, and blocking status

#### Scenario: Non-generator ownership is preserved
- **WHEN** evidence indicates the earliest responsible stage is source ingest, design-understanding, Design IR, verification-loop, agent-environment, delivery-runner, or generated-source comparison rather than `project-generator`
- **THEN** the finding preserves that owner instead of forcing it into Layout Stack or another generator capability

#### Scenario: High-impact uncertainty remains visible
- **WHEN** evidence cannot distinguish Layout Stack from Responsive Constraints, Typography, Asset and Vector Handling, Token and Theme Emission, source/Design IR gaps, verification scaling, or generated-source drift
- **THEN** the finding remains `unclassified` and records whether it blocks candidate selection, lowers confidence, requires a follow-up probe, or requires an upstream/downstream split

#### Scenario: Next safe action is bounded
- **WHEN** post-Responsive attribution completes
- **THEN** the decision records exactly one next safe action: `ready-to-select-output-capability`, `no-selection`, `split-investigation`, `more-evidence-required`, or `non-generator-follow-up-required`

#### Scenario: Candidate recommendation preserves claim boundaries
- **WHEN** the decision recommends Layout Stack or another candidate for a later implementation change
- **THEN** it records rejected alternatives, required Design IR facts, deterministic generator seam expectations, fallback behavior, visual evidence requirements, generated-source drift expectations, kill criteria, allowed claims, and forbidden claims without implementing or promoting the capability
