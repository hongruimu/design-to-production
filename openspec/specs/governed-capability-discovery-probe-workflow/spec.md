# governed-capability-discovery-probe-workflow Specification

## Purpose
Defines a governed discovery-probe workflow that lets the project generate evidence for choosing the next `project-generator` capability without bypassing visual diff, source-drift, baseline replacement, implementation, or promotion gates.

## Requirements

### Requirement: Discovery probe state is distinct from acceptance states

The system MUST distinguish discovery probes from investigations, capability implementations, and promotion or baseline replacement.

#### Scenario: Selection is blocked but evidence is needed
- **WHEN** generated-source drift, residual attribution, or high-impact `unclassified` findings block direct output capability selection
- **THEN** the workflow may route to a governed `discovery-probe` state that can generate candidate evidence but cannot mark a capability implemented, promoted, or accepted

#### Scenario: Probe is mistaken for implementation
- **WHEN** a probe produces generated output or lower mismatch for a candidate
- **THEN** the workflow records that the evidence supports candidate ranking only and does not establish stable generator behavior, baseline replacement, or promotion

### Requirement: Probe scope is bounded and hypothesis-driven

The system MUST require every discovery probe to state a bounded, falsifiable hypothesis before output-affecting work begins.

#### Scenario: Probe is created
- **WHEN** a discovery probe is planned
- **THEN** it records candidate capability, problem-space category, hypothesis, expected affected regions, experiment scope, write boundary, artifact boundary, kill criteria, and maximum candidate count for the probe batch

#### Scenario: Probe lacks a hypothesis
- **WHEN** a proposed probe cannot state what capability, region, or mismatch class it is testing
- **THEN** the workflow blocks execution and routes back to investigation or requirements clarification

### Requirement: Probe artifacts are isolated

The system MUST isolate discovery probe artifacts from accepted evidence and stable baselines.

#### Scenario: Probe writes outputs
- **WHEN** a discovery probe generates source, screenshots, visual diffs, reports, or candidate artifacts
- **THEN** they are written only to candidate or phase-scoped probe locations and not to `evidence/accepted`, accepted screenshots, accepted manifests, or promoted specs

#### Scenario: Probe attempts accepted baseline mutation
- **WHEN** a probe writes or proposes writes to accepted baseline manifests, accepted generated source, accepted screenshots, or promoted capability specs
- **THEN** the workflow blocks completion and requires a separate promotion or baseline-replacement change

### Requirement: Probe visual evidence is mandatory

The system MUST require visual diff evidence for every output-affecting discovery probe.

#### Scenario: Probe affects generated output
- **WHEN** a discovery probe modifies generated HTML, CSS, assets, layout, typography, components, dependencies, or rendering behavior
- **THEN** completion requires generated project artifacts, browser render evidence, target screenshot, generated screenshot, visual diff or mismatch report, threshold, viewport, command, timestamp, and result

#### Scenario: Visual evidence is missing
- **WHEN** required visual evidence is skipped, pending, blocked, unavailable, deferred, or recorded as follow-up
- **THEN** the probe cannot complete and cannot influence candidate selection

### Requirement: Probe source evidence preserves attribution

The system MUST require source-drift evidence for every discovery probe so capability selection is not polluted by unrelated drift.

#### Scenario: Probe source changes are reviewed
- **WHEN** a discovery probe produces generated-source drift
- **THEN** the probe record classifies each high-impact drift item as expected capability drift, metadata/path drift, dependency lock drift, semantic unrelated drift, or `unclassified`

#### Scenario: Unexpected drift is present
- **WHEN** a probe contains semantic unrelated, dependency-unstable, or high-impact `unclassified` drift
- **THEN** the workflow records it as a blocker, split investigation, or kill criterion before selecting a capability for implementation

### Requirement: Probe exit decision is explicit

The system MUST produce an explicit exit decision after a discovery probe batch, and first-batch probe results MUST NOT be treated as implementation, promotion, baseline replacement, or stable mismatch-improvement evidence.

#### Scenario: Probe batch finishes
- **WHEN** all planned probes have complete visual and source evidence
- **THEN** the decision is one of `select-for-implementation`, `reject-candidates`, `split-upstream-downstream`, or `more-design-evidence-required`, with rejected alternatives and allowed/forbidden claims

#### Scenario: Probe evidence is insufficient
- **WHEN** probe evidence cannot rank candidates without violating claim boundaries
- **THEN** the decision cannot select an implementation candidate and must route to more evidence, split investigation, or candidate rejection

#### Scenario: First batch selects implementation candidate
- **WHEN** the first governed discovery-probe batch exits with `select-for-implementation`
- **THEN** the selected candidate is only authorized for a later implementation change and remains blocked from promotion, accepted baseline replacement, and stable mismatch-improvement claims

### Requirement: Probe claims are constrained

The system MUST constrain what can be claimed from discovery probe evidence.

#### Scenario: Probe supports candidate ranking
- **WHEN** probe evidence is complete and comparable
- **THEN** the workflow may claim that one candidate has stronger evidence under isolated probe conditions

#### Scenario: Probe evidence is overclaimed
- **WHEN** a claim states or implies mismatch improvement, capability implementation, capability completion, promotion, default generator behavior, or accepted baseline replacement
- **THEN** the workflow rejects the claim unless a separate implementation or promotion change provides the required evidence

### Requirement: Probe execution is gate-preserving

The system MUST require visual diff evidence, source drift classification, and explicit claim boundaries for every output-affecting discovery probe before it can influence candidate ranking, and probe execution MUST use a deterministic manifest-backed runner when available.

#### Scenario: Probe produces output-affecting evidence
- **WHEN** a probe changes generated HTML, CSS, assets, layout, typography, components, dependencies, or rendering behavior
- **THEN** the probe records generated project artifacts, browser render evidence, target screenshot, generated screenshot, visual diff or mismatch report, threshold, viewport, command, timestamp, result, and source diff classification

#### Scenario: Probe visual evidence is missing
- **WHEN** a probe skips, defers, blocks, or cannot produce visual diff evidence
- **THEN** the probe cannot be used for candidate ranking and the workflow records the next safe state as evidence-required or blocked

#### Scenario: Probe source drift is unresolved
- **WHEN** source diff classification contains unexpected semantic drift, dependency-unstable drift, or high-impact `unclassified` drift
- **THEN** candidate selection is blocked until the drift is routed to investigation, runner support, or a separate implementation change

#### Scenario: Manifest-backed runner is available
- **WHEN** the project has a governed probe runner and a probe manifest can be expressed for the candidate
- **THEN** the probe is executed through that runner rather than ad hoc generated-source edits or direct default generator mutation
