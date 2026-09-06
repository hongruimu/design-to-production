# Design: normalize-font-metrics-generated-runtime-dependencies

## Overview

This change is a non-mutating baseline-sync preflight for Font Metrics dependency normalization. It consumes the archived `resolve-font-metrics-runtime-dependency-baseline-drift` decision and determines whether dependency evidence is stable enough for a future explicit `baseline-sync` change.

The core design is to separate three facts that were previously entangled:

1. The root manifest migration from `@next/font` to `@fontsource/inter` is intentional for Font Metrics.
2. The Experiment 01 lockfile also contains unrelated transitive runtime dependency drift.
3. Accepted baseline replacement requires deterministic dependency evidence, not just passed visual evidence.

## Five-Step Loop

### 1. Characterize

- Read archived runtime dependency decision, prior readiness report, conservative comparator reports, and generated-source dependency policy.
- Inventory root manifest drift and lockfile drift separately.
- Identify whether unrelated lockfile drift can be traced to install nondeterminism, permissive semver ranges, missing lockfile pinning, or another owner.
- Record unresolved owner ambiguity as blocking or `unclassified`.

### 2. Select

- Keep this change as `promotion-readiness` because it is a readiness/preflight decision, not baseline mutation.
- Select the smallest safe slice: produce deterministic dependency evidence and next safe action only.
- Reject direct baseline-sync because accepted baselines must not be updated until dependency drift is isolated or explicitly reconciled.
- Reject ignoring lockfiles because lockfiles are part of generated runtime reproducibility.

### 3. Contract

- Add baseline-sync preflight requirements to `residual-mismatch-baseline-readiness`.
- Define evidence required before a later baseline-sync may cite dependency normalization:
  - root manifest dependency scope,
  - lockfile drift classification,
  - unrelated transitive drift disposition,
  - owner-stage attribution,
  - rollback reference expectations,
  - claim boundaries.
- Preserve baseline-sync, promotion, and mismatch-improvement as separate claims.

### 4. Compile

- Create a GSD readiness report under `.planning/phases/normalize-font-metrics-generated-runtime-dependencies/`.
- Update `.planning/ROADMAP.md` and `docs/architecture/project-generator-system-roadmap.md` only with the readiness outcome and next safe action.
- Do not edit `packages/**`, generated output, accepted baselines, screenshots, provider artifacts, or experiment evidence.

### 5. Prove

- Run OpenSpec validation and Agent Fabric drift checks.
- Record Visual Diff Hard Gate as not-applicable because this change must not affect output or claim visual improvement.
- Verify protected scopes did not change.
- Run handoff ready/complete before archive readiness.

## Readiness Outcomes

- `ready-for-baseline-sync-preflight`: dependency evidence isolates the authorized root migration and handles unrelated lockfile drift enough for a later explicit baseline-sync change.
- `dependency-normalization-blocked`: unrelated dependency drift remains unresolved or cannot be normalized without another change.
- `implementation-adjustment-required`: generator dependency emission must change before dependency evidence can be stable.
- `needs-more-evidence`: required dependency, lockfile, or context evidence is missing.

## Evidence Model

The GSD report should include:

- accepted and candidate package manifest dependency maps,
- accepted and candidate lockfile changed package entries,
- classification of root dependency migration,
- classification of unrelated lockfile drift,
- owner-stage attribution,
- normalization strategy or blocker,
- next safe action,
- allowed and forbidden claims.

## Compatibility

This change must remain compatible with existing generated-source comparator semantics: package manifest runtime/build-impact field changes remain blocking unless explicitly authorized and scoped, and lockfile-only drift is non-blocking only when manifest runtime fields are unchanged or when a later baseline-sync contract explicitly authorizes the dependency snapshot.

## Stop Conditions

Stop and split instead of completing this change if execution requires:

- modifying `packages/**`,
- changing dependency ranges or generated package files,
- regenerating accepted baselines,
- accepting new screenshots or visual baselines,
- promoting Font Metrics,
- claiming stable mismatch reduction.
