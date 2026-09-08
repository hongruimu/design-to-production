# experiment-03-synkra-design-system-multipage Delta

## ADDED Requirements

### Requirement: Experiment 03 Synkra source contract uses explicit placeholders until supplied

The system SHALL define Experiment 03 as the Synkra Design System + multi-page challenge and MUST keep missing provider fields as explicit user-provided placeholders until the user supplies them.

#### Scenario: Source fields are placeholders

- **GIVEN** Experiment 03 has been initialized before Synkra provider details are supplied
- **WHEN** the experiment definition is inspected
- **THEN** it MUST identify missing Figma API fileKey, root/source node ids, page frame node ids, page selection confirmation, viewports, and per-page/per-viewport thresholds as `TODO_USER_PROVIDED*`, `candidate-unverified`, or `placeholder-unverified`
- **AND** the workflow MUST NOT pretend those fields are verified
- **AND** any Community URL MUST be treated as source selection metadata, not as sufficient provider API evidence

#### Scenario: Source fields are supplied later

- **GIVEN** the user supplies Synkra Figma details or cached source artifacts
- **WHEN** Experiment 03 source preparation runs
- **THEN** the workflow MUST validate URL/fileKey/nodeId consistency before source artifacts can be accepted
- **AND** token-backed provider commands MUST be provided for the user to run when credentials are required

### Requirement: Experiment 03 validates Design System and multi-page evidence

Experiment 03 SHALL evaluate Design System and multi-page production generation separately from single-page visual threshold checks.

#### Scenario: Design System evidence is required

- **WHEN** Experiment 03 produces Design IR or generated project output
- **THEN** reports MUST record token, component, typography, asset reuse, layout intent, and unresolved `unclassified` findings
- **AND** missing or ambiguous design-system facts MUST remain visible instead of being silently inferred
- **AND** the experiment definition MUST identify required evidence report locations for tokens, components, page templates, reuse audit, and `unclassified` findings

#### Scenario: Multi-page evidence is required

- **WHEN** Experiment 03 generated output is evaluated
- **THEN** every required route/page MUST have build, browser render, screenshot, and visual comparison evidence or an explicit blocker
- **AND** navigation and shared component consistency MUST be reported separately from per-page visual mismatch
- **AND** visual acceptance MUST be represented as an explicit page × viewport threshold matrix before final acceptance

### Requirement: Experiment 03 prework does not claim generated output quality

Experiment 03 onboarding SHALL separate setup readiness from output quality, baseline acceptance, and generator capability improvement.

#### Scenario: Prework is complete

- **WHEN** Experiment 03 placeholder contracts, workflow plan, and validation gates are initialized
- **THEN** the project MAY claim Experiment 03 prework readiness
- **AND** it MUST NOT claim Synkra source verification, generated page success, low visual mismatch, accepted baseline replacement, stable mismatch reduction, or generator improvement

#### Scenario: Future output is generated

- **WHEN** a future change generates Experiment 03 output
- **THEN** Visual Diff Hard Gate evidence MUST be recorded for every accepted page/viewport
- **AND** generated-source drift, design-system evidence, and multi-page behavior MUST be evaluated before archive or acceptance claims
