# governed-capability-discovery-probe-workflow Specification

## MODIFIED Requirements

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
