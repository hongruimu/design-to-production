# experiment-03-synkra-design-system-multipage Delta

## MODIFIED Requirements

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

#### Scenario: Generated multi-page output evidence is produced

- **GIVEN** Experiment 03 source preparation and Design IR source-consumption evidence are valid
- **WHEN** the Experiment 03 multi-page generation workflow runs
- **THEN** it MUST generate a runnable project covering every configured route
- **AND** it MUST record generated project artifacts, generated source manifest, dependency determinism evidence, build result, and route coverage
- **AND** it MUST record Design System and shared component/reuse evidence separately from per-page visual mismatch
- **AND** it MUST classify generated-source drift and unresolved output residuals as expected, blocker, or `unclassified`

#### Scenario: Visual Diff Hard Gate covers every configured target

- **GIVEN** Experiment 03 visual acceptance defines page × viewport targets
- **WHEN** generated output is evaluated
- **THEN** every configured page/viewport target MUST record target screenshot, generated screenshot, visual diff or mismatch report, threshold, viewport, command, timestamp, and result
- **AND** skipped, missing, stale, blocked, unavailable, deferred, or above-threshold visual evidence MUST block handoff completion and ready-to-archive
- **AND** OpenSpec validation, Agent Fabric checks, generated-runtime checks, source-consumption evidence, or follow-up notes MUST NOT substitute for visual diff evidence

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

#### Scenario: Generated output evidence is complete

- **WHEN** Experiment 03 generated multi-page output evidence exists and all Visual Diff Hard Gate checks pass
- **THEN** the project MAY claim bounded Experiment 03 generated-output evidence completion for the covered targets
- **AND** it MUST NOT claim stable mismatch reduction, accepted baseline replacement, generator promotion, global generator improvement, or final Experiment 03 acceptance
