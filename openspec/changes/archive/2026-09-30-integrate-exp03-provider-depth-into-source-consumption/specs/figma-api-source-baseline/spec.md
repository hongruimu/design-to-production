## ADDED Requirements

### Requirement: Provider depth artifacts integrate with source preparation

The Figma source adapter SHALL integrate provider-depth component-definition and direct-node evidence into source-preparation artifacts when deterministic provider-depth inputs are available.

#### Scenario: Provider depth summary is linked to source artifacts
- **WHEN** provider-depth evidence exists for Experiment 03 source nodes, component definitions, direct section nodes, or recovered descendants
- **THEN** source preparation MUST associate that evidence with the relevant file key, requested node id, recovered node id, section family when known, recovery method, source mode, capture timestamp, and artifact provenance
- **AND** it MUST preserve whether the evidence came from component-definition recovery, direct-node refresh, archived summary evidence, or user-supplied provider artifacts.

#### Scenario: Provider depth inputs are missing
- **WHEN** provider-depth integration is requested but required provider artifacts are absent, stale, invalid, or inaccessible without credentials
- **THEN** source preparation MUST record a first-class blocker such as `provider-depth-artifact-missing`, `provider-depth-artifact-invalid`, `provider-access-required`, or `provider-depth-insufficient`
- **AND** it MUST provide a secret-safe user-run command when token-backed provider access is required.

#### Scenario: Raw provider data remains controlled
- **WHEN** provider-depth artifacts are large raw provider responses
- **THEN** source preparation MUST NOT require committing those raw JSON responses
- **AND** it MAY commit small deterministic summaries that omit secrets and preserve enough provenance for reproducible review.

#### Scenario: Provider depth integration remains non-output-affecting
- **WHEN** provider-depth evidence is integrated into source preparation
- **THEN** the source adapter MUST NOT mutate generated app output, accepted baselines, screenshots, visual thresholds, or `packages/project-generator/**` behavior.
