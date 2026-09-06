# Runtime Dependency Baseline Drift Decision

## Decision

- Change: `resolve-font-metrics-runtime-dependency-baseline-drift`
- Work mode: `promotion-readiness`
- Overall decision: `dependency-normalization-required`
- Sub-decision: the root manifest migration from `@next/font` to `@fontsource/inter` is an intentional Font Metrics runtime dependency migration, but it is not sufficient to authorize Font Metrics baseline-sync by itself.
- Next safe action: create a focused dependency-normalization or baseline-sync-preflight change that isolates the authorized `@fontsource/inter` manifest change from unrelated transitive lockfile/runtime version drift before accepted baseline replacement.
- Allowed claim: Font Metrics runtime dependency drift has been evaluated; the intentional root dependency migration is identified, but full baseline-sync remains blocked by dependency normalization.
- Forbidden claims: Font Metrics is promoted; accepted baselines are replaced; stable mismatch reduction is proven; generated output changed in this phase; the full Experiment 01 lockfile drift is authorized; global `project-generator` improvement is proven.

## Evidence Inventory

| Evidence | Path | Status | Notes |
| --- | --- | --- | --- |
| Prior readiness report | `.planning/phases/prepare-font-metrics-baseline-sync-readiness/font-metrics-baseline-sync-readiness-report.md` | present | Decision was `blocked-by-drift` due Experiment 01 package manifest/runtime dependency semantic drift. |
| Experiment 01 comparator | `.planning/phases/prepare-font-metrics-baseline-sync-readiness/comparator-reports/experiment-01-cruip-simple-light.conservative.json` | present | Generated-source drift status is `blocking`; `package.json` and `package-lock.json` are blocking `semantic-output-drift`. |
| Experiment 02 comparator | `.planning/phases/prepare-font-metrics-baseline-sync-readiness/comparator-reports/experiment-02-generalization-challenge.conservative.json` | present | Generated-source drift status is `non-blocking`; package manifest runtime fields are unchanged. |
| Font Metrics implementation evidence | `.planning/phases/implement-font-metrics-fallback-capability/VERIFICATION.md` | present | Covered Experiment 01/02 visual gates passed, but promotion and baseline-sync were explicitly deferred. |
| Font Metrics visual delta/effect | `.planning/phases/implement-font-metrics-fallback-capability/visual-delta-capability-effect.md` | present | Experiment 01 improved slightly; Experiment 02 was neutral; effect is bounded, not promotion proof. |
| Comparator dependency policy | `.planning/phases/implement-generated-source-comparator-dependency-determinism/generated-source-comparator-characterization.md` | present | Package manifest runtime/build-impact field changes block; lockfile-only drift is non-blocking only when runtime fields are unchanged. |
| Generator seam evidence | `packages/project-generator/src/index.ts` and `packages/project-generator/test/nextjs-generator.test.ts` | read-only | Current Font Metrics seam conditionally emits `@fontsource/inter` and tests assert `@next/font` is absent when bundled Inter weights are required. |

## Drift Characterization

### Root Manifest

Experiment 01 accepted generated source declares:

- `@next/font`: `^14.2.15`
- `next`: `^15.0.0`
- `react`: `^19.0.0`
- `react-dom`: `^19.0.0`

Experiment 01 Font Metrics candidate generated source declares:

- `@fontsource/inter`: `^5.3.0`
- `next`: `^15.0.0`
- `react`: `^19.0.0`
- `react-dom`: `^19.0.0`

Assessment:

- The `@fontsource/inter` dependency is intentional for the Font Metrics seam because the current generator emits bundled Inter imports and the tests assert `@fontsource/inter` is present while `@next/font` is absent.
- The root manifest migration is therefore not an unknown generator accident.
- However, it is still a runtime/build-impact dependency change, so it cannot be silently normalized as `format-only-drift`, `metadata-path-drift`, or ordinary non-blocking `dependency-drift`.

### Lockfile

Experiment 01 lockfile drift includes both the intended root dependency swap and unrelated transitive/runtime package version changes, including:

- `node_modules/next`: `15.5.23` → `15.5.25`
- `node_modules/sharp`: `0.34.5` → `0.35.4`
- `node_modules/caniuse-lite`: `1.0.30001809` → `1.0.30001810`
- `node_modules/@types/react-dom`: `19.2.4` → `19.2.5`
- platform package entries for Next/SWC/Sharp changed alongside the install snapshot

Assessment:

- This is not limited to the `@next/font` → `@fontsource/inter` migration.
- The unrelated lockfile changes are consistent with permissive semver resolution or install-time dependency nondeterminism.
- Because authorized migration requires proof that it is not masking unrelated runtime drift, the whole Experiment 01 dependency drift cannot be authorized as-is.

## Issue Analysis Governance

- Problem Type: dependency/runtime generated-source drift affecting baseline-sync readiness.
- Affected Gates: generated-source drift, baseline-sync readiness, promotion readiness, archive readiness, workflow routing, and claim boundaries.
- Evidence Observed: Experiment 01 comparator has blocking `package.json` and `package-lock.json` `semantic-output-drift`; Experiment 02 is non-blocking because its package manifest runtime fields are unchanged; Font Metrics implementation evidence proves visual safety only for covered fixtures.
- Root Cause: mixed cause. The root manifest migration is an intentional Font Metrics runtime dependency change; the lockfile also contains unrelated transitive dependency drift from dependency resolution/install snapshot changes.
- Unclassified: none for the root manifest migration; the unrelated transitive lockfile drift remains insufficiently authorized for baseline-sync and is treated as dependency normalization work, not as an accepted Font Metrics semantic output change.
- Decision: `dependency-normalization-required`, with the root manifest migration recorded as intentional but not enough to unblock accepted baseline replacement.
- Minimal Fix: do not mutate baselines in this phase; require a follow-up that reruns or normalizes the dependency snapshot so the candidate generated source can distinguish the authorized `@fontsource/inter` migration from unrelated transitive drift.
- Durable Fix: make baseline-sync decisions cite explicit dependency authorization and require deterministic package/lock evidence before accepting generated-source baselines.
- Verification Evidence: OpenSpec validation, Agent Fabric handoff checks, Agent Fabric doctor/generate check, diff whitespace check, and protected-scope check.

## Adversarial Review

### Objection: authorize the migration now because visual diff passed

Rejected. Visual safety is necessary for output-affecting changes, but it is not dependency baseline authorization. The lockfile contains unrelated runtime dependency versions, so visual pass cannot prove the dependency graph is stable enough to replace accepted generated-source baselines.

### Objection: reject `@fontsource/inter` and require generator rollback

Rejected for now. The generator seam and tests show `@fontsource/inter` is the intentional Font Metrics runtime strategy for bundled Inter weights. Treating it as an implementation bug would discard useful implementation evidence without proving a safer dependency-free alternative.

### Objection: ignore lockfiles in generated-source baseline comparison

Rejected. Lockfiles are part of generated runtime reproducibility. Ignoring them would weaken the baseline-sync gate and could hide runtime dependency changes behind visual evidence.

### Objection: classify all lockfile drift as non-blocking dependency drift

Rejected. The comparator policy allows lockfile-only drift to be non-blocking only when package manifest runtime fields are unchanged. Experiment 01 has a package manifest runtime dependency change, so it must fail closed unless explicitly authorized and isolated.

## Outcome Matrix

| Candidate outcome | Decision | Rationale |
| --- | --- | --- |
| `authorized-dependency-migration` | rejected as overall outcome | The `@fontsource/inter` manifest migration is intentional, but the full lockfile drift includes unrelated runtime dependency updates. |
| `dependency-normalization-required` | selected | Required to isolate intentional Font Metrics dependency changes from package-manager/transitive runtime drift before baseline-sync. |
| `implementation-adjustment-required` | not selected | Current evidence does not show the `@fontsource/inter` seam is avoidable or incorrect; it is tested and tied to Font Metrics behavior. |
| `needs-more-evidence` | not selected | Evidence is enough to identify mixed intentional migration plus unrelated lockfile drift; missing work is normalization, not investigation-only uncertainty. |

## Baseline-Sync Preconditions

A later `baseline-sync` change may cite this decision only if it records all of the following:

1. The accepted dependency migration scope is limited to replacing `@next/font` with `@fontsource/inter` when the Font Metrics seam emits bundled Inter imports.
2. The lockfile snapshot is deterministic or its unrelated transitive version drift is explicitly normalized, pinned, regenerated from the intended dependency manifest, or separately authorized.
3. Previous accepted generated-source baselines remain available as rollback references.
4. Visual Diff Hard Gate evidence remains passing for the baseline-sync candidate artifacts.
5. The change does not convert baseline-sync into Font Metrics promotion, stable mismatch reduction, or global generator improvement.

## Routing

- OpenSpec: this change owns the dependency drift decision contract and claim boundaries.
- GSD: this phase records execution evidence, decision rationale, verification, and summary.
- Agent Fabric: handoff ready/complete, doctor, generated runtime drift checks.
- Architecture docs: roadmap must show that Font Metrics baseline-sync is not ready until dependency normalization or equivalent explicit lockfile authorization is completed.

## Final Claim Boundary

### Allowed

- The Experiment 01 Font Metrics dependency/runtime drift has been classified.
- The root `@next/font` → `@fontsource/inter` dependency migration is intentional and scoped to the Font Metrics seam.
- Font Metrics baseline-sync remains blocked until dependency normalization separates or authorizes unrelated transitive lockfile drift.

### Forbidden

- Font Metrics is promoted.
- Accepted baselines are replaced.
- Stable mismatch reduction is proven.
- Generated output changed in this phase.
- The entire Experiment 01 lockfile drift is authorized.
- Global `project-generator` quality improved.
