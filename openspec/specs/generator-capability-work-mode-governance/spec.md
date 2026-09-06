# generator-capability-work-mode-governance Specification

## Purpose
Defines the durable workflow contract for classifying `project-generator` capability work into governed work modes so implementation, promotion readiness, baseline synchronization, discovery probes, visual evidence, and claim boundaries remain separate and enforceable across future changes.

## Requirements

### Requirement: Generator capability work declares exactly one governed work mode

The system SHALL require every `project-generator` capability change to declare exactly one governed work mode before execution.

The governed work modes are `implementation-iteration`, `promotion-readiness`, `baseline-sync`, and `discovery-probe`.

#### Scenario: Generator capability change declares a valid mode

- **WHEN** a new OpenSpec change affects `packages/project-generator/**`, claims generator capability work, evaluates generator capability readiness, updates accepted generator baselines, or runs generator capability discovery probes
- **THEN** the change records exactly one governed work mode
- **AND** the change records why that mode is appropriate
- **AND** the change records why the other modes are not being performed in the same change

#### Scenario: Generator capability change has ambiguous mode

- **WHEN** a generator capability change cannot be classified into exactly one governed work mode
- **THEN** execution SHALL stop before implementation
- **AND** the change SHALL be split, clarified, or recorded as `unclassified-work-mode` with a blocking rationale

#### Scenario: Non-generator workflow or documentation change

- **WHEN** a change does not affect generator capability work, generator output, capability readiness, accepted generator baselines, or discovery probes
- **THEN** the change may record the work mode as `not-applicable` with a reason

### Requirement: Implementation-iteration mode separates implementation completion from promotion

The system SHALL treat `implementation-iteration` as bounded generator behavior work, not as promotion, accepted baseline replacement, or stable mismatch-reduction proof.

#### Scenario: Implementation iteration changes generated output

- **WHEN** a change in `implementation-iteration` mode modifies generated HTML, CSS, assets, layout, typography, components, dependencies, or rendering behavior
- **THEN** it SHALL declare the selected capability and problem-space category
- **AND** it SHALL preserve a legacy fallback or degraded behavior path
- **AND** it SHALL satisfy the Visual Diff Hard Gate for affected outputs before handoff completion
- **AND** it SHALL classify generated-source drift for affected generated artifacts

#### Scenario: Implementation iteration completes safely

- **WHEN** implementation evidence and required visual evidence pass for the covered fixtures
- **THEN** the system MAY claim implementation completion and visual safety for the covered scope
- **AND** it SHALL NOT claim capability promotion, accepted baseline replacement, stable mismatch reduction, holdout success, or global generator improvement unless a separate mode-specific change proves those claims

### Requirement: Promotion-readiness mode evaluates evidence without changing business code

The system SHALL treat `promotion-readiness` as an evidence evaluation mode for implemented capabilities.

#### Scenario: Promotion readiness evaluates a capability

- **WHEN** a change in `promotion-readiness` mode evaluates a generator capability
- **THEN** it SHALL evaluate Implementation, Visual Safety, Visual Delta, Capability Effect, Generated-Source Drift, Baseline Sync, Holdout or Cross-Experiment Evidence, and Architecture Drift gates
- **AND** it SHALL produce one of `promote`, `defer`, `kill`, `needs-holdout`, `needs-baseline-sync`, or `more-evidence-required`
- **AND** it SHALL record allowed claims, forbidden claims, missing evidence, and next safe action

#### Scenario: Promotion readiness lacks required proof

- **WHEN** any promotion gate is missing, inconclusive, blocked, or negative
- **THEN** the capability SHALL NOT be promoted
- **AND** the change SHALL NOT claim stable mismatch reduction, accepted baseline replacement, or global generator improvement

#### Scenario: Promotion readiness scope is enforced

- **WHEN** a change is in `promotion-readiness` mode
- **THEN** it SHALL NOT modify `packages/**`, generated output, accepted baselines, screenshots, provider source artifacts, or experiment evidence

### Requirement: Baseline-sync mode mutates accepted baselines only with explicit authority

The system SHALL treat `baseline-sync` as accepted baseline mutation work that is separate from generator behavior changes and promotion decisions.

#### Scenario: Baseline sync is authorized

- **WHEN** a change in `baseline-sync` mode updates accepted generated source, screenshots, manifests, mismatch reports, or baseline references
- **THEN** it SHALL cite the prior readiness decision or explicit user-approved baseline-sync scope authorizing the mutation
- **AND** it SHALL record deterministic dependency evidence or normalization evidence
- **AND** it SHALL classify generated-source drift as expected capability drift, dependency drift, metadata drift, format-only drift, semantic output drift, or `unclassified`
- **AND** it SHALL record rollback or previous-baseline reference paths

#### Scenario: Baseline sync is not promotion

- **WHEN** a baseline-sync change completes
- **THEN** the system MAY claim accepted baseline artifacts were updated for the scoped baseline decision
- **AND** it SHALL NOT claim generator behavior changed, stable mismatch reduction was proven, or the capability was promoted unless a separate promotion-readiness decision authorizes those claims

### Requirement: Discovery-probe mode produces ranking evidence without bypassing gates

The system SHALL treat `discovery-probe` as isolated candidate-evidence work, not default generator behavior, promotion, or baseline replacement.

#### Scenario: Discovery probe runs candidate interventions

- **WHEN** a change in `discovery-probe` mode runs candidate probes
- **THEN** it SHALL record the probe hypothesis, intervention mode, fixture scope, isolated output paths, visual diff evidence, generated-source drift classification, ranking inputs, exit decision, allowed claims, and forbidden claims
- **AND** it SHALL keep probe output isolated from accepted baselines and default generator output unless a separate implementation change is created

#### Scenario: Probe evidence is insufficient

- **WHEN** probe visual evidence, source drift classification, or ranking inputs are missing, blocked, unavailable, deferred, or inconclusive
- **THEN** the probe SHALL NOT select a candidate for implementation
- **AND** it SHALL NOT claim capability completion, promotion, accepted baseline replacement, or stable mismatch reduction

### Requirement: Workflow artifacts carry mode-specific fields

The system SHALL require generator capability workflow artifacts to carry enough mode-specific information for future agents to execute without prompt-level caveats.

#### Scenario: OpenSpec proposal is created for generator capability work

- **WHEN** a generator capability OpenSpec change is initialized
- **THEN** the proposal SHALL include a `Generator Capability Work Mode` or equivalent block containing `mode`, `why this mode`, `allowed actions`, `forbidden actions`, `required evidence gates`, `allowed claims`, `forbidden claims`, `output-affecting`, and `stop/split conditions`

#### Scenario: OpenSpec tasks are created for generator capability work

- **WHEN** tasks are generated for a generator capability change
- **THEN** the tasks SHALL include mode-specific checklist items for Characterize, Select, Contract, Implementation, Verification, and Architecture Drift Check
- **AND** the tasks SHALL explicitly mark whether Visual Diff Hard Gate is required or not-applicable

#### Scenario: GSD receives a handoff

- **WHEN** GSD phase planning or execution consumes an OpenSpec generator capability change
- **THEN** GSD SHALL treat the declared work mode as execution context
- **AND** GSD SHALL record evidence against the mode-specific gates
- **AND** GSD SHALL NOT redefine the work mode, weaken OpenSpec requirements, or convert evidence from one mode into claims allowed only by another mode

### Requirement: Deterministic workflow enforcement remains structural

The system SHALL limit Agent Fabric enforcement of generator capability work modes to deterministic structural checks.

#### Scenario: Agent Fabric checks a generator capability change

- **WHEN** Agent Fabric validates a generator capability handoff or generated runtime instructions
- **THEN** it MAY verify that a valid work mode and required structural fields are present
- **AND** it MAY report drift when runtime instructions, templates, policy files, and OpenSpec artifacts disagree
- **AND** it SHALL NOT decide whether visual evidence proves business correctness, stable mismatch reduction, promotion readiness, or accepted baseline replacement
