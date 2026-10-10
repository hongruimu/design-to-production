# generator-capability-selection Specification

## Purpose
Defines the planning-time contract for selecting the first systematic `project-generator` capability slice from evidence, attribution, and explicit `unclassified` handling before any generator behavior changes are implemented.

## Requirements

### Requirement: Capability selection requires minimum evidence characterization

The system MUST characterize the minimum evidence set before selecting the first generator capability slice.

#### Scenario: Available evidence is characterized
- **WHEN** the capability selection change is prepared
- **THEN** it records the current `project-generator` structure summary, current test summary, available Experiment 01 and Experiment 02 accepted evidence, baseline manifests, regression reports, architecture constraints, and generated source or report references needed for owner-stage attribution

#### Scenario: Missing evidence is not treated as neutral
- **WHEN** any minimum evidence item is unavailable
- **THEN** the selection output records the missing item as a limitation and explains its effect on confidence and selection safety

### Requirement: Attribution records identify the earliest responsible owner stage

The system MUST represent observed mismatches, failures, and generation gaps as attribution records before scoring generator capabilities.

#### Scenario: Attribution record contains required fields
- **WHEN** an observed mismatch, failure, or generation gap is included in selection evidence
- **THEN** the attribution record includes `id`, `source`, `stage`, `category`, `candidateCapability`, `confidence`, `evidence`, `reason`, `impact`, and `status`

#### Scenario: Non-generator ownership is preserved
- **WHEN** evidence indicates the earliest responsible owner stage is not `project-generator`
- **THEN** the attribution record preserves that owner stage instead of forcing the issue into a generator capability

### Requirement: Unclassified findings block unsafe selection

The system MUST treat `unclassified` as a first-class attribution status with explicit blocking rules.

#### Scenario: High-impact unclassified finding blocks selection
- **WHEN** an `unclassified` finding could change the top-three candidate ranking, owner-stage attribution, visual target, regression budget, holdout evidence, or kill criteria
- **THEN** the selection decision is `no-selection` unless the finding is classified, the taxonomy is updated, or the issue is explicitly scoped out as non-generator-owned

#### Scenario: Low-impact unclassified finding remains open with rationale
- **WHEN** an `unclassified` finding remains open without blocking selection
- **THEN** the decision explains why it cannot change candidate ranking, owner-stage attribution, visual target, regression budget, holdout expectations, or kill criteria

### Requirement: Candidate pool and scoring are evidence-backed

The system MUST score candidate generator capabilities against the architecture-approved criteria before selecting a first capability slice.

#### Scenario: Initial candidate pool is complete enough for static-page generation
- **WHEN** candidate scoring is performed
- **THEN** the candidate pool includes Container, Stack, Row, Grid, Wrap, Absolute Region, Sizing Constraints, Alignment and Distribution, Responsive Reflow, Responsive Reorder, Font Metrics and Fallback, Text Wrapping, Asset Crop and Object Fit, Mask and Clipping, Layering and Z-order, Background and Visual Effects, Repeated Component Composition, and Design Token Emission

#### Scenario: Candidate scoring uses approved weights
- **WHEN** candidates are compared
- **THEN** each candidate is scored using visual-fidelity impact at 30%, recurrence at 20%, cross-design relevance at 20%, observability and testability at 15%, semantic readiness at 10%, and migration safety at 5%

#### Scenario: Foundational familiarity is insufficient
- **WHEN** a candidate is familiar, foundational, or convenient but lacks evidence references
- **THEN** the candidate is not selected solely on that basis

### Requirement: Selection output produces a follow-up-ready decision

The system MUST produce either one selected capability slice or an explicit `no-selection` decision. For selections after a previously implemented generator capability, the output MUST also consume the prior capability's implementation status, visual safety, visual delta, capability-effect evidence, baseline-sync status, promotion boundary, allowed/forbidden claims, and region-level residual attribution evidence when available before selecting another output-affecting capability. After a Text/Action Semantics compile slice, the output MUST additionally assess actual DOM/CSS semantic coverage, visual-region fallback reliance, Semantic Coverage Gate status, Raster Fallback Budget status, Visual Diff evidence, generated-source drift, and remaining `unclassified` findings before selecting the next semantic-generation or project-generator slice.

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

### Requirement: Selection planning does not authorize generator behavior changes

The system MUST keep the selection change limited to planning artifacts, documentation, and non-invasive evidence characterization.

#### Scenario: Business code remains out of scope
- **WHEN** this change is applied
- **THEN** it does not modify `project-generator` output behavior, runtime Design IR schema, visual thresholds, provider credential requirements, or accepted experiment baselines

#### Scenario: Planning artifacts are complete
- **WHEN** this change is ready for implementation or archive
- **THEN** `proposal.md`, `design.md`, `specs/generator-capability-selection/spec.md`, and `tasks.md` exist and define a follow-up-ready capability selection process

### Requirement: Architecture drift is explicitly controlled

The system MUST record architecture drift status before the selection change is considered complete.

#### Scenario: Drift checklist is completed
- **WHEN** the selection change reaches readiness review
- **THEN** it states whether architecture docs, OpenSpec specs, agent required reads, evidence, or baselines changed

#### Scenario: Follow-up change uses the selected slice
- **WHEN** a later generator implementation change is proposed
- **THEN** it consumes the selected capability slice or `no-selection` blockers without re-litigating the entire taxonomy

### Requirement: Implemented generator capabilities require promotion-readiness evaluation

The system MUST evaluate implemented-but-not-promoted `project-generator` capabilities with a uniform promotion-readiness rubric before claiming promotion, stable mismatch reduction, accepted baseline replacement, or global generator improvement.

#### Scenario: Implemented capabilities are evaluated
- **WHEN** a promotion-readiness change evaluates implemented generator capabilities
- **THEN** it evaluates each capability against Implementation, Visual Safety, Delta, Capability Effect, Generated-Source Drift, Baseline Sync, Holdout or Cross-Experiment, and Architecture Drift gates
- **AND** it records the evidence path, result, confidence, missing evidence, and blocking status for each gate

#### Scenario: Visual safety is not enough for promotion
- **WHEN** a capability has passing visual diff evidence but lacks positive delta, capability-effect evidence, holdout evidence, or baseline-sync readiness
- **THEN** the capability MUST NOT be promoted and MUST NOT claim stable mismatch reduction, accepted baseline replacement, or global generator improvement

### Requirement: Promotion-readiness decisions use constrained outcomes

The system MUST assign exactly one primary readiness decision to each evaluated implemented capability.

#### Scenario: A capability is ready for a specific next action
- **WHEN** the readiness matrix has enough evidence to decide the capability state
- **THEN** the decision is one of `promote`, `defer`, `kill`, `needs-holdout`, or `needs-baseline-sync`
- **AND** the decision includes allowed claims, forbidden claims, rationale, and the next safe action

#### Scenario: Multiple blockers apply
- **WHEN** more than one gate blocks promotion readiness
- **THEN** the decision identifies the earliest blocking next action and records the remaining blockers as follow-up constraints rather than treating them as passed

### Requirement: Promotion-readiness evaluation remains planning-only unless separately authorized

The system MUST keep capability promotion-readiness evaluation separate from implementation and baseline mutation.

#### Scenario: Evaluation change is executed
- **WHEN** a promotion-readiness change runs
- **THEN** it may read archived evidence and update planning/spec/architecture/roadmap artifacts
- **AND** it MUST NOT edit `packages/**`, generated output, accepted screenshots, accepted generated source, baseline manifests, or provider source artifacts

#### Scenario: Promotion or baseline replacement is desired
- **WHEN** a readiness decision recommends promotion or baseline synchronization
- **THEN** the system MUST create a separate explicit change for that action instead of performing it inside the readiness evaluation change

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

### Requirement: Experiment 03 provider-depth decision gates downstream generator selection

Generator capability selection SHALL use the Experiment 03 provider-depth consumption decision before selecting another downstream semantic generator slice.

#### Scenario: Generator slice selection waits for provider-depth decision
- **WHEN** the roadmap candidate is `integrate-exp03-provider-depth-into-source-consumption`
- **THEN** downstream `project-generator` implementation selection MUST wait until the provider-depth decision report records `go-generator-slice`, `no-go-current-route`, or `provider-data-required`.

#### Scenario: Go decision selects a bounded slice
- **WHEN** the provider-depth decision is `go-generator-slice`
- **THEN** the next candidate MUST name the specific source-backed family or component class to compile
- **AND** it MUST define expected semantic coverage movement, fallback budget impact, Visual Diff Hard Gate requirements, source-drift classification, allowed claims, and forbidden claims.

#### Scenario: No-go decision pauses the route
- **WHEN** the provider-depth decision is `no-go-current-route`
- **THEN** the roadmap MUST stop selecting downstream generator slices from the current source-consumption route
- **AND** it MUST route to an explicit strategy reconsideration such as multimodal visual understanding, alternate source ingestion, or a narrower benchmark reset.

#### Scenario: Provider-data-required decision blocks generator work
- **WHEN** the provider-depth decision is `provider-data-required`
- **THEN** the workflow MUST provide exact user-run provider commands or artifact requirements
- **AND** it MUST NOT proceed to generator implementation until the missing evidence is supplied or the route is explicitly abandoned.

#### Scenario: Decision milestone forbids broad success claims
- **WHEN** the provider-depth decision gates generator selection
- **THEN** the selection MUST NOT claim promotion, stable mismatch reduction, accepted baseline replacement, final broad Experiment 03 acceptance, or global generator improvement.
