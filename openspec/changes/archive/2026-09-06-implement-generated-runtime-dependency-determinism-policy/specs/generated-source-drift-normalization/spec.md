# generated-source-drift-normalization Delta

## ADDED Requirements

### Requirement: Generated runtime dependency declarations are deterministic

The system MUST emit generated project runtime dependency declarations through a deterministic policy so regenerated projects do not introduce unrelated dependency drift through ambient semver resolution.

#### Scenario: Generated package manifest is emitted

- **WHEN** `project-generator` emits a generated project's package manifest
- **THEN** runtime and dev dependency versions are emitted from a deterministic generated runtime dependency policy
- **AND** dependency declarations do not use broad semver ranges that can resolve unrelated transitive dependency versions across regeneration runs

#### Scenario: Capability-specific dependency is needed

- **WHEN** a generator capability such as Font Metrics requires an additional runtime dependency
- **THEN** the dependency is emitted only through the deterministic dependency policy
- **AND** the generated evidence can distinguish the authorized capability dependency from unrelated dependency drift

#### Scenario: Dependency policy cannot determine a version

- **WHEN** the dependency policy lacks a deterministic version for a generated runtime dependency
- **THEN** generation or verification records a blocking dependency determinism issue instead of silently emitting an unconstrained range

### Requirement: Dependency determinism evidence gates baseline sync

The system MUST produce dependency determinism evidence before generated-source baseline-sync can accept dependency or lockfile changes.

#### Scenario: Dependency evidence is deterministic

- **WHEN** generated package manifests and lockfiles are compared for baseline-sync readiness
- **THEN** the evidence records direct dependency declarations, lockfile changed package entries, owner-stage attribution, and whether each drift item is authorized, normalized, or blocking

#### Scenario: Unrelated dependency drift remains

- **WHEN** lockfile changes include unrelated transitive runtime dependency drift beyond the authorized capability dependency scope
- **THEN** the generated-source gate remains blocking for baseline-sync
- **AND** the report records the package entries and the implementation or environment follow-up required

#### Scenario: Determinism evidence is used after implementation

- **WHEN** this implementation produces candidate generated project artifacts
- **THEN** Visual Diff Hard Gate evidence and generated-source drift classification remain separate
- **AND** passing one does not automatically prove accepted baseline replacement, capability promotion, or stable mismatch reduction
