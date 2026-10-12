## ADDED Requirements

### Requirement: Versioned provider-neutral visual-model observation

The system SHALL define a versioned provider-neutral observation contract for visual-model output over one governed design fixture.

The semantic observation MUST represent the existing multimodal dimensions, per-dimension support state, values, confidence, provenance, ambiguities, and unsupported claims without requiring provider-specific response fields, prompt text, credentials, token identifiers, or transport metadata as semantic input.

#### Scenario: Validate a supported model observation
- **WHEN** a model observation identifies the governed fixture and supplies valid supported, ambiguous, missing, or unsupported values for the fixed multimodal dimensions
- **THEN** validation accepts the observation and preserves the declared confidence, provenance, ambiguities, and unsupported claims

#### Scenario: Reject provider-coupled semantic fields
- **WHEN** semantic interpretation depends on a provider response id, model-specific token field, credential, prompt transcript, or raw transport object
- **THEN** observation validation rejects the input as provider-coupled
- **AND** provider metadata may remain only in the separate run-provenance record

#### Scenario: Reject unknown semantic dimensions
- **WHEN** a model observation introduces a dimension outside the versioned multimodal dimension order
- **THEN** validation rejects the observation instead of silently accepting an ungoverned semantic extension

### Requirement: Explicit visual-model run manifest

Every live or replayed experiment SHALL use an immutable run manifest that identifies the fixture, provider adapter, provider, model, prompt version, observation schema, evidence identities, execution mode, and claim boundary.

The manifest MUST NOT contain credential values and MUST distinguish configured model identity from response provenance and measured execution metadata.

#### Scenario: Record a live run configuration
- **WHEN** the experiment prepares a live provider call
- **THEN** the manifest records the selected provider/model configuration, prompt version, exact screenshot and fixture identities, observation schema version, and `live` execution mode before the result is evaluated

#### Scenario: Record a replay configuration
- **WHEN** the experiment evaluates a recorded provider response
- **THEN** the manifest records `replay` execution mode and the immutable response artifact identity used for normalization

#### Scenario: Reject credentials in the manifest
- **WHEN** a run manifest contains an API key, access token, session credential, or equivalent secret value
- **THEN** manifest validation rejects it and the experiment does not start

### Requirement: Credential-gated injected provider execution

The system SHALL expose an opt-in experimental runner that invokes exactly one selected visual-model adapter through an injected provider interface and never from default Design IR creation.

The runner MUST distinguish successful execution, missing credentials, provider failure, malformed response, and unsupported structured-output behavior.

#### Scenario: Execute with an available selected adapter
- **WHEN** the selected adapter, required credentials, governed fixture evidence, and valid run manifest are available
- **THEN** the runner invokes the configured provider/model once for the requested run
- **AND** it records response identity, latency, provider/model provenance, and usage or cost metadata when the provider exposes it

#### Scenario: Credentials are unavailable
- **WHEN** required provider credentials are absent
- **THEN** the runner returns an explicit `credentials-unavailable` evidence state
- **AND** it does not fabricate, substitute, or report a successful model observation

#### Scenario: Provider output is malformed
- **WHEN** the provider response cannot be converted into the versioned observation contract
- **THEN** the runner returns an explicit validation failure with the response identity and reason
- **AND** no benchmark score is reported for that run

### Requirement: Deterministic recorded-response replay

The experiment SHALL support replaying an immutable recorded provider response without network access or credentials.

Replay MUST validate the response artifact identity, use the same manifest-controlled normalization contract as the corresponding live run, and produce deterministic normalized observation and report content for semantically identical inputs.

#### Scenario: Replay a recorded successful response
- **WHEN** a valid recorded response and matching replay manifest are evaluated repeatedly
- **THEN** each run produces the same normalized observation, ordered dimension results, summary counts, claim boundary, and serialized report bytes

#### Scenario: Recorded response identity drifts
- **WHEN** the observed response artifact identity does not match the manifest
- **THEN** replay fails with an explicit response-evidence error before normalization or comparison

#### Scenario: Live execution is unavailable but replay evidence exists
- **WHEN** provider credentials are unavailable and a valid recorded response exists
- **THEN** replay may prove deterministic contract behavior
- **AND** completion evidence MUST distinguish replay proof from fresh live-provider proof

### Requirement: Visual-model benchmark comparison

The system SHALL compare a validated visual-model observation with `HumanAuthoredVisualTruth` using the existing fixed multimodal dimension order and deterministic comparison semantics.

The benchmark report MUST include fixture identity, run manifest identity, model observation provenance, dimension outcomes, unsupported model claims, unresolved ambiguities, summary counts, latency, usage or cost metadata when available, execution mode, replay status, and bounded claims.

#### Scenario: Evaluate the Hero positive fixture
- **WHEN** the selected model observation for the governed Hero fixture is compared with human-authored truth
- **THEN** the report evaluates role, hierarchy, layout, text/action, primary asset, provenance, confidence, and ambiguity dimensions
- **AND** it identifies correct additions, omissions, incorrect claims, unsupported claims, and ambiguity without mutating structure-derived evidence

#### Scenario: Evaluate the Feature negative control
- **WHEN** the selected model observation for the governed Feature fixture is compared with human-authored truth
- **THEN** the report detects whether the model incorrectly labels the fixture as Hero or otherwise overgeneralizes Hero semantics

#### Scenario: Observation makes an unsupported claim
- **WHEN** the model asserts a semantic value without supported screenshot or declared observation provenance
- **THEN** the benchmark records the unsupported claim explicitly instead of treating it as agreement or candidate Design IR evidence

### Requirement: Default Design IR and generator compatibility

Live model execution, replay, normalization, and benchmark reporting SHALL remain opt-in sidecar behavior.

Executing or omitting the experiment MUST NOT change `DesignIrV0`, `createDesignIrV0`, structure-only observations, generator routing, generated output, or accepted visual baselines.

#### Scenario: Compare default Design IR before and after the experiment
- **WHEN** identical source inputs are processed with the experiment disabled, executed live, or replayed
- **THEN** default Design IR serialization and downstream generator inputs remain unchanged

#### Scenario: Model and structure observations disagree
- **WHEN** a model observation conflicts with structure-derived evidence
- **THEN** the benchmark preserves both evidence categories and records the disagreement
- **AND** it does not grant the model observation authority over default Design IR

### Requirement: Bounded visual-model evaluation claims

Completion evidence SHALL scope conclusions to the explicitly identified provider/model configuration, prompt version, execution mode, run evidence, and governed fixtures.

#### Scenario: Covered live and replay evidence passes
- **WHEN** the Hero and Feature benchmark tests pass and the selected live evidence or its recorded response is traceable
- **THEN** the project MAY claim that the selected configuration can be evaluated through the provider-neutral contract for the covered fixtures
- **AND** it MUST distinguish fresh live-provider evidence from deterministic replay evidence

#### Scenario: Prevent broad production claims
- **WHEN** the bounded experiment completes
- **THEN** the project MUST NOT claim production multimodal integration, default Design IR improvement, generated-output improvement, visual mismatch reduction, provider superiority, responsive correctness, accepted baseline replacement, generator promotion, or general multimodal superiority
