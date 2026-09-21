## ADDED Requirements

### Requirement: Capability selection accounts for semantic coverage and raster fallback reduction

Generator capability selection SHALL rank and select candidates using semantic coverage and raster fallback reduction evidence in addition to visual residual evidence.

#### Scenario: Candidate selection consumes fallback-heavy evidence
- **WHEN** candidate selection uses evidence from a fallback-assisted visual pass
- **THEN** the decision MUST classify the fallback dependency, semantic coverage gap, and affected problem-space categories
- **AND** it MUST NOT rank the fallback-heavy result as semantic success or promotion-ready solely because visual mismatch is low.

#### Scenario: Next capability is selected after fallback-heavy evidence
- **WHEN** raster fallback dominates the visual pass and semantic coverage is low
- **THEN** the selected next capability SHOULD target the earliest owner of missing semantic facts before downstream generator compilation
- **AND** rejected alternatives MUST explain why visual-only polishing, baseline replacement, promotion, or broad generator rewrites are unsafe or premature.

### Requirement: Selection decisions define semantic gate impact for follow-up changes

Generator capability selection SHALL state how the selected follow-up is expected to affect Semantic Coverage Gate, Raster Fallback Budget, and Visual Diff Gate.

#### Scenario: Follow-up implementation is recommended
- **WHEN** a selection decision recommends a source-understanding or generator implementation change
- **THEN** it MUST record expected metric movement for section semantic coverage, text DOM coverage, component recognition coverage, asset-vs-raster classification, visual-region fallback ratio, and visual mismatch safety
- **AND** it MUST state that the follow-up cannot claim stable mismatch reduction, promotion, accepted baseline replacement, or final acceptance unless later gates explicitly pass.

#### Scenario: Evidence remains insufficient
- **WHEN** semantic/raster attribution is insufficient to rank candidates
- **THEN** the selection MUST return `more-evidence-required`, `split-upstream-downstream`, or `unclassified-blocked` instead of forcing a candidate.
