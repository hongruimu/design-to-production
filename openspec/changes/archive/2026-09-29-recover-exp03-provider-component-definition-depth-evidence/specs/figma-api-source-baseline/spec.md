## ADDED Requirements

### Requirement: Figma provider component definition depth evidence

The source adapter SHALL recover or explicitly classify provider-backed component-definition and direct-node-depth evidence when selected Figma nodes expose shallow instances or empty containers that block Design IR semantics.

#### Scenario: Component definition evidence is recovered
- **WHEN** a Figma node has a component reference and provider APIs return a component definition, component set, variant, instance child, component property, text, asset, layout, or bound field for that reference
- **THEN** source ingestion MUST preserve the recovered evidence in source artifacts or recovery reports
- **AND** it MUST record provenance including file key, requested node id, recovered source node id, component id when available, source URL when available, capture timestamp, source mode, and recovery method.

#### Scenario: Direct node depth evidence is recovered
- **WHEN** a previously still-unavailable section can be refreshed through a provider-backed direct node request that returns children or semantic source fields
- **THEN** source ingestion MUST preserve the deeper node evidence without replacing it with screenshot-only fallback evidence
- **AND** it MUST distinguish direct-node-refresh evidence from component-definition evidence.

#### Scenario: Provider access is required
- **WHEN** deeper component-definition or direct-node-depth evidence cannot be determined without provider credentials
- **THEN** the workflow MUST stop and provide a concrete user-run command that uses `FIGMA_ACCESS_TOKEN` without logging or persisting the token
- **AND** it MUST classify the current state as `provider-access-required` rather than silently falling back to screenshots.

#### Scenario: Provider depth evidence remains unavailable
- **WHEN** provider APIs or source artifacts cannot supply component definitions, instance descendants, direct-node children, or usable semantic fields
- **THEN** source ingestion MUST record explicit blockers such as `provider-response-omitted-children`, `component-definition-unavailable`, `unsupported-component-evidence`, or `unrecoverable-source-gap`
- **AND** it MUST keep those blockers distinct from ordinary semantic extraction misses.

#### Scenario: Provider depth recovery remains secret-safe
- **WHEN** provider-backed depth recovery runs or fails
- **THEN** logs, metadata, reports, errors, generated artifacts, and source evidence MUST NOT include Figma access tokens or other secret values.
