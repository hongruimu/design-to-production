# generator-capability-promotion-decision Specification

## Purpose
Defines the promotion-readiness decision contract for implemented `project-generator` capabilities after dependency determinism, so each capability exits with a clear promote, defer, kill, baseline-sync, or holdout route instead of another generic evaluation loop.

## Requirements

### Requirement: Capability promotion decisions are explicit and per-capability

The system MUST produce a separate lifecycle decision for each implemented generator capability before treating it as stable behavior or selecting broad follow-up work.

#### Scenario: Implemented capabilities are reviewed
- **WHEN** promotion readiness is assessed after dependency determinism
- **THEN** Font Metrics, Responsive Constraints, and Layout Stack each receive exactly one decision of `promote`, `defer`, `kill`, `baseline-sync-required`, or `holdout-required`
- **AND** each decision records the evidence and blockers that make other decision states invalid

#### Scenario: Evidence is insufficient for promotion
- **WHEN** required promotion evidence is missing, stale, indirect, contaminated, or blocked by high-impact `unclassified` findings
- **THEN** the capability MUST NOT be promoted
- **AND** the decision routes to `defer`, `baseline-sync-required`, `holdout-required`, or `kill` with a concrete next action

### Requirement: Promotion decisions preserve gate separation

The system MUST evaluate implementation completion, visual safety, visual delta, capability effect, baseline-sync readiness, holdout coverage, and promotion as separate gates.

#### Scenario: Visual threshold passes
- **WHEN** a capability has fresh visual evidence under the mismatch threshold
- **THEN** the decision may use that evidence for visual safety
- **AND** it MUST NOT treat visual safety alone as proof of stable mismatch reduction, promotion, or accepted baseline replacement

#### Scenario: Generated-source drift remains
- **WHEN** generated-source drift is still blocking or only classified for implementation completion
- **THEN** baseline replacement and promotion remain forbidden unless a separate baseline-sync decision accepts the drift

#### Scenario: Capability effect is neutral or unproven
- **WHEN** region delta, holdout, or cross-experiment evidence does not prove the capability caused a meaningful improvement
- **THEN** the decision MUST choose `defer`, `holdout-required`, or `kill` instead of `promote`

### Requirement: Decision artifacts define next concrete work

The system MUST turn each non-terminal capability decision into a concrete next change type rather than an open-ended evaluation.

#### Scenario: Baseline sync is required
- **WHEN** a capability is blocked by accepted generated-source, screenshot, or baseline drift
- **THEN** the decision records a `baseline-sync` follow-up with the exact baseline scope, forbidden claims, and evidence required before accepted artifacts can change

#### Scenario: Holdout evidence is required
- **WHEN** a capability is visually safe on derivation experiments but lacks generalization evidence
- **THEN** the decision records a `discovery-probe` or holdout verification follow-up with the benchmark source, contamination boundary, and expected pass/fail criteria

#### Scenario: Capability is killed or deferred
- **WHEN** a capability lacks sufficient effect, requires hidden Design IR intent, or adds disproportionate complexity
- **THEN** the decision records why it is killed or deferred and what evidence would be required to reconsider it

### Requirement: Promotion decisions enforce claim boundaries

The system MUST state allowed and forbidden claims for every capability decision.

#### Scenario: Capability is promoted
- **WHEN** a capability is marked `promote`
- **THEN** the decision records the exact promoted scope, required fallback behavior, regression coverage, holdout or cross-experiment rationale, generated-source/baseline-sync state, architecture drift result, and remaining forbidden claims

#### Scenario: Capability is not promoted
- **WHEN** a capability is marked `defer`, `kill`, `baseline-sync-required`, or `holdout-required`
- **THEN** the decision forbids stable mismatch reduction, global generator improvement, accepted baseline replacement, and stable production capability claims for that capability
