# first-governed-capability-discovery-probe-batch Specification

## Purpose
Defines how the first governed capability discovery probe batch consumes candidate probe evidence after Font Metrics without converting probe output into implementation, promotion, baseline replacement, or stable mismatch-improvement claims.

## Requirements

### Requirement: First probe batch can consume Typography probe evidence

The system MUST allow the first governed capability discovery probe batch to consume a completed `typography-stabilization-probe` result only as candidate-ranking evidence.

#### Scenario: Typography probe evidence is complete
- **WHEN** the Typography probe report contains expected typography source drift, browser render evidence, target and generated screenshots, visual diff report, threshold, viewport, timestamp, and passing or failing result
- **THEN** the batch may use it to compare Typography against other candidates or decide that more evidence is required

#### Scenario: Typography probe evidence is incomplete
- **WHEN** the Typography probe lacks visual diff evidence, source diff classification, or claim boundaries
- **THEN** the batch cannot select Typography and must record the blocker

#### Scenario: Typography probe is overclaimed
- **WHEN** the Typography probe evidence is used to claim stable mismatch reduction, default generator behavior, baseline replacement, implementation completion, or promotion
- **THEN** the batch rejects the claim and requires a separate implementation or promotion change

### Requirement: First probe batch can consume Layout probe evidence

The system MUST allow the first governed capability discovery probe batch to consume a completed `layout-stack-probe` result only as candidate-ranking evidence.

#### Scenario: Layout probe evidence is complete
- **WHEN** the Layout probe report contains expected layout source drift, browser render evidence, target and generated screenshots, visual diff report, threshold, viewport, timestamp, and passing or failing result
- **THEN** the batch may use it to compare Layout against Typography or decide that more evidence is required

#### Scenario: Layout probe evidence is incomplete
- **WHEN** the Layout probe lacks visual diff evidence, source diff classification, or claim boundaries
- **THEN** the batch cannot select Layout and must record the blocker

#### Scenario: Layout probe is overclaimed
- **WHEN** the Layout probe evidence is used to claim stable mismatch reduction, default generator behavior, baseline replacement, implementation completion, or promotion
- **THEN** the batch rejects the claim and requires a separate implementation or promotion change

### Requirement: First probe batch can consume Responsive probe evidence

The system MUST allow the first governed capability discovery probe batch to consume a completed `responsive-constraints-probe` result only as candidate-ranking evidence.

#### Scenario: Responsive probe evidence is complete
- **WHEN** the Responsive probe report contains expected responsive source drift, browser render evidence, target and generated screenshots, visual diff report, threshold, viewport, timestamp, and passing or failing result
- **THEN** the batch may use it to compare Responsive against Typography and Layout or decide that more evidence is required

#### Scenario: Responsive probe evidence is incomplete
- **WHEN** the Responsive probe lacks visual diff evidence, source diff classification, or claim boundaries
- **THEN** the batch cannot select Responsive and must record the blocker

#### Scenario: Responsive probe is overclaimed
- **WHEN** the Responsive probe evidence is used to claim stable mismatch reduction, default generator behavior, baseline replacement, implementation completion, or promotion
- **THEN** the batch rejects the claim and requires a separate implementation or promotion change

### Requirement: First probe batch defines bounded hypotheses

The system MUST define a bounded set of discovery probes before executing output-affecting experiments.

#### Scenario: Probe batch is planned
- **WHEN** the first governed discovery-probe batch is prepared
- **THEN** it includes no more than three candidate hypotheses and records candidate capability, problem-space category, expected affected regions, experiment scope, artifact boundary, and kill criteria for each probe

#### Scenario: Candidate set is over-broad
- **WHEN** the probe batch includes more than three candidates or lacks falsifiable hypotheses
- **THEN** execution is blocked until the batch is reduced or routed back to investigation

### Requirement: Probe execution records visual evidence

The system MUST record visual diff evidence for every output-affecting probe before using it for ranking.

#### Scenario: Probe affects output
- **WHEN** a probe changes generated HTML, CSS, assets, layout, typography, responsive behavior, dependencies, or rendering
- **THEN** the probe record includes generated project artifacts, browser render evidence, target screenshot, generated screenshot, visual diff or mismatch report, threshold, viewport, command, timestamp, result, and blocking status

#### Scenario: Probe visual evidence is missing
- **WHEN** any required visual evidence is missing, skipped, pending, unavailable, deferred, or follow-up
- **THEN** that probe cannot complete and cannot influence the final candidate ranking

### Requirement: Probe execution records source drift classification

The system MUST classify generated-source drift for each probe before ranking candidates.

#### Scenario: Probe source diff exists
- **WHEN** a probe produces generated-source changes
- **THEN** the probe record classifies drift as expected capability drift, metadata/path drift, dependency lock drift, semantic unrelated drift, or `unclassified`

#### Scenario: Probe source drift is unsafe
- **WHEN** a probe contains unexpected semantic drift, dependency-unstable drift, or high-impact `unclassified` drift
- **THEN** the final decision cannot be `select-for-implementation` for that candidate unless the drift is explicitly routed or scoped out with evidence

### Requirement: Probe artifacts remain isolated

The system MUST keep first-batch probe artifacts separate from accepted evidence and stable baselines.

#### Scenario: Probe artifacts are written
- **WHEN** a probe writes generated source, screenshots, visual reports, or metadata
- **THEN** outputs are written only under candidate/probe or phase-scoped artifact paths and not under `evidence/accepted`, accepted screenshots, accepted generated source, baseline manifests, or promoted specs

#### Scenario: Accepted evidence changes
- **WHEN** `evidence/accepted`, accepted screenshots, accepted generated source, baseline manifests, or promoted specs change during the probe batch
- **THEN** completion is blocked unless the change is reverted or split into a separate baseline-replacement or promotion change

### Requirement: Probe batch produces explicit exit decision

The system MUST produce a final exit decision after evaluating the first probe batch.

#### Scenario: Probe batch evidence is sufficient
- **WHEN** all completed probes have comparable visual and source evidence
- **THEN** the final decision is one of `select-for-implementation`, `reject-candidates`, `split-upstream-downstream`, or `more-design-evidence-required`, with rejected alternatives and claim boundaries

#### Scenario: Candidate is selected for implementation
- **WHEN** the decision is `select-for-implementation`
- **THEN** the decision records the selected candidate, required Design IR facts, generator seam expectations, fallback expectations, visual evidence requirements, source drift constraints, and kill criteria for a later implementation change

#### Scenario: Probe evidence is insufficient
- **WHEN** visual evidence, source evidence, or attribution is insufficient
- **THEN** the decision cannot select an implementation candidate and must route to rejection, split investigation, or more design evidence
