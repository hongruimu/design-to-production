## ADDED Requirements

### Requirement: Experiment 03 provider-depth decision gates downstream generator selection

Generator capability selection SHALL use the Experiment 03 provider-depth consumption decision before selecting another downstream semantic generator slice.

#### Scenario: Generator slice selection waits for provider-depth decision
- **WHEN** the roadmap candidate is `integrate-exp03-provider-depth-into-source-consumption`
- **THEN** downstream `project-generator` implementation selection MUST wait until the provider-depth decision report records `go-generator-slice`, `no-go-current-route`, or `provider-data-required`.

#### Scenario: Go decision selects a bounded slice
- **WHEN** the provider-depth decision is `go-generator-slice`
- **THEN** the next candidate MUST name the specific source-backed family or component class to compile
- **AND** it MUST define expected semantic coverage movement, fallback budget impact, Visual Diff Hard Gate requirements, source-drift classification, allowed claims, and forbidden claims.

#### Scenario: No-go decision pauses the route
- **WHEN** the provider-depth decision is `no-go-current-route`
- **THEN** the roadmap MUST stop selecting downstream generator slices from the current source-consumption route
- **AND** it MUST route to an explicit strategy reconsideration such as multimodal visual understanding, alternate source ingestion, or a narrower benchmark reset.

#### Scenario: Provider-data-required decision blocks generator work
- **WHEN** the provider-depth decision is `provider-data-required`
- **THEN** the workflow MUST provide exact user-run provider commands or artifact requirements
- **AND** it MUST NOT proceed to generator implementation until the missing evidence is supplied or the route is explicitly abandoned.

#### Scenario: Decision milestone forbids broad success claims
- **WHEN** the provider-depth decision gates generator selection
- **THEN** the selection MUST NOT claim promotion, stable mismatch reduction, accepted baseline replacement, final broad Experiment 03 acceptance, or global generator improvement.
