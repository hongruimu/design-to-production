# Font Metrics Dependency Normalization Readiness

## Decision

- Change: `normalize-font-metrics-generated-runtime-dependencies`
- Work mode: `promotion-readiness`
- Decision: `implementation-adjustment-required`
- Baseline-sync readiness: not ready
- Root dependency migration: isolated at package manifest level and intentionally scoped to Font Metrics.
- Lockfile normalization: not ready; Experiment 01 candidate lockfile contains unrelated transitive runtime dependency drift beyond the authorized `@fontsource/inter` migration.
- Next safe action: create a small implementation change for generated runtime dependency determinism, likely in the generated project dependency policy / environment boundary, before any Font Metrics baseline-sync change.
- Allowed claim: Font Metrics dependency-normalization readiness has been evaluated and the required follow-up was identified.
- Forbidden claims: accepted baselines are replaced; Font Metrics is promoted; stable mismatch reduction is proven; generated output changed in this phase; full Experiment 01 lockfile drift is authorized; global `project-generator` quality improved.

## Evidence Inventory

| Evidence | Path | Status | Notes |
| --- | --- | --- | --- |
| Runtime dependency decision | `.planning/phases/resolve-font-metrics-runtime-dependency-baseline-drift/runtime-dependency-baseline-drift-decision.md` | present | Prior decision was `dependency-normalization-required`. |
| Prior readiness report | `.planning/phases/prepare-font-metrics-baseline-sync-readiness/font-metrics-baseline-sync-readiness-report.md` | present | Font Metrics baseline-sync was blocked by generated-source dependency/runtime drift. |
| Experiment 01 comparator | `.planning/phases/prepare-font-metrics-baseline-sync-readiness/comparator-reports/experiment-01-cruip-simple-light.conservative.json` | present | `package.json` and `package-lock.json` are blocking `semantic-output-drift`. |
| Experiment 02 comparator | `.planning/phases/prepare-font-metrics-baseline-sync-readiness/comparator-reports/experiment-02-generalization-challenge.conservative.json` | present | `package-lock.json` was non-blocking because package manifest runtime fields were unchanged. |
| Comparator policy | `.planning/phases/implement-generated-source-comparator-dependency-determinism/generated-source-comparator-characterization.md` | present | Runtime/build-impact manifest changes block; lockfile-only drift is non-blocking only when manifest runtime fields are unchanged. |
| Accepted Experiment 01 generated manifest | `examples/experiment-01-cruip-simple-light/generated/cruip-simple-light/package.json` | read-only | Contains `@next/font` plus ranged Next/React dependencies. |
| Candidate Experiment 01 generated manifest | `examples/experiment-01-cruip-simple-light/artifacts/candidates/font-metrics-gate-exp01/generated/cruip-simple-light/package.json` | read-only | Replaces `@next/font` with `@fontsource/inter`; other direct dependency ranges remain unchanged. |
| Accepted/Candidate Experiment 01 lockfiles | `examples/experiment-01-cruip-simple-light/**/package-lock.json` | read-only | Lockfile contains 42 changed package entries, including unrelated transitive drift. |

## Manifest-Level Classification

Accepted direct runtime dependencies:

- `@next/font`: `^14.2.15`
- `next`: `^15.0.0`
- `react`: `^19.0.0`
- `react-dom`: `^19.0.0`

Candidate direct runtime dependencies:

- `@fontsource/inter`: `^5.3.0`
- `next`: `^15.0.0`
- `react`: `^19.0.0`
- `react-dom`: `^19.0.0`

Direct manifest differences:

| Dependency | Accepted | Candidate | Classification | Owner |
| --- | --- | --- | --- | --- |
| `@next/font` | `^14.2.15` | absent | authorized root migration removal | `project-generator` / generated runtime |
| `@fontsource/inter` | absent | `^5.3.0` | authorized root migration addition | `project-generator` / generated runtime |

Assessment:

- The direct manifest delta is isolated to the known Font Metrics root dependency migration.
- This part can be cited by a later baseline-sync as the authorized dependency scope.
- The direct dependency ranges for `next`, `react`, `react-dom`, `@types/*`, `playwright`, and `typescript` are unchanged, but they remain permissive ranges.

## Lockfile-Level Classification

The Experiment 01 lockfile changed package entries include both the authorized root dependency migration and unrelated transitive/runtime dependency changes.

Examples of unrelated lockfile drift:

| Package entry | Accepted | Candidate | Classification | Owner |
| --- | --- | --- | --- | --- |
| `node_modules/next` | `15.5.23` | `15.5.25` | unrelated transitive/runtime drift | `agent-environment` / generated runtime dependency policy |
| `node_modules/@next/env` | `15.5.23` | `15.5.25` | unrelated transitive/runtime drift | `agent-environment` / generated runtime dependency policy |
| `node_modules/@next/swc-*` | `15.5.23` | `15.5.25` | unrelated platform runtime drift | `agent-environment` / generated runtime dependency policy |
| `node_modules/sharp` | `0.34.5` | `0.35.4` | unrelated transitive/runtime drift | `agent-environment` / generated runtime dependency policy |
| `node_modules/@img/sharp-*` | `0.34.5` | `0.35.4` | unrelated platform runtime drift | `agent-environment` / generated runtime dependency policy |
| `node_modules/caniuse-lite` | `1.0.30001809` | `1.0.30001810` | unrelated transitive metadata/runtime drift | `agent-environment` / generated runtime dependency policy |
| `node_modules/@types/react-dom` | `19.2.4` | `19.2.5` | unrelated dev dependency drift | `agent-environment` / generated runtime dependency policy |

Assessment:

- The lockfile cannot be normalized from current evidence alone because it includes unrelated dependency graph changes produced under permissive semver ranges.
- Treating the whole lockfile as authorized would silently accept dependency updates that are not part of Font Metrics.
- Ignoring the lockfile would weaken generated runtime reproducibility and contradict the generated-source comparator policy.

## Issue Analysis Governance

- Problem Type: generated runtime dependency determinism and baseline-sync readiness.
- Affected Gates: generated-source drift, dependency determinism, baseline sync, promotion readiness, archive readiness, workflow routing, and claim boundaries.
- Evidence Observed: direct manifest drift is limited to `@next/font` removal and `@fontsource/inter` addition; lockfile drift contains 42 changed entries including unrelated Next, Sharp, caniuse-lite, and type package changes.
- Root Cause: mixed. Font Metrics intentionally changes the root font dependency, while permissive dependency ranges and install-time dependency resolution allow unrelated transitive package versions to shift.
- Unclassified: none for the direct root migration; unrelated transitive lockfile drift remains unauthorized but classified as generated runtime dependency determinism work.
- Decision: `implementation-adjustment-required` because a deterministic baseline-sync input cannot be produced without changing generated runtime dependency policy, package manifest exactness, package manager behavior, or lockfile generation rules.
- Minimal Fix: do not baseline-sync Font Metrics yet; implement a deterministic generated runtime dependency policy before re-running baseline-sync preflight.
- Durable Fix: generated projects should produce or consume dependency manifests/lockfiles in a way that separates intentional generator capability dependencies from ambient registry drift.
- Verification Evidence: OpenSpec validation, Agent Fabric handoff checks, Agent Fabric doctor/generate check, diff whitespace check, and protected-scope check.

## Adversarial Review

### Objection: direct manifest drift is isolated, so baseline-sync can proceed

Rejected. Baseline-sync accepts generated-source artifacts, not only package manifests. The lockfile still contains unrelated runtime dependency changes that could affect reproducibility.

### Objection: lockfile drift is harmless because visual evidence already passed

Rejected. Visual safety does not prove dependency determinism, and baseline-sync would make dependency state part of the accepted source baseline.

### Objection: delete or ignore generated lockfiles

Rejected in this change. That would change generated runtime policy and comparator semantics, which requires a separate implementation or workflow policy change with explicit acceptance.

### Objection: classify this as `dependency-normalization-blocked` instead

Partially accepted as an intermediate observation: normalization is blocked in current artifacts. The final readiness outcome is `implementation-adjustment-required` because the next safe action is not more read-only analysis; it requires changing generated runtime dependency determinism policy or generated package/lock behavior.

## Outcome Matrix

| Outcome | Decision | Rationale |
| --- | --- | --- |
| `ready-for-baseline-sync-preflight` | rejected | Existing lockfile drift is not isolated to the authorized `@fontsource/inter` migration. |
| `dependency-normalization-blocked` | not final | True as an observation, but the blocker has a concrete implementation-policy cause. |
| `implementation-adjustment-required` | selected | Deterministic dependency evidence likely requires generated runtime dependency policy changes, exact dependency pinning, lockfile generation rules, or package manager normalization. |
| `needs-more-evidence` | rejected | Existing evidence is enough to identify the blocker and route the next safe work. |

## Required Follow-Up Contract

A future implementation change should define a deterministic generated runtime dependency policy before Font Metrics baseline-sync. It should decide and verify one of these strategies:

1. Pin generated direct dependencies to exact versions so lockfile transitive resolution is stable.
2. Generate and compare lockfiles from a controlled package-manager/runtime environment.
3. Split generated dependency manifests from lockfile snapshots and require explicit authorization for lockfile changes.
4. Introduce a comparator normalization rule only if it can prove the normalized fields are non-rendering and non-runtime-impacting.

That follow-up may need to touch `packages/project-generator/**`, `packages/agent-environment/**`, `packages/delivery-runner/**`, or verification tooling depending on the chosen owner boundary, so it must be created as a separate mode-specific implementation change.

## Final Claim Boundary

### Allowed

- Dependency-normalization readiness was evaluated for Font Metrics.
- The direct `@next/font` to `@fontsource/inter` migration is isolated at manifest level.
- Existing Experiment 01 lockfile evidence is not ready for baseline-sync.
- The next safe work is generated runtime dependency determinism policy implementation.

### Forbidden

- Font Metrics is promoted.
- Accepted baselines are replaced.
- Stable mismatch reduction is proven.
- Generated output changed in this phase.
- Full Experiment 01 lockfile drift is authorized.
- Global `project-generator` quality improved.
