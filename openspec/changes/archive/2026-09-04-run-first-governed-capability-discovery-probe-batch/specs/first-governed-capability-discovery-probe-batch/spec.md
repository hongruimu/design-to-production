## Purpose

Defines the first bounded governed discovery-probe batch for ranking candidate `project-generator` capabilities without promoting behavior, replacing baselines, or bypassing visual/source evidence gates.

## ADDED Requirements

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
