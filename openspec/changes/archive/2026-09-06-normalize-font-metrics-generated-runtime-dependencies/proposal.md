# Proposal: normalize-font-metrics-generated-runtime-dependencies

## Problem

`resolve-font-metrics-runtime-dependency-baseline-drift` concluded `dependency-normalization-required`: the root `@next/font` to `@fontsource/inter` migration is intentional for Font Metrics, but Experiment 01 `package-lock.json` also includes unrelated transitive runtime dependency drift such as `next`, `sharp`, `caniuse-lite`, and platform packages. Font Metrics baseline-sync remains unsafe until the project can isolate the authorized root dependency migration from unrelated lockfile/runtime dependency changes, or explicitly record why those dependency changes are authorized.

Without this follow-up, any Font Metrics baseline-sync change would either silently absorb unrelated runtime dependency drift or remain blocked indefinitely despite having an intentional font dependency migration.

## Change Classification

- Risk level: medium
- Change type: verification / baseline-sync preflight
- Minimum loop applicability: Characterize inventories current dependency and lockfile evidence; Select limits the work to dependency normalization readiness; Contract defines the evidence a later baseline-sync may cite; Compile writes planning/evidence/docs artifacts only; Prove validates OpenSpec, Agent Fabric, scope boundaries, and no baseline or business-code mutation.

## Affected Foundations

- Layered problem space plus `unclassified`: generated runtime dependency drift must remain attributed to the correct owner stage and must not be forced into a generator capability claim.
- Authoritative Design IR contract: not changed; dependency normalization is generated runtime evidence, not Design IR semantics.
- Deterministic generator compilation seam: not changed; this change only evaluates whether dependency evidence is stable enough for future baseline-sync.
- Visual evidence and regression acceptance: existing visual evidence may be cited as context only; this change must not claim visual-fidelity improvement or baseline replacement.

## Goals

- Determine whether Font Metrics Experiment 01 dependency evidence can be normalized to isolate the authorized `@fontsource/inter` manifest migration.
- Produce a deterministic dependency-normalization or baseline-sync-preflight report that a later `baseline-sync` change can cite.
- Define exact allowed dependency scope, lockfile evidence, regeneration or pinning expectations, and rollback requirements for a future baseline-sync.
- Preserve claim boundaries: no promotion, no stable mismatch reduction, no accepted baseline replacement, and no generated output change.

## Non-Goals

- Do not edit `packages/**` business code.
- Do not update generated output, accepted baselines, screenshots, provider artifacts, or experiment evidence.
- Do not replace Experiment 01 or Experiment 02 accepted baselines.
- Do not promote Font Metrics.
- Do not prove stable mismatch reduction or global `project-generator` improvement.
- Do not weaken generated-source comparator semantics by ignoring package manifests or lockfiles.

## Proposed Change

Create a non-mutating baseline-sync preflight that reads the prior decision and current dependency evidence, then classifies the Font Metrics dependency state as one of:

- `ready-for-baseline-sync-preflight`: authorized root migration is isolated and unrelated lockfile drift is normalized, pinned, regenerated, or explicitly reconciled.
- `dependency-normalization-blocked`: unrelated lockfile/runtime dependency drift remains unresolved.
- `implementation-adjustment-required`: the Font Metrics seam must change before dependency evidence can be stable.
- `needs-more-evidence`: required dependency, lockfile, or visual context is missing.

The change must produce the next safe action and claim boundary for a later explicit `baseline-sync` change.

## Capabilities

- Modify `residual-mismatch-baseline-readiness`.

## Decision Context

- Applies to generator capability governance: yes
- Source decision change: `openspec/changes/archive/2026-09-06-resolve-font-metrics-runtime-dependency-baseline-drift/`
- Decision status: selected
- Candidate capability: Font Metrics dependency normalization before baseline sync
- Problem-space category: Typography and text layout; agent-environment dependency/runtime drift; generated-source baseline readiness governance
- Open `unclassified` findings: none accepted at initialization; execution must record unresolved dependency or owner ambiguity as blocking.
- Evidence consumed: runtime dependency baseline drift decision, prior Font Metrics readiness report, Experiment 01/02 conservative comparator reports, generated-source comparator dependency policy, archived Font Metrics visual evidence.
- Allowed implementation claim: dependency-normalization readiness has been evaluated and a next safe action for Font Metrics baseline-sync was identified.
- Forbidden implementation claim: accepted baselines are replaced, Font Metrics is promoted, stable mismatch reduction is proven, generated output changed, or global generator quality improved.
- Promotion evidence required: not applicable; promotion remains a later separate decision.

## Generator Capability Work Mode

- Mode: promotion-readiness
- Why this mode: this change evaluates whether Font Metrics has enough deterministic dependency evidence for a later baseline-sync; it does not update accepted baselines or generator behavior.
- Why other modes are excluded: `implementation-iteration` is excluded because no generator behavior should change; `baseline-sync` is excluded because accepted baselines must not be updated in this preflight; `discovery-probe` is excluded because no isolated probe intervention is being run.
- Allowed actions: inspect archived decisions and comparator reports; inspect package manifest and lockfile evidence; produce dependency-normalization readiness report; update planning, OpenSpec, and architecture documentation outcomes.
- Forbidden actions: edit `packages/**`; update generated output; update accepted baselines, screenshots, manifests, provider artifacts, or experiment evidence; promote Font Metrics.
- Required evidence gates: dependency scope isolation, lockfile drift classification, owner-stage attribution, normalization or pinning evidence, rollback/follow-up path, claim boundaries, architecture drift check.
- Allowed claims: Font Metrics dependency-normalization readiness was evaluated and a next safe baseline-sync action was identified.
- Forbidden claims: baseline replacement, promotion, stable mismatch reduction, visual improvement, output behavior change, or global generator improvement.
- Output-affecting: no.
- Visual Diff Hard Gate: not-applicable because this change must not modify output or claim visual-fidelity/mismatch improvement.
- Stop/split conditions: if resolving dependency drift requires package code changes, generated output changes, accepted baseline mutation, or dependency pinning policy implementation, stop and split into the appropriate mode-specific change.

## Risks

- Treating lockfile drift as harmless could hide runtime behavior changes behind visual evidence.
- Treating the intentional `@fontsource/inter` migration as enough could authorize unrelated dependency changes.
- Over-scoping this preflight into baseline-sync would collapse readiness and accepted baseline mutation.

## Success Criteria

- Dependency-normalization readiness report exists under the GSD phase.
- The report separates authorized root manifest migration from unrelated lockfile drift.
- The report declares one readiness outcome and one next safe action.
- OpenSpec delta spec defines baseline-sync preflight evidence requirements.
- `.planning/ROADMAP.md` and architecture roadmap stay aligned.
- `openspec validate <change-id> --strict`, `openspec validate --all --strict`, `agent-fabric doctor`, `agent-fabric generate --runtime all --check`, `git diff --check`, and protected-scope checks pass.
