## MODIFIED Requirements

### Requirement: Selection output produces a follow-up-ready decision

The system MUST produce either one selected capability slice or an explicit `no-selection` decision. For selections after a previously implemented generator capability, the output MUST also consume the prior capability's implementation status, visual safety, visual delta, capability-effect evidence, baseline-sync status, promotion boundary, allowed/forbidden claims, and region-level residual attribution evidence when available before selecting another output-affecting capability.

#### Scenario: Capability is selected
- **WHEN** evidence is sufficient and high-impact `unclassified` findings do not block selection
- **THEN** the decision includes selected and rejected candidates, final score table, high-impact `unclassified` review, required Design IR facts, inferred intent, provenance, confidence, ambiguity, generator seam expectations, legacy fallback expectations, required fixtures, required visual evidence, required generated-source drift evidence, and forbidden promotion or baseline-replacement claims

#### Scenario: Capability is not selected
- **WHEN** evidence is insufficient, high-impact `unclassified` findings can change ranking, or no candidate passes the agreed threshold
- **THEN** the decision is `no-selection` or `more-evidence-required` and records the missing evidence, blocked candidates, required follow-up, and why implementation must not begin

#### Scenario: Region attribution evidence is consumed
- **WHEN** region-level residual attribution evidence exists for the current candidate baseline
- **THEN** the selection decision records region residual totals, top residual regions, component evidence summary, candidate hints, remaining `unclassified` findings, and how that evidence changes or does not change candidate scores

#### Scenario: Evidence hints do not bypass scoring
- **WHEN** a region attribution report labels a capability as a candidate hint
- **THEN** the selection decision treats the label as evidence input only and still applies weighted scoring, recurrence review, cross-design relevance review, semantic readiness review, migration safety review, and `unclassified` blocking rules

#### Scenario: Selection remains separate from promotion
- **WHEN** the decision selects a capability for implementation
- **THEN** it records that the selected capability is not promoted, stable mismatch reduction is not proven, accepted baselines are not replaced, and a future output-affecting implementation change must satisfy Visual Diff Hard Gate evidence before completion
