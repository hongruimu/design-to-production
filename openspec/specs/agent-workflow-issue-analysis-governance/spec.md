# agent-workflow-issue-analysis-governance Specification

## Purpose
Define the project-local governance protocol for analyzing non-trivial issues before fixes, completion claims, archive decisions, baseline acceptance, or capability promotion decisions are made.

## Requirements

### Requirement: Non-trivial issue analysis trigger

Agents SHALL apply the issue-analysis governance protocol before proposing fixes or claiming resolution for non-trivial issues that affect completion claims, quality gates, architecture direction, baseline acceptance, capability promotion, workflow routing, or evidence sufficiency.

#### Scenario: Issue affects a claim or gate
- **WHEN** a discovered issue could change whether a change is complete, safe to archive, promoted, baseline-synchronized, mismatch-improving, or workflow-ready
- **THEN** the agent records structured issue analysis before applying or recommending the fix

#### Scenario: User explicitly requests issue analysis
- **WHEN** the user asks for `问题分析`, `分析这个问题`, `按问题分析治理流程`, `结构化分析`, `先分类分析`, or asks to first inspect affected gates
- **THEN** the agent treats the request as an issue-analysis workflow trigger before proposing fixes

#### Scenario: Issue is trivial
- **WHEN** an issue is a typo, small clarification, or purely local correction that does not affect claims, gates, architecture, baselines, promotion, workflow routing, or evidence sufficiency
- **THEN** the agent may handle it inline without a full issue-analysis record

### Requirement: Multi-label issue taxonomy

Issue analysis SHALL support multiple simultaneous problem types rather than forcing one root label.

#### Scenario: Issue crosses categories
- **WHEN** an issue is both an acceptance gap and an evidence gap
- **THEN** the issue analysis records both labels and maps each one to the affected gate or claim

#### Scenario: Root cause is unknown
- **WHEN** available evidence is insufficient to classify the root cause
- **THEN** the issue remains `Unclassified` or `unknown` with the missing evidence explicitly recorded

### Requirement: Gate mapping and claim boundaries

Issue analysis SHALL identify affected gates and SHALL state allowed and forbidden claims after the decision.

#### Scenario: Visual threshold passes but improvement is unproven
- **WHEN** a generated output remains below the configured mismatch threshold but lacks visual delta or capability effect evidence
- **THEN** the agent may claim visual safety for the covered fixture only and must not claim mismatch improvement or stable capability promotion

#### Scenario: Baseline drift is detected
- **WHEN** a candidate differs from accepted baseline artifacts
- **THEN** the issue analysis distinguishes baseline sync, safety, delta, promotion, and archive decisions instead of treating one successful gate as proof for all gates

### Requirement: Ownership routing

Issue analysis SHALL route durable updates to the correct owner: OpenSpec for requirements and acceptance, GSD for execution evidence, architecture docs for long-term principles, and Agent Fabric only for deterministic structural checks.

#### Scenario: Requirement or acceptance changes
- **WHEN** issue analysis changes what must be built or accepted
- **THEN** the change is recorded in OpenSpec artifacts before implementation is considered complete

#### Scenario: Execution evidence changes
- **WHEN** issue analysis records what happened during implementation or verification
- **THEN** the evidence is recorded in GSD phase artifacts rather than redefining OpenSpec facts

#### Scenario: Tool enforcement is requested
- **WHEN** a rule is stable and mechanically checkable
- **THEN** Agent Fabric may enforce the rule through policies or templates, but it must not judge domain-specific business correctness

### Requirement: Standard issue-analysis record

When the protocol is triggered, the issue-analysis record SHALL include problem statement, problem type, affected gate, observed evidence, first-principles impact, root cause or unknowns, adversarial objections, decision, minimal fix, durable fix, verification evidence, allowed claims, and forbidden claims.

#### Scenario: A non-trivial issue is resolved
- **WHEN** the agent claims the issue is resolved
- **THEN** the issue-analysis record identifies the evidence used to support that claim and the claims that remain forbidden
