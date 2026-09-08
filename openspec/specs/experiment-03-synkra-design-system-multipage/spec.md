# experiment-03-synkra-design-system-multipage Specification

## Purpose

Defines the source contract, evidence expectations, and claim boundaries for Experiment 03: the Synkra Design System + multi-page generation challenge.

## Requirements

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

#### Scenario: Provider source preparation succeeds

- **GIVEN** Experiment 03 has a complete source contract and valid Figma provider credentials
- **WHEN** the provider-refresh workflow runs
- **THEN** it MUST fetch or prepare provider-backed source artifacts for the configured fileKey, selected source node ids, page frames, responsive visual targets, and design-system source frames
- **AND** it MUST write a machine-readable source preparation report with source identity, node names, dimensions, artifact paths, hashes when available, command mode, timestamp, warnings, blockers, allowed claims, and forbidden claims
- **AND** it MUST NOT write accepted baselines, generated project output, or visual-diff acceptance results

#### Scenario: Provider credentials are unavailable

- **GIVEN** Experiment 03 has a complete source contract but provider credentials are unavailable to the agent
- **WHEN** provider-refresh is requested
- **THEN** the workflow MUST fail closed without pretending source artifacts were prepared
- **AND** it MUST provide the exact token-backed command the user can run locally
- **AND** it MUST redact or avoid persisting provider secrets

#### Scenario: Existing source artifacts are reused

- **GIVEN** Experiment 03 source artifacts already exist locally
- **WHEN** the reuse-source workflow runs
- **THEN** it MUST validate the artifacts against the configured fileKey, root node id, selected source node ids, page frame mapping, and required render or metadata files
- **AND** it MUST report missing, mismatched, stale, or unclassified artifacts as blockers instead of silently continuing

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

#### Scenario: Source artifacts are consumed into Design IR evidence

- **GIVEN** Experiment 03 has a passing provider source preparation report
- **WHEN** the Design IR/source-consumption workflow runs
- **THEN** it MUST validate the source preparation report and referenced artifacts before producing Design IR evidence
- **AND** it MUST produce a machine-readable source-consumption report covering all configured routes, page frame mappings, responsive visual targets, design-system source frames, evidence report paths, blockers, and allowed/forbidden claims
- **AND** it MUST write Design System evidence reports for tokens, components, page templates, reuse audit, and `unclassified` findings at the paths declared in `experiment.json`
- **AND** it MUST NOT generate project output, run generated browser visual diff, update accepted baselines, or claim mismatch improvement

#### Scenario: Design IR inference is incomplete

- **GIVEN** Experiment 03 source artifacts do not contain enough evidence for a token, component, page-template, layout, responsive, or semantic inference
- **WHEN** the Design IR/source-consumption workflow records evidence
- **THEN** the missing or ambiguous inference MUST be recorded as an `unclassified` finding with source node provenance, category, reason, suggested owner, and blocking impact
- **AND** the workflow MUST fail closed or report a blocker when required downstream Design IR facts are missing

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

#### Scenario: Source preparation is complete

- **WHEN** Experiment 03 provider source preparation has valid local artifacts and a passing source preparation report
- **THEN** the project MAY claim Experiment 03 source preparation readiness
- **AND** it MUST NOT claim generated page success, low visual mismatch, accepted baseline replacement, stable mismatch reduction, or generator improvement

#### Scenario: Design IR source consumption is complete

- **WHEN** Experiment 03 Design IR/source-consumption evidence exists and passes its workflow gates
- **THEN** the project MAY claim Experiment 03 Design IR source-consumption readiness
- **AND** it MUST NOT claim generated page success, low visual mismatch, accepted baseline replacement, stable mismatch reduction, or generator improvement
