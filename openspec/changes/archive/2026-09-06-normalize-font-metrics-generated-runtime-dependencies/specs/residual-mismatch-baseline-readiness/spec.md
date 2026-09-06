# residual-mismatch-baseline-readiness Delta

## ADDED Requirements

### Requirement: Font Metrics dependency normalization preflight gates baseline sync

The system MUST run a dependency-normalization preflight before any Font Metrics baseline-sync change may cite the authorized `@fontsource/inter` migration.

#### Scenario: Dependency normalization preflight is evaluated

- **WHEN** Font Metrics baseline-sync remains blocked by unrelated lockfile or runtime dependency drift after the root dependency migration is classified
- **THEN** the preflight records accepted and candidate package manifest dependency maps, lockfile changed package entries, owner-stage attribution, normalization strategy, and claim boundaries
- **AND** it does not edit `packages/**`, generated output, accepted baselines, screenshots, provider source artifacts, or experiment evidence

#### Scenario: Dependency evidence is ready for baseline-sync preflight

- **WHEN** the authorized `@fontsource/inter` root manifest migration is isolated from unrelated lockfile drift, and all remaining runtime dependency changes are normalized, pinned, regenerated from the intended manifest, or explicitly reconciled
- **THEN** the preflight decision MAY be `ready-for-baseline-sync-preflight`
- **AND** it records the exact dependency scope a later `baseline-sync` change may cite
- **AND** it records rollback references or previous-baseline expectations for that later change

#### Scenario: Dependency normalization remains blocked

- **WHEN** unrelated transitive dependency drift remains unresolved, nondeterministic, owner-ambiguous, or not explicitly reconciled
- **THEN** the preflight decision MUST be `dependency-normalization-blocked`
- **AND** it records the responsible owner, missing normalization evidence, and next safe follow-up

#### Scenario: Implementation adjustment is required before dependency normalization

- **WHEN** deterministic dependency evidence cannot be produced without changing Font Metrics dependency emission, generated package manifests, package manager behavior, or generated runtime setup
- **THEN** the preflight decision MUST be `implementation-adjustment-required`
- **AND** it records the exact implementation boundary and the mode-specific follow-up required before baseline-sync can proceed

#### Scenario: Evidence is insufficient for dependency normalization

- **WHEN** required package manifest, lockfile, comparator, or prior visual-safety context is missing or stale
- **THEN** the preflight decision MUST be `needs-more-evidence`
- **AND** it records the exact local command, user-owned command, or evidence source required to unblock the decision

### Requirement: Font Metrics dependency preflight claims remain bounded

The system MUST keep dependency-normalization preflight claims separate from accepted baseline replacement, capability promotion, generated output changes, and stable mismatch reduction.

#### Scenario: Dependency preflight completes

- **WHEN** a Font Metrics dependency-normalization preflight reaches handoff completion
- **THEN** it MAY claim only that dependency-normalization readiness was evaluated and a next safe action was identified
- **AND** it MUST NOT claim accepted baseline replacement, Font Metrics promotion, stable mismatch reduction, visual improvement, generated output change, or global `project-generator` improvement

#### Scenario: Baseline sync follows dependency preflight

- **WHEN** a later baseline-sync change cites a `ready-for-baseline-sync-preflight` decision
- **THEN** it still MUST satisfy baseline-sync mode requirements, preserve previous-baseline rollback references, and record the exact accepted artifacts being changed
- **AND** it MUST NOT treat dependency preflight readiness as capability promotion or stable mismatch-reduction proof
