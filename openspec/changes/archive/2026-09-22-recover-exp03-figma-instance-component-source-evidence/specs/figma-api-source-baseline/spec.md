## ADDED Requirements

### Requirement: Figma instance component source evidence recovery

The source adapter SHALL preserve or recover provider-backed Figma instance/component source evidence when shallow instance children block downstream Design IR semantics.

#### Scenario: Instance source evidence is preserved
- **WHEN** the Figma API returns instance, component, component set, variant, component property, child, bound, text, fill, image, effect, or component reference data for a selected node or descendant
- **THEN** source ingestion MUST preserve those fields in source artifacts or recovery reports without reducing them to screenshot-only evidence
- **AND** it MUST record provenance linking recovered evidence to file key, node id, source URL when available, capture timestamp, and source mode

#### Scenario: Component evidence requires additional provider access
- **WHEN** deeper component/instance evidence is unavailable from existing artifacts but may be recoverable with provider credentials
- **THEN** the workflow MUST stop and provide a concrete user-run command that uses `FIGMA_ACCESS_TOKEN` without logging or persisting the token
- **AND** it MUST classify the current evidence state as provider-access-required instead of silently falling back to screenshots

#### Scenario: Component evidence remains unavailable
- **WHEN** provider APIs or existing artifacts cannot supply deeper component/instance children or definitions
- **THEN** source ingestion MUST record explicit recovery blockers such as `component-definition-unavailable`, `instance-children-shallow`, `provider-response-omitted-children`, or `unsupported-component-evidence`
- **AND** downstream Design IR reports MUST be able to distinguish those blockers from ordinary semantic extraction misses

#### Scenario: Secret-safe evidence capture is enforced
- **WHEN** provider-backed recovery runs
- **THEN** logs, metadata, reports, errors, generated artifacts, and source evidence MUST NOT include Figma access tokens or other secret values
