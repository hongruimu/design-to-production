# Spec Delta: Experiment 03 Synkra Design System Multipage

## ADDED Requirements

### Requirement: Post-nested-content residual attribution selects the next safe slice

Experiment 03 SHALL require an explicit residual-attribution decision after nested content extraction/rendering evidence exists and before the next output-affecting project-generator or source-understanding capability implementation is selected.

#### Scenario: Consume refreshed nested-content evidence
- **WHEN** nested content extraction/rendering has produced fresh Experiment 03 visual evidence
- **THEN** the attribution decision records each configured page/viewport target, mismatch ratio, threshold, result, target screenshot path, generated screenshot path, visual diff report path, generated source manifest path, and content coverage summary
- **AND** it records whether recovered nested content materially changed the visual matrix or only improved source/content coverage.

#### Scenario: Classify residual mismatch buckets
- **WHEN** the attribution decision evaluates remaining Experiment 03 mismatch
- **THEN** it classifies evidence into candidate buckets including remaining text extraction, component recognition/section structure, section classification, asset/vector rendering, layout composition, responsive behavior, source artifact completeness, and `unclassified`
- **AND** high-impact `unclassified` findings MUST remain visible instead of being silently assigned to a preferred implementation.

#### Scenario: Select exactly one next outcome
- **WHEN** attribution is complete
- **THEN** the decision produces exactly one outcome from `select-for-implementation`, `more-evidence-required`, `split-upstream-downstream`, `reject-candidates`, or `kill-candidate`
- **AND** if a follow-up slice is selected, it records the first implementation seam, required Design IR facts, generator/source-understanding boundary, expected evidence, rejected alternatives, stop/split conditions, and forbidden claims.

#### Scenario: Preserve claim boundaries
- **WHEN** residual attribution selects or rejects a candidate
- **THEN** the decision MUST NOT claim stable mismatch reduction, accepted baseline replacement, generator promotion, global generator improvement, final Experiment 03 acceptance, or completion of any future output-affecting implementation change.
