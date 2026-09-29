## ADDED Requirements

### Requirement: Post internal component semantics assessment gates next slice selection

Generator capability selection SHALL assess archived Experiment 03 internal-component semantic extraction evidence before selecting another semantic-generation or `project-generator` implementation slice.

#### Scenario: Archived internal component evidence is characterized
- **WHEN** the post-internal-component assessment is performed
- **THEN** the decision MUST cite the archived extraction evidence path, refreshed source-consumption report path, total Experiment 03 sections, source-backed section count, fallback-backed section count, extracted internal component count, extracted internal text fact count, action label count, internal asset classification count, remaining `internal component semantics unavailable` count, Semantic Coverage Gate interpretation, Raster Fallback Budget interpretation, and Visual Diff Hard Gate applicability
- **AND** it MUST state that the evidence is upstream source-understanding movement unless a later output-affecting generator change proves generated output movement

#### Scenario: Compile readiness is assessed before implementation selection
- **WHEN** extracted internal component facts are considered for downstream generator compilation
- **THEN** the decision MUST evaluate whether those facts have enough role, text/action, asset, layout intent, provenance, confidence, ambiguity, and `unclassified` evidence to support a smallest deterministic compile seam
- **AND** it MUST classify each considered candidate as downstream generator implementation, upstream source-understanding, governed discovery probe, no-selection, more-evidence-required, or `unclassified-blocked`

#### Scenario: Selection records follow-up boundaries
- **WHEN** the assessment selects a next implementation slice
- **THEN** the decision MUST record selected candidate id, problem-space category, expected metric movement, implementation boundary, protected scopes, required verification gates, Visual Diff Hard Gate requirements, Semantic Coverage Gate expectations, Raster Fallback Budget expectations, generated-source drift classification requirements, rejected alternatives, allowed claims, and forbidden claims
- **AND** it MUST state that the selected follow-up is not promoted, stable mismatch reduction is not proven, accepted baselines are not replaced, final broad Experiment 03 acceptance is not achieved, and global generator improvement is not proven

#### Scenario: Evidence remains insufficient for implementation
- **WHEN** remaining `unclassified` findings, low fact coverage, missing asset/layout evidence, fallback reliance, or ambiguous owner-stage attribution can change the selected candidate or its verification gates
- **THEN** the assessment MUST exit with `more-evidence-required`, `unclassified-blocked`, or `split-required` instead of selecting a downstream implementation slice

#### Scenario: Assessment remains planning-only
- **WHEN** the post-internal-component assessment change is executed
- **THEN** it MUST NOT modify `packages/**`, generated output, accepted baselines, screenshots/source, provider artifacts, visual thresholds, or generated app code
- **AND** it MUST NOT claim implementation completion, promotion, stable mismatch reduction, accepted baseline replacement, visual mismatch improvement, raster fallback reduction, final broad Experiment 03 acceptance, or global generator improvement
