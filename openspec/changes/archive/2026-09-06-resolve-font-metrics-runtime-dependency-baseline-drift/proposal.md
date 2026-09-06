# Proposal: resolve-font-metrics-runtime-dependency-baseline-drift

## Problem

`prepare-font-metrics-baseline-sync-readiness` evaluated Font Metrics baseline-sync readiness and returned `blocked-by-drift`. The blocking item is Experiment 01 generated-source dependency/runtime drift: `package.json` changed from `@next/font` to `@fontsource/inter`, and `package-lock.json` changed accordingly. Under current conservative comparator semantics, this is blocking `semantic-output-drift` owned by `agent-environment` until the project explicitly decides whether the dependency migration is an authorized Font Metrics baseline-sync prerequisite, a dependency normalization issue, or an implementation issue to avoid.

Without this follow-up, Font Metrics cannot safely proceed to `baseline-sync` or promotion evaluation, because accepted baseline replacement would silently absorb dependency/runtime semantics.

## Change Classification

- Risk level: medium
- Change type: verification
- Minimum loop applicability: Characterize inventories the dependency drift and supporting evidence; Select limits the scope to a non-mutating authorization decision; Contract defines the allowed outcomes; Compile writes only planning/evidence/docs artifacts; Prove validates OpenSpec, Agent Fabric, scope boundaries, and no baseline or business-code mutation.

## Affected Foundations

- Layered problem space plus `unclassified`: dependency/runtime drift must preserve owner-stage attribution and remain blocking if authorization cannot be proven.
- Authoritative Design IR contract: not directly changed; this change decides runtime dependency authorization, not Design IR semantics.
- Deterministic generator compilation seam: not changed; if dependency migration is rejected as an implementation problem, a later `implementation-iteration` change must address it.
- Visual evidence and regression acceptance: existing visual evidence may be reviewed only to ensure dependency authorization does not claim mismatch improvement or promotion.

## Decision Context

Required when this change modifies `packages/project-generator/**` or claims generator capability, visual-fidelity, or mismatch improvement. For unrelated changes, set `Applies to generator capability governance` to `no` and record the reason.

- Applies to generator capability governance: yes
- Source decision change: `openspec/changes/archive/2026-09-06-prepare-font-metrics-baseline-sync-readiness/`
- Decision status: selected
- Candidate capability: Font Metrics runtime dependency baseline drift resolution
- Problem-space category: Typography and text layout; agent-environment dependency/runtime drift; generated-source baseline readiness governance
- Open `unclassified` findings: none accepted at initialization; execution must record unresolved dependency semantics as blocking if they cannot be authorized.
- Evidence consumed: Font Metrics readiness report, conservative comparator reports, current dependency drift policy, archived Font Metrics visual evidence.
- Allowed implementation claim: the `@next/font` to `@fontsource/inter` dependency migration has been evaluated and classified as authorized, normalization-required, implementation-adjustment-required, or needs-more-evidence.
- Forbidden implementation claim: accepted baselines are replaced, Font Metrics is promoted, stable mismatch reduction is proven, generated output changed, or global generator quality improved.
- Promotion evidence required: not applicable; promotion remains a later separate decision.

## Generator Capability Work Mode

Required when this change modifies `packages/project-generator/**`, claims generator capability work, evaluates generator capability readiness, updates accepted generator baselines, or runs generator capability discovery probes. For unrelated changes, set `Mode` to `not-applicable` with a reason.

- Mode: promotion-readiness
- Why this mode: the change decides whether a dependency/runtime drift can be authorized as a prerequisite for a future baseline-sync change.
- Why other modes are excluded: it does not implement generator behavior, does not mutate accepted baselines, and does not run discovery probes.
- Allowed actions: inspect archived readiness/comparator evidence; inspect package manifest and lockfile diffs; produce an authorization decision and next safe action; update planning/docs/specs.
- Forbidden actions: edit `packages/**`; update generated output; update accepted baselines, screenshots, manifests, provider artifacts, or experiment evidence; promote Font Metrics.
- Required evidence gates: dependency/runtime diff characterization, owner-stage attribution, authorization rationale, rollback/follow-up path, claim boundaries, architecture drift check.
- Allowed claims: the runtime dependency drift was evaluated and a next safe action was identified.
- Forbidden claims: baseline replacement, promotion, stable mismatch reduction, visual improvement, output behavior change, or global generator improvement.
- Output-affecting: no
- Visual Diff Hard Gate: not-applicable; existing visual evidence may be reviewed as context only.
- Stop/split conditions: if the decision requires changing generator dependency emission, dependency installation behavior, accepted baselines, or generated output, stop and create a mode-specific follow-up.

## Goals

- Decide whether `@next/font` to `@fontsource/inter` is an authorized Font Metrics baseline-sync prerequisite.
- Distinguish authorized dependency migration, dependency normalization work, implementation adjustment, and missing evidence.
- Preserve baseline-sync and promotion boundaries.
- Produce a follow-up-ready decision that unblocks or redirects Font Metrics baseline-sync work.

## Non-Goals

- Do not edit `packages/**`.
- Do not update accepted baselines, screenshots, generated source, baseline manifests, provider artifacts, or experiment evidence.
- Do not change generated output or generator dependency emission.
- Do not promote Font Metrics.
- Do not claim stable mismatch reduction or global generator improvement.

## Proposed Change

Create a non-mutating dependency-readiness decision for Font Metrics baseline-sync. The execution should review the Experiment 01 package manifest and lockfile drift, classify whether the drift is an intended capability prerequisite or an avoidable implementation/dependency issue, and produce one decision:

- `authorized-dependency-migration`
- `dependency-normalization-required`
- `implementation-adjustment-required`
- `needs-more-evidence`

The decision must include allowed/forbidden claims and the next safe follow-up mode.

## Capabilities

### New Capabilities

- None.

### Modified Capabilities

- `residual-mismatch-baseline-readiness`: add a runtime dependency drift resolution contract before Font Metrics baseline-sync may proceed.

## Minimum Slice Rationale

- Why this is the smallest safe change: it resolves only the dependency/runtime blocker identified by the previous readiness change.
- Why broader work is deferred: baseline mutation, generator implementation adjustment, and promotion require separate work modes.
- What would make this change stop, split, or be re-scoped: need to edit `packages/**`, mutate baselines, generate new output, or claim promotion/visual improvement.

## Affected Projects

- Project: workflow planning / evidence governance
- Reason: dependency drift authorization affects baseline-sync readiness and future mode routing.
- Boundary impact: planning/spec/docs only.

- Project: agent-environment / project-generator boundary
- Reason: dependency/runtime drift is owned by environment semantics but triggered by a generator capability candidate.
- Boundary impact: no implementation changes; ownership is recorded for follow-up only.

## Success Criteria

- The dependency drift is classified with one of the four allowed outcomes.
- The decision cites concrete package manifest/lockfile evidence and prior readiness evidence.
- The next safe work mode is explicit.
- No `packages/**`, generated output, accepted baselines, screenshots, provider artifacts, or experiment evidence are modified.
- `openspec validate --all --strict`, `agent-fabric doctor --target .`, and runtime drift checks pass.

## Issue Analysis Governance

- Required: yes
- Reason: this change affects baseline-sync readiness, dependency/runtime drift, evidence sufficiency, workflow routing, and claim boundaries.
- Problem Type: dependency/runtime drift, generated-source drift, baseline-readiness blocker, claim-boundary governance
- Affected Gate: baseline sync, generated-source drift, promotion readiness, archive readiness
- Allowed Claims: dependency drift was evaluated and a next safe action was identified.
- Forbidden Claims: baseline replacement, Font Metrics promotion, stable mismatch reduction, output behavior change, or global generator improvement.

## Visual Diff Hard Gate

- Required: no
- Reason: this change must not modify generated output or claim visual-fidelity/mismatch improvement.
- Required evidence when `yes`: not applicable.
- Blocking rule: if execution changes generated output or claims visual improvement, stop or split into an output-affecting change with full Visual Diff Hard Gate evidence.

## Drift Expectations

- Architecture docs expected to change: yes, roadmap should record the dependency drift decision and next safe action.
- OpenSpec specs expected to change: yes, `residual-mismatch-baseline-readiness` delta.
- Agent required reads expected to change: no.
- Evidence or baseline expected to change: GSD decision report only; accepted evidence and baselines must not change.

## Open Questions

- Is `@fontsource/inter` an intentional runtime dependency required by Font Metrics, or should the generator preserve a dependency-free CSS fallback path for Experiment 01?
- If authorized, what exact later `baseline-sync` scope may cite this decision?
