## MODIFIED Requirements

### Requirement: Selection output produces a follow-up-ready decision

The system MUST produce either one selected capability slice or an explicit `no-selection` decision. For selections after a previously implemented generator capability, the output MUST also consume the prior capability's implementation status, visual safety, visual delta, capability-effect evidence, baseline-sync status, promotion boundary, allowed/forbidden claims, and region-level residual attribution evidence when available before selecting another output-affecting capability. After a Text/Action Semantics compile slice, the output MUST additionally assess actual DOM/CSS semantic coverage, visual-region fallback reliance, Semantic Coverage Gate status, Raster Fallback Budget status, Visual Diff evidence, generated-source drift, and remaining `unclassified` findings before selecting the next semantic-generation or project-generator slice. After a controlled raster fallback retirement slice, the output MUST additionally assess fallback-retired count, fallback-preserved count, fallback ratio movement, mobile/small-width visual-risk blockers, remaining raster fallback budget, generated-source drift, and whether residual blockers belong to downstream generator implementation, upstream Design IR/source understanding, discovery probe, baseline sync, no-selection, or more-evidence-required.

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

#### Scenario: Post Text/Action Semantics compile assessment gates next slice selection
- **WHEN** Text/Action Semantics compile evidence exists for Experiment 03 fallback-backed sections
- **THEN** the next-slice selection MUST record the count and interpretation of real DOM/CSS semantic facts emitted, visual-region fallback reliance remaining, Semantic Coverage Gate status, Raster Fallback Budget status, Visual Diff evidence status, generated-source drift classification, and remaining `unclassified` findings
- **AND** it MUST classify whether the next smallest safe slice is downstream generator implementation, upstream source-understanding, governed discovery probe, promotion-readiness, baseline-sync, no-selection, or more-evidence-required
- **AND** it MUST NOT treat a visual pass or source-backed text/action overlay as proof of promotion, stable mismatch reduction, accepted baseline replacement, final broad Experiment 03 acceptance, or global generator improvement.

#### Scenario: Post raster fallback retirement assessment gates next slice selection
- **WHEN** controlled fallback-retirement evidence exists for Experiment 03 Text/Action sections
- **THEN** the next-slice selection MUST record retired fallback count, preserved fallback count, remaining `visual-region-fallback` count, fallback ratio movement, mobile/small-width visual-risk findings, Semantic Coverage Gate status, Raster Fallback Budget status, Visual Diff evidence status, generated-source drift classification, and remaining `unclassified` findings
- **AND** it MUST classify remaining blockers such as mobile announcement fallback retirement, internal component semantics, unsupported layout/style semantics, or source-understanding gaps as downstream generator implementation, upstream Design IR/source understanding, governed discovery probe, baseline-sync, no-selection, or more-evidence-required
- **AND** it MUST select exactly one next safe slice or return `no-selection` / `more-evidence-required`
- **AND** it MUST NOT treat fallback retirement, fallback-ratio movement, or a visual pass as proof of promotion, stable mismatch reduction, accepted baseline replacement, final broad Experiment 03 acceptance, or global generator improvement.
