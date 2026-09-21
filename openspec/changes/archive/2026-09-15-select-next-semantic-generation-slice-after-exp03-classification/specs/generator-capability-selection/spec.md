## ADDED Requirements

### Requirement: Post-semantic-classification slice selection is evidence-ranked

Generator capability selection SHALL choose the next semantic-generation slice from archived Experiment 03 semantic classification evidence before implementation work begins.

#### Scenario: Select from semantic classification evidence
- **WHEN** the archived classification evidence records section semantic coverage, text DOM readiness, component recognition, and fallback reliance metrics
- **THEN** the selection MUST cite those metrics as the baseline for candidate scoring
- **AND** it MUST compare upstream semantic extraction, downstream semantic rendering for source-backed sections, asset-vs-raster reduction, and bounded layout/component recognition unless the evidence explicitly eliminates one.

#### Scenario: Record candidate scoring and decision
- **WHEN** the next semantic-generation slice is selected
- **THEN** the decision evidence MUST record candidate id, problem-space category, expected metric movement, implementation boundary, verification gates, Visual Diff risk, fallback-budget impact, rejected alternatives, allowed claims, and forbidden claims
- **AND** the decision MUST exit with one of `select-for-implementation`, `more-evidence-required`, `unclassified-blocked`, or `split-required`.

#### Scenario: Preserve implementation and promotion boundaries
- **WHEN** a slice is selected from semantic classification evidence
- **THEN** the selection MUST NOT modify `packages/**`, generated output, accepted baselines, provider artifacts, visual thresholds, or generated app code
- **AND** it MUST NOT claim implementation completion, promotion, stable mismatch reduction, accepted baseline replacement, final broad Experiment 03 acceptance, or global generator improvement.
