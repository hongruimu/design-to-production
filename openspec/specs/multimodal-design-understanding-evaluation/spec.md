# Multimodal Design Understanding Evaluation Specification

## Purpose

Define a provider-neutral, offline evaluation contract for determining whether screenshot-derived visual truth adds useful Hero semantics and layout intent beyond structure-only design understanding without changing default Design IR or generated output.

## Requirements

### Requirement: Versioned multimodal visual truth contract

The system SHALL define a versioned, provider-neutral visual truth contract for a design section.

The contract MUST represent section role, visual hierarchy, layout direction, text roles, action roles, primary asset roles, provenance, confidence, ambiguities, and expected structure/visual conflicts without containing online-model, prompt, token, or provider-specific fields.

#### Scenario: Record Hero visual truth
- **WHEN** a human authors the Experiment 03 Hero golden fixture from the target screenshot and traceable source artifacts
- **THEN** the fixture records the expected Hero role and every supported semantic and layout dimension with screenshot/source provenance
- **AND** omitted or uncertain dimensions are represented as ambiguity or unsupported evidence rather than invented facts

#### Scenario: Reject provider-specific truth fields
- **WHEN** a visual truth fixture contains a model name, prompt text, provider response identifier, credential, or token usage as required semantic input
- **THEN** contract validation rejects the fixture as provider-specific

### Requirement: Structure-only observation normalization

The system SHALL normalize the existing structure-derived interpretation into a comparison observation without changing the source interpretation or default Design IR.

#### Scenario: Normalize existing Hero evidence
- **WHEN** the evaluator receives existing structure-derived section role, layout, text, action, asset, confidence, provenance, and ambiguity facts
- **THEN** it converts those facts into the comparison shape while preserving their original evidence category and provenance

#### Scenario: Preserve missing structural facts
- **WHEN** a visual truth dimension has no corresponding structure-derived fact
- **THEN** the normalized observation records the dimension as missing rather than synthesizing a value from the screenshot fixture

### Requirement: Deterministic dimension comparison

The system SHALL compare normalized structure observations with visual truth using deterministic dimension rules.

Each scored dimension MUST produce one of `agreement`, `missing-structure-fact`, `incorrect-structure-fact`, `structure-visual-conflict`, `ambiguous`, or `unsupported`, together with the expected value, observed value, provenance, and reason.

#### Scenario: Compare identical inputs repeatedly
- **WHEN** the evaluator runs more than once with semantically identical normalized inputs
- **THEN** it produces the same dimension outcomes, summary counts, ordering, and machine-readable report content

#### Scenario: Report visual evidence additions
- **WHEN** the Hero truth contains a supported visual hierarchy, layout, action, or asset fact absent from structure-only evidence
- **THEN** the report classifies that dimension as `missing-structure-fact`
- **AND** it identifies the fact as candidate evidence for a future Design IR integration decision

#### Scenario: Report structure and visual disagreement
- **WHEN** structure-only evidence and visual truth provide incompatible supported values for the same dimension
- **THEN** the report records `structure-visual-conflict` or `incorrect-structure-fact` according to the contract rules
- **AND** it does not silently prefer visual truth in default Design IR

### Requirement: Positive and negative-control fixtures

The evaluation suite SHALL include one Experiment 03 Hero positive fixture and one Experiment 03 Feature negative-control fixture with traceable screenshot and source references.

#### Scenario: Evaluate the Hero positive fixture
- **WHEN** the Hero fixture is evaluated
- **THEN** the truth role is `hero`
- **AND** the report covers role, hierarchy, layout, text/action, primary asset, provenance, confidence, and ambiguity dimensions

#### Scenario: Evaluate the Feature negative control
- **WHEN** the Feature fixture is evaluated
- **THEN** the truth role is not `hero`
- **AND** an evaluator that labels every fixture as Hero cannot satisfy the fixture suite

#### Scenario: Fixture evidence is unavailable
- **WHEN** a referenced screenshot or structure evidence artifact cannot be resolved or its declared identity does not match the fixture
- **THEN** evaluation fails with an explicit fixture-evidence error instead of reporting a score

### Requirement: Sidecar evaluation report

The system SHALL emit a machine-readable sidecar report that is separate from default Design IR.

The report MUST contain fixture identity, schema versions, input provenance, dimension outcomes, summary counts, unresolved ambiguities, candidate visual additions, and explicit claim boundaries.

#### Scenario: Produce a complete report
- **WHEN** a valid fixture and normalized structure observation are evaluated
- **THEN** the report contains all required metadata and comparison outcomes
- **AND** it states that the result is offline evaluation evidence rather than production multimodal inference

#### Scenario: Preserve default Design IR compatibility
- **WHEN** multimodal evaluation is executed or omitted
- **THEN** `createDesignIrV0` produces the same default schema and behavior for identical source inputs
- **AND** downstream generators receive no multimodal override from this capability

### Requirement: Bounded acceptance claims

Completion evidence SHALL limit claims to the offline contract, fixtures, evaluator, and covered comparison results.

#### Scenario: Evaluation passes
- **WHEN** the Hero and Feature fixture tests pass
- **THEN** the project MAY claim that it can evaluate provider-neutral multimodal truth against structure-only understanding for the covered fixtures
- **AND** it MUST NOT claim that an online visual model is integrated, production Design IR improved, generated output changed, visual mismatch decreased, or multimodal understanding is generally superior
