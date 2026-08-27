## MODIFIED Requirements

### Requirement: Experiment 01: Cruip Simple Light Design To Production

The system SHALL implement `REQ-EXP01-CRUIP` as a traceable delivery workflow across the impacted Agent Fabric project boundaries.

#### Scenario: AC-001

- **GIVEN** the approved requirement `REQ-EXP01-CRUIP` and its source artifacts
- **WHEN** the delivery workflow processes the change through source-adapters, design-understanding, project-generator, agent-environment, verification-loop, deployment-adapters, delivery-runner
- **THEN** The source artifact is preserved with stable metadata and traceable file paths.

#### Scenario: AC-002

- **GIVEN** the approved requirement `REQ-EXP01-CRUIP` and its source artifacts
- **WHEN** the delivery workflow processes the change through source-adapters, design-understanding, project-generator, agent-environment, verification-loop, deployment-adapters, delivery-runner
- **THEN** The Design IR v0 includes page, section, text, image, button, layout, spacing, and token fields.

#### Scenario: AC-003

- **GIVEN** the approved requirement `REQ-EXP01-CRUIP` and its source artifacts
- **WHEN** the delivery workflow processes the change through source-adapters, design-understanding, project-generator, agent-environment, verification-loop, deployment-adapters, delivery-runner
- **THEN** A generated Next.js project can run npm run build successfully.

#### Scenario: AC-004

- **GIVEN** the approved requirement `REQ-EXP01-CRUIP` and its source artifacts
- **WHEN** the delivery workflow processes the change through source-adapters, design-understanding, project-generator, agent-environment, verification-loop, deployment-adapters, delivery-runner
- **THEN** Playwright can render the generated page and capture a screenshot.

#### Scenario: AC-005

- **GIVEN** the approved requirement `REQ-EXP01-CRUIP` and a preserved Figma rendered baseline artifact
- **WHEN** the delivery workflow verifies the generated page screenshot
- **THEN** The verification report records baseline-backed visual evidence, diff output when comparison runs, known visual differences, manual follow-up items, and explicit blockers or review gates when baseline comparison cannot pass.

#### Scenario: AC-006

- **GIVEN** the approved requirement `REQ-EXP01-CRUIP` and its source artifacts
- **WHEN** the delivery workflow processes the change through source-adapters, design-understanding, project-generator, agent-environment, verification-loop, deployment-adapters, delivery-runner
- **THEN** The deploy dry-run manifest records provider, mode, artifact path, build command, expected URL fields, and visual evidence propagated from verification.

#### Scenario: AC-007

- **GIVEN** the approved requirement `REQ-EXP01-CRUIP` and its source artifacts
- **WHEN** the delivery workflow processes the change through source-adapters, design-understanding, project-generator, agent-environment, verification-loop, deployment-adapters, delivery-runner
- **THEN** The delivery report links source artifact, Design IR, generated project path, build evidence, browser evidence, baseline-backed visual evidence, and deployment handoff.

#### Scenario: AC-008

- **GIVEN** the approved requirement `REQ-EXP01-CRUIP` and its source artifacts
- **WHEN** the delivery workflow processes the change through source-adapters, design-understanding, project-generator, agent-environment, verification-loop, deployment-adapters, delivery-runner
- **THEN** The workflow does not require building a custom hosting platform.
