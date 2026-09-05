## MODIFIED Requirements

### Requirement: Drift classes are separated by semantic risk

The system MUST classify each generated-source drift item by semantic risk before accepting, normalizing, ignoring, or using it to evaluate a candidate implementation gate.

#### Scenario: Drift is metadata or path only
- **WHEN** a difference affects absolute paths, run IDs, timestamps, source artifact locator fields, or other provenance strings that do not affect rendered output
- **THEN** the drift class is `metadata-path-drift` and may be normalized, ignored, or treated as non-blocking only if the decision records why it cannot affect runtime rendering

#### Scenario: Drift is dependency lock only
- **WHEN** a difference affects lockfile resolution without changing declared runtime dependencies or rendered source semantics
- **THEN** the drift class is `dependency-drift` and requires package, lockfile, and install determinism evidence before acceptance, candidate completion, or promotion

#### Scenario: Drift is format only
- **WHEN** a difference affects whitespace, formatting, or file ordering without changing generated runtime semantics
- **THEN** the drift class is `format-only-drift` only if comparator evidence provides deterministic file-type-specific proof that no semantic source, runtime behavior, or rendered output changed

#### Scenario: Code-like drift lacks semantic equivalence proof
- **WHEN** a changed generated-source file is code-like runtime source such as JavaScript, TypeScript, JSX, TSX, CSS, HTML, or other render-affecting source
- **AND** the comparator only has broad whitespace, punctuation, or semicolon normalization evidence
- **THEN** the drift class MUST NOT be `format-only-drift` and MUST remain blocking as `semantic-output-drift` or `unclassified`

#### Scenario: Drift is expected capability output
- **WHEN** a difference is directly caused by the active capability contract and is backed by source evidence plus required visual evidence for output-affecting changes
- **THEN** the drift class is `expected-capability-drift` and may support bounded implementation completion but may be accepted into a baseline only inside an explicit baseline update decision

#### Scenario: Drift is semantic unrelated output
- **WHEN** a difference changes generated HTML, CSS, layout, assets, component order, responsive behavior, typography, or runtime rendering outside the active capability claim
- **THEN** the drift class is `semantic-output-drift` and blocks candidate implementation completion, baseline replacement, promotion, and output capability selection until explained or split

#### Scenario: Drift remains unclassified
- **WHEN** evidence cannot prove the semantic risk class
- **THEN** the drift class remains `unclassified` and blocks candidate implementation completion, baseline replacement, promotion, and output capability selection unless explicitly scoped out with rationale and owner
