## ADDED Requirements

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
