# generator-capability-selection Specification

## MODIFIED Requirements

### Requirement: Selection output produces a follow-up-ready decision

The system MUST produce either one selected capability slice or an explicit `no-selection` decision. For selections after a previously implemented generator capability, the output MUST also consume the prior capability's implementation status, visual safety, visual delta, capability-effect evidence, baseline-sync status, promotion boundary, and allowed/forbidden claims before selecting another output-affecting capability.

#### Scenario: Capability is selected
- **WHEN** evidence is sufficient and high-impact `unclassified` findings do not block selection
- **THEN** the decision includes selected and rejected candidates, final score table, high-impact `unclassified` review, required Design IR facts, inferred intent, provenance, confidence, ambiguity, generator seam expectations, legacy fallback expectations, prior-capability state if relevant, and verification evidence required for the follow-up implementation change

#### Scenario: Capability is not selected
- **WHEN** evidence is insufficient, prior-capability baseline or promotion boundaries make attribution unsafe, or high-impact `unclassified` findings block selection
- **THEN** the decision is `no-selection` and lists blockers plus follow-up evidence required before capability implementation
