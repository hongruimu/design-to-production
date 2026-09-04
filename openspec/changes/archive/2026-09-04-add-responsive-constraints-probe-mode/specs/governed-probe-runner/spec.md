# governed-probe-runner Specification

## MODIFIED Requirements

### Requirement: Probe runner uses governed intervention modes

The system MUST apply only declared and supported probe intervention modes, and MUST support bounded `typography-stabilization-probe`, `layout-stack-probe`, and `responsive-constraints-probe` interventions for candidate evidence collection.

#### Scenario: Noop control mode is requested
- **WHEN** a manifest uses `noop-control`
- **THEN** the runner preserves default generated output and records the source diff classification as control or expected regenerated-source drift only

#### Scenario: Typography stabilization probe mode is requested
- **WHEN** a manifest uses `typography-stabilization-probe` and its generated project root is isolated under the probe artifact root
- **THEN** the runner applies only deterministic typography-related source changes inside the generated project root and records the intervention as expected typography capability drift

#### Scenario: Layout stack probe mode is requested
- **WHEN** a manifest uses `layout-stack-probe` and its generated project root is isolated under the probe artifact root
- **THEN** the runner applies only deterministic layout-stack source changes inside the generated project root and records the intervention as expected layout capability drift

#### Scenario: Responsive constraints probe mode is requested
- **WHEN** a manifest uses `responsive-constraints-probe` and its generated project root is isolated under the probe artifact root
- **THEN** the runner applies only deterministic responsive-constraint source changes inside the generated project root and records the intervention as expected responsive capability drift

#### Scenario: Unsupported intervention mode is requested
- **WHEN** a manifest requests a mode that is not implemented by the runner
- **THEN** the runner reports `unsupported-intervention-mode` and does not edit generated output

#### Scenario: Output-affecting intervention is supported
- **WHEN** a future supported intervention changes generated HTML, CSS, assets, layout, typography, dependencies, or rendering behavior
- **THEN** the runner records the intervention source diff classification before the probe can be ranked

### Requirement: Probe runner records visual and source evidence

The system MUST produce a probe report that separates control evidence, candidate evidence, source drift, visual diff evidence, and claims.

#### Scenario: Visual diff runs
- **WHEN** the runner captures a browser screenshot and compares it to the target or accepted visual baseline
- **THEN** the report records generated project path, browser render evidence, target screenshot, generated screenshot, visual diff path, threshold, viewport, command, timestamp, result, mismatch ratio, and blockers

#### Scenario: Typography candidate ranking is requested
- **WHEN** a typography probe result lacks visual diff evidence or expected typography source diff classification
- **THEN** the runner marks the probe ineligible for candidate ranking

#### Scenario: Layout candidate ranking is requested
- **WHEN** a layout probe result lacks visual diff evidence or expected layout source diff classification
- **THEN** the runner marks the probe ineligible for candidate ranking

#### Scenario: Responsive candidate ranking is requested
- **WHEN** a responsive probe result lacks visual diff evidence or expected responsive source diff classification
- **THEN** the runner marks the probe ineligible for candidate ranking

#### Scenario: Candidate ranking is requested
- **WHEN** a probe result lacks visual diff evidence or source diff classification
- **THEN** the runner marks the probe ineligible for candidate ranking

#### Scenario: Probe result has forbidden claims
- **WHEN** a report attempts to claim capability implementation, promotion, accepted baseline replacement, default generator behavior, or stable mismatch reduction
- **THEN** verification fails before the result can be consumed by a capability selection change
