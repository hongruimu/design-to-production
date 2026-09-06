# residual-mismatch-baseline-readiness Delta

## ADDED Requirements

### Requirement: Font Metrics baseline-sync readiness is evaluated without mutation

The system MUST evaluate `Font Metrics and Fallback` baseline-sync readiness as a non-mutating `promotion-readiness` activity before any accepted generated-source baseline, screenshot, manifest, provider artifact, or experiment evidence is changed.

#### Scenario: Font Metrics readiness is evaluated

- **WHEN** a Font Metrics baseline-sync readiness change runs
- **THEN** it records archived Font Metrics implementation evidence, prior promotion-readiness decision, generated-source comparator evidence, dependency-determinism evidence, existing visual safety or delta evidence, and architecture drift status
- **AND** it records missing evidence with confidence impact and blocking status
- **AND** it does not edit `packages/**`, generated output, accepted baselines, screenshots, provider source artifacts, or experiment evidence

#### Scenario: Readiness supports a later baseline-sync change

- **WHEN** Font Metrics generated-source drift is explainable, reproducible, compatible with claim boundaries, dependency-stable, and not masking visual regression
- **THEN** the readiness decision MAY be `ready-for-baseline-sync`
- **AND** it records the exact baseline scope that a later explicit `baseline-sync` change may update
- **AND** it does not perform that baseline update inside the readiness change

#### Scenario: Readiness is blocked by drift

- **WHEN** generated-source drift is unexplained, non-reproducible, dependency-unstable, semantic without accepted rationale, incompatible with claim boundaries, or masking possible visual regression
- **THEN** the readiness decision MUST be `blocked-by-drift`
- **AND** it records the blocker, the owner, and the required remediation before baseline-sync can be initialized

#### Scenario: Readiness lacks enough evidence

- **WHEN** required evidence is missing, stale, inaccessible, or insufficient to classify drift safely
- **THEN** the readiness decision MUST be `needs-more-evidence`
- **AND** it records the exact local command, user-owned command, or follow-up change needed to recover the evidence

### Requirement: Font Metrics readiness claims remain bounded

The system MUST keep Font Metrics baseline-sync readiness claims separate from implementation completion, accepted baseline replacement, promotion, and stable mismatch reduction.

#### Scenario: Readiness evaluation completes

- **WHEN** the readiness change reaches handoff completion
- **THEN** it MAY claim only that Font Metrics baseline-sync readiness was evaluated and a next safe action was identified
- **AND** it MUST NOT claim accepted baseline replacement, Font Metrics promotion, stable mismatch reduction, output behavior change, holdout success, or global `project-generator` improvement

#### Scenario: Baseline sync is desired after readiness

- **WHEN** the readiness decision is `ready-for-baseline-sync`
- **THEN** the system MUST create a separate `baseline-sync` change before mutating accepted baseline artifacts
- **AND** that later change MUST cite the readiness decision and preserve rollback or previous-baseline references
