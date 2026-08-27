## ADDED Requirements

### Requirement: Semi-automated daily visual refinement runner
The system SHALL provide a local daily runner that turns existing visual refinement artifacts into an actionable handoff without performing autonomous code repair.

#### Scenario: Evaluate latest artifacts without rerunning delivery
- **WHEN** an operator runs the daily visual refinement runner for Experiment 01
- **THEN** the runner evaluates existing delivery artifacts without refetching Figma source data, regenerating the website, building the generated app, capturing a new screenshot, or recomputing visual diff.

#### Scenario: Print next action handoff
- **WHEN** the daily runner completes evaluation
- **THEN** it prints machine-readable output containing the evaluation path, owner phase, owner package, decision, evidence paths, and recommended next step.

#### Scenario: Keep repair manual and scoped
- **WHEN** the daily runner identifies a next action
- **THEN** it does not edit business code, does not dispatch autonomous repair agents, and does not open or archive OpenSpec changes automatically.

### Requirement: Optional daily ledger recording
The system SHALL let routine visual refinement evaluations record durable iteration history only when explicitly requested.

#### Scenario: Write ledger on request
- **WHEN** the daily runner is configured to write a ledger entry
- **THEN** it records the evaluated phase, owner package, decision, evidence paths, tests run, and mismatch before/after when known.

#### Scenario: Avoid noisy ledger by default
- **WHEN** the daily runner is used for inspection only
- **THEN** it does not create a ledger entry unless ledger output was explicitly requested.
