## ADDED Requirements

### Requirement: Default workflow contract adoption
The system SHALL make visual refinement contract evaluation the default decision artifact for routine Experiment 01 visual refinement work.

#### Scenario: Surface contract evaluation after workflow run
- **WHEN** the Experiment 01 workflow completes a delivery run
- **THEN** the workflow output includes the visual refinement evaluation artifact path and the current gate decision.

#### Scenario: Evaluate existing delivery artifacts without source ingest
- **WHEN** an agent or operator needs to inspect the latest Experiment 01 visual refinement state
- **THEN** the system can evaluate the existing delivery report, verification report, and artifact paths without refetching Figma source data or regenerating the website.

### Requirement: Ledger-backed daily iteration handoff
The system SHALL support writing routine visual refinement iteration history from contract evaluation outputs.

#### Scenario: Record meaningful workflow evaluation
- **WHEN** a visual refinement workflow evaluation is accepted as the state for the next repair slice
- **THEN** the system can write a ledger entry that records phase, owner package, decision, evidence paths, tests run, and mismatch before/after when known.

#### Scenario: Preserve secret-safe handoff
- **WHEN** evaluation or ledger output is written from token-backed artifacts
- **THEN** the output does not include access tokens, authorization headers, or other secret values.

### Requirement: Agent starts from contract decision
Future visual refinement agents SHALL use the contract decision as the starting point for daily repair work.

#### Scenario: Select next owner phase
- **WHEN** `gateEvaluation.ownerPhase` identifies a blocker phase
- **THEN** the next repair slice is scoped to the owner package for that phase instead of defaulting to visual polish.

#### Scenario: Respect terminal and escalation decisions
- **WHEN** `gateEvaluation.decision` is `rollback-change`, `request-human-review`, `open-new-change`, or `stop-and-archive`
- **THEN** the workflow handoff records that decision and does not silently continue same-change implementation.
