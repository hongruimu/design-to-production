# residual-mismatch-baseline-readiness Delta

## ADDED Requirements

### Requirement: Font Metrics runtime dependency drift is resolved before baseline sync

The system MUST resolve Font Metrics runtime dependency generated-source drift before any Font Metrics accepted baseline replacement is authorized.

#### Scenario: Dependency drift is evaluated

- **WHEN** Font Metrics baseline-sync readiness is blocked by package manifest or lockfile drift
- **THEN** the follow-up decision records package manifest diff evidence, lockfile drift evidence, owner-stage attribution, runtime risk, and claim boundaries
- **AND** it does not edit `packages/**`, generated output, accepted baselines, screenshots, provider source artifacts, or experiment evidence

#### Scenario: Dependency migration is authorized

- **WHEN** evidence proves the dependency migration is an intentional Font Metrics prerequisite, reproducible, compatible with existing visual safety evidence, and not masking unrelated runtime drift
- **THEN** the decision MAY be `authorized-dependency-migration`
- **AND** it records the exact dependency scope a later `baseline-sync` change may cite
- **AND** it does not replace accepted baselines inside the authorization change

#### Scenario: Dependency normalization is required

- **WHEN** the dependency drift is caused by install/runtime nondeterminism, lockfile-only instability, package manager behavior, or environment normalization rather than a required Font Metrics semantic change
- **THEN** the decision MUST be `dependency-normalization-required`
- **AND** it records the responsible owner and the normalization evidence required before baseline-sync can proceed

#### Scenario: Authorized migration is mixed with unrelated lockfile drift

- **WHEN** the root package manifest migration is intentional but the lockfile also contains unrelated transitive runtime dependency version changes
- **THEN** the overall decision MUST remain `dependency-normalization-required` until the authorized migration is isolated from, or explicitly reconciled with, the unrelated lockfile drift
- **AND** the decision MAY record the intentional root migration as a bounded sub-decision without authorizing the full generated-source baseline replacement

#### Scenario: Generator implementation adjustment is required

- **WHEN** the dependency drift is avoidable by changing the Font Metrics generator seam or preserving a dependency-free fallback path
- **THEN** the decision MUST be `implementation-adjustment-required`
- **AND** it records that a later `implementation-iteration` change is required before baseline-sync can proceed

#### Scenario: Evidence is insufficient

- **WHEN** available evidence cannot distinguish authorized dependency migration from dependency normalization or implementation adjustment
- **THEN** the decision MUST be `needs-more-evidence`
- **AND** it records the exact missing evidence, local command, user-owned command, or follow-up needed

### Requirement: Runtime dependency drift authorization claims remain bounded

The system MUST keep runtime dependency drift authorization separate from baseline mutation, capability promotion, and mismatch-improvement claims.

#### Scenario: Authorization decision completes

- **WHEN** the dependency drift decision reaches handoff completion
- **THEN** it MAY claim only that the dependency drift was evaluated and a next safe action was identified
- **AND** it MUST NOT claim accepted baseline replacement, Font Metrics promotion, stable mismatch reduction, output behavior change, or global `project-generator` improvement

#### Scenario: Baseline sync follows authorization

- **WHEN** a later baseline-sync change cites `authorized-dependency-migration`
- **THEN** it still MUST satisfy baseline-sync mode requirements, preserve previous-baseline rollback references, and record the exact accepted artifacts being changed
