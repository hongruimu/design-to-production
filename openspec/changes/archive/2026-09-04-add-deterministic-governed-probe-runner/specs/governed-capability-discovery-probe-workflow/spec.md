# governed-capability-discovery-probe-workflow Specification

## MODIFIED Requirements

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
