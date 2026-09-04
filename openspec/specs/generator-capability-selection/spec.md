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

The system MUST produce either one selected capability slice or an explicit `no-selection` decision. For selections after a previously implemented generator capability, the output MUST also consume the prior capability's implementation status, visual safety, visual delta, capability-effect evidence, baseline-sync status, promotion boundary, and allowed/forbidden claims before selecting another output-affecting capability.

#### Scenario: Capability is selected
- **WHEN** evidence is sufficient and high-impact `unclassified` findings do not block selection
- **THEN** the decision includes selected and rejected candidates, final score table, high-impact `unclassified` review, required Design IR facts, inferred intent, provenance, confidence, ambiguity, generator seam expectations, legacy fallback expectations, prior-capability state if relevant, and verification evidence required for the follow-up implementation change

#### Scenario: Capability is not selected
- **WHEN** evidence is insufficient, prior-capability baseline or promotion boundaries make attribution unsafe, or high-impact `unclassified` findings block selection
- **THEN** the decision is `no-selection` and lists blockers plus follow-up evidence required before capability implementation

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
