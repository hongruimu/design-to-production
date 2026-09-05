# generator-capability-selection-post-font-metrics Specification

## Purpose
Defines the post-Font Metrics selection contract that reconciles prior capability evidence, residual mismatch attribution, baseline status, and claim boundaries before choosing another output-affecting generator capability.

## Requirements

### Requirement: Post-Font Metrics state reconciliation

The system SHALL reconcile the archived Font Metrics and Fallback capability state before selecting the next output-affecting `project-generator` capability.

#### Scenario: Font Metrics state is consumed
- **WHEN** the next generator capability selection is prepared
- **THEN** the decision records Font Metrics implementation status, visual safety status, visual delta status, capability-effect status, generated-source baseline-sync status, promotion status, and allowed/forbidden claims

#### Scenario: Prior capability state is incomplete
- **WHEN** Font Metrics baseline sync, visual delta, capability-effect, or promotion status cannot support the next selection safely
- **THEN** the decision either records a bounded rationale for proceeding or returns `no-selection` with the evidence required before selecting another capability

### Requirement: Residual mismatch attribution after prior capability

The system SHALL attribute residual visual mismatch and generation gaps after Font Metrics before scoring the next capability.

#### Scenario: Residual mismatch is attributable
- **WHEN** Experiment 01, Experiment 02, or other accepted evidence shows remaining mismatch
- **THEN** each included finding records owner stage, thirteen-layer problem-space category, candidate capability, confidence, evidence, reason, impact, and status

#### Scenario: Residual mismatch is unclassified
- **WHEN** available evidence cannot identify the responsible stage, problem-space category, or candidate capability
- **THEN** the finding remains `unclassified` and states whether it blocks candidate selection, changes scoring confidence, or is explicitly scoped out

### Requirement: Next capability candidate scoring

The system SHALL score next generator capability candidates before selecting, deferring, rejecting, or routing to governed discovery probes, and the post-Font Metrics scorecard MUST consume residual mismatch attribution, generated-source baseline readiness, and governed probe-batch evidence when those blockers are open.

#### Scenario: Candidate pool is scored
- **WHEN** the post-Font Metrics selection decision is made
- **THEN** the scorecard compares at least `Layout Stack`, `Responsive Constraints`, `Asset and Vector Handling`, `Token and Theme Emission`, and Typography stabilization using visual-fidelity impact, recurrence, cross-design relevance, observability/testability, semantic readiness, and migration safety

#### Scenario: Candidate is selected
- **WHEN** one candidate has sufficient evidence, no blocking high-impact `unclassified` findings, and a safe follow-up contract
- **THEN** the decision records the selected candidate, rejected alternatives, required Design IR facts, generator seam expectations, fallback expectations, visual evidence requirements, kill criteria, and forbidden claims

#### Scenario: No candidate is selected
- **WHEN** evidence is insufficient, baseline instability blocks attribution, or high-impact `unclassified` findings could change the ranking
- **THEN** the decision is `no-selection` and records concrete evidence or classification work required before implementation

#### Scenario: Residual readiness is required before selection
- **WHEN** the previous post-Font Metrics decision records high-impact residual `unclassified` findings or deferred generated-source baseline synchronization
- **THEN** the system requires a residual mismatch attribution and baseline-readiness decision before selecting another output-affecting generator capability

#### Scenario: Governed probe is selected instead of implementation
- **WHEN** direct capability selection is blocked but a bounded set of hypotheses can safely generate ranking evidence
- **THEN** the decision may route to governed discovery probes and MUST state that probe evidence cannot be used for baseline replacement, promotion, stable implementation claims, or Visual Diff Hard Gate substitution

#### Scenario: Probe result ranks candidates
- **WHEN** governed discovery probes complete with required visual and source evidence
- **THEN** the result may update candidate ranking or select a candidate for a later implementation change, but MUST NOT mark the candidate implemented or promoted

#### Scenario: First probe batch updates candidate ranking
- **WHEN** the first governed discovery-probe batch produces an exit decision
- **THEN** the post-Font Metrics selection state may consume the decision only as candidate-ranking evidence and must preserve implementation, promotion, baseline replacement, and visual-diff hard-gate requirements for any follow-up

### Requirement: Planning-only selection boundary

The post-Font Metrics selection change SHALL NOT modify generated page output or claim capability implementation.

#### Scenario: Selection change remains non-output
- **WHEN** the change is completed
- **THEN** it does not modify `packages/project-generator/**` business code, generated project artifacts, accepted baselines, screenshots, or visual evidence files except for documented references

#### Scenario: Follow-up implementation is created
- **WHEN** the decision selects an output-affecting capability
- **THEN** the follow-up implementation change must carry Visual Diff Hard Gate evidence before handoff completion, ready-to-archive, visual improvement claims, baseline replacement, or stable promotion

### Requirement: Layout Stack readiness is evaluated before implementation selection

The post-Font Metrics capability-selection process SHALL evaluate whether `Layout Stack` is ready to become the next `project-generator` implementation candidate before any Layout Stack behavior is implemented.

#### Scenario: Layout Stack evidence is characterized
- **WHEN** Layout Stack readiness is evaluated
- **THEN** the decision records the consumed roadmap item, prior capability state, residual mismatch attribution, governed probe-batch results, responsive-constraints implementation evidence, generated-source drift classification, and any missing evidence that affects confidence

#### Scenario: Alternatives are compared before selection
- **WHEN** Layout Stack is considered as the next candidate
- **THEN** the decision compares it against Responsive Constraints follow-up, Typography stabilization, Asset and Vector Handling, Token and Theme Emission, source ingest or design-understanding gaps, verification scaling gaps, and unresolved generated-source drift explanations

#### Scenario: Problem-space ownership is explicit
- **WHEN** a finding is used to support or reject Layout Stack readiness
- **THEN** it records the earliest responsible stage, the thirteen-layer problem-space category when generator-owned, the candidate capability, confidence, evidence, reason, impact, and status

#### Scenario: Unclassified findings constrain readiness
- **WHEN** evidence cannot distinguish Layout Stack from another owner stage, category, or capability
- **THEN** the finding remains `unclassified` and records whether it blocks selection, lowers confidence, is scoped out as non-generator-owned, or requires a follow-up classification step

#### Scenario: Readiness outcome is bounded
- **WHEN** the readiness evaluation completes
- **THEN** the outcome is exactly one of `select-layout-stack-for-implementation`, `defer-layout-stack`, `reject-layout-stack`, `more-evidence-required`, or `split-upstream-downstream`

#### Scenario: Selection does not imply implementation or promotion
- **WHEN** the outcome is `select-layout-stack-for-implementation`
- **THEN** the decision records the follow-up implementation contract, required Design IR facts, deterministic generator seam, fallback behavior, visual evidence requirements, generated-source drift expectations, kill criteria, allowed claims, and forbidden claims without modifying generated output or promoting the capability
