# Proposal: implement-generated-runtime-dependency-determinism-policy

## Problem

`normalize-font-metrics-generated-runtime-dependencies` ended with `implementation-adjustment-required`. The direct `@next/font` to `@fontsource/inter` manifest migration is isolated and intentional for Font Metrics, but Experiment 01 `package-lock.json` still contains unrelated transitive runtime dependency drift. Because generated projects currently emit permissive dependency ranges such as `^15.0.0`, `^19.0.0`, and `^5.3.0`, regenerated lockfiles can resolve different `next`, `sharp`, `caniuse-lite`, platform, or type package versions even when generator behavior has not changed.

This blocks Font Metrics baseline-sync because accepting generated-source baselines would silently absorb ambient dependency resolution drift. The project now needs a bounded implementation change that makes generated runtime dependency evidence deterministic enough for future baseline-sync decisions.

## Change Classification

- Risk level: medium
- Change type: implementation
- Minimum loop applicability: Characterize identifies current generated runtime dependency nondeterminism; Select chooses the smallest deterministic policy seam; Contract defines dependency manifest and lockfile expectations; Compile implements the seam without broad generator rewrites; Prove runs focused tests, generated-source drift checks, and Visual Diff Hard Gate when generated output is affected.

## Affected Foundations

- Layered problem space plus `unclassified`: dependency/runtime drift remains attributed to generated runtime dependency determinism rather than being forced into typography, layout, or visual mismatch capabilities.
- Authoritative Design IR contract: not changed; dependency determinism is generated runtime policy, not Design IR semantics.
- Deterministic generator compilation seam: changed in a bounded way to make generated package/runtime dependency output deterministic.
- Visual evidence and regression acceptance: output-affecting generated source changes require fresh generated project artifacts, browser screenshots, visual diff evidence, and generated-source drift classification before completion.

## Goals

- Implement a deterministic generated runtime dependency policy that prevents unrelated transitive dependency drift from blocking Font Metrics baseline-sync.
- Keep the implementation minimal and localized to the generated runtime dependency seam.
- Preserve existing Font Metrics behavior while stabilizing generated dependency manifests or lockfile expectations.
- Produce evidence that a later Font Metrics `baseline-sync` change can cite.
- Preserve claim boundaries: no baseline replacement, no promotion, no stable mismatch reduction.

## Non-Goals

- Do not update accepted baselines or screenshots.
- Do not promote Font Metrics or any generator capability.
- Do not claim stable mismatch reduction or global generator improvement.
- Do not rewrite the broad project generator, delivery runner, or environment system.
- Do not ignore package manifests or lockfiles to bypass generated-source gates.
- Do not broaden dependency policy to unrelated package managers unless required by the minimal seam.

## Proposed Change

Implement the smallest deterministic generated runtime dependency policy. The expected primary strategy is to remove ambient semver drift from generated project dependency manifests by emitting exact dependency versions for generated runtime packages, including Font Metrics dependencies when present. If execution shows exact versions are insufficient, stop and split rather than silently broadening scope.

The change should verify that generated `package.json` dependency declarations are deterministic and that generated-source dependency drift reports can distinguish the authorized `@fontsource/inter` dependency from unrelated lockfile drift.

## Capabilities

- Modify `generated-source-drift-normalization`.

## Decision Context

- Applies to generator capability governance: yes
- Source decision changes:
  - `openspec/changes/archive/2026-09-06-normalize-font-metrics-generated-runtime-dependencies/`
  - `openspec/changes/archive/2026-09-06-resolve-font-metrics-runtime-dependency-baseline-drift/`
- Decision status: selected
- Candidate capability: Generated Runtime Dependency Determinism Policy
- Problem-space category: agent-environment dependency/runtime drift; generated-source baseline readiness governance; deterministic generator compilation seam
- Open `unclassified` findings: none accepted at initialization; execution must record unresolved dependency owner ambiguity as blocking.
- Evidence consumed: dependency-normalization readiness report, runtime dependency baseline drift decision, Font Metrics readiness report, conservative comparator reports, generated-source comparator dependency policy.
- Allowed implementation claim: generated runtime dependency determinism policy was implemented and verified within the scoped seam.
- Forbidden implementation claim: Font Metrics baseline-sync is complete, accepted baselines are replaced, Font Metrics is promoted, stable mismatch reduction is proven, or global generator quality improved.
- Promotion evidence required: not applicable; promotion remains a later separate decision.

## Generator Capability Work Mode

- Mode: implementation-iteration
- Why this mode: this change may modify generated runtime dependency output and package manifest semantics behind a bounded seam.
- Why other modes are excluded: `promotion-readiness` already selected the follow-up; `baseline-sync` is excluded because accepted baselines must not be updated; `discovery-probe` is excluded because no ranking probe is being run.
- Allowed actions: modify focused dependency generation/comparison/runtime policy code; add focused tests; produce generated runtime dependency evidence; run fresh workflow or generated-source checks needed to prove the seam.
- Forbidden actions: update accepted baselines, accepted screenshots, provider artifacts, or experiment evidence; promote Font Metrics; claim stable mismatch reduction; rewrite broad generator architecture.
- Required evidence gates: deterministic package manifest behavior, lockfile drift classification, generated-source drift classification, Visual Diff Hard Gate for output-affecting generated artifacts, architecture drift check, allowed/forbidden claims.
- Allowed claims: deterministic dependency policy was implemented for the scoped generated runtime seam and supports a later baseline-sync preflight.
- Forbidden claims: accepted baseline replacement, promotion, stable mismatch reduction, visual improvement, full lockfile authorization, or global generator improvement.
- Output-affecting: yes, if generated `package.json` or generated source artifacts change.
- Visual Diff Hard Gate: required if generated project artifacts are produced or changed for Experiment 01/02; cannot be replaced by unit tests or generated-source comparator checks.
- Stop/split conditions: if implementation requires changing package manager, installing dependencies with network access, updating accepted baselines, or broad delivery-runner/runtime rewrites beyond the dependency seam, stop and split.

## Risks

- Exact dependency versions may reduce ambient lockfile drift but still require controlled lockfile regeneration.
- Changing generated `package.json` is output-affecting and may trigger generated-source drift, so visual and source evidence must remain separate.
- Over-normalizing comparator output could hide real runtime dependency changes.

## Success Criteria

- A bounded deterministic dependency seam exists and is covered by focused tests.
- Generated direct dependency declarations are deterministic, preferably exact versions rather than broad semver ranges.
- Generated-source comparator behavior still fails closed for unauthorized package manifest/runtime dependency changes.
- Fresh evidence records whether Experiment 01 lockfile drift is eliminated, reduced to the authorized root migration, or still blocked with a precise follow-up.
- Visual Diff Hard Gate evidence is recorded for any output-affecting generated project check.
- OpenSpec validation, Agent Fabric checks, relevant package tests, and protected-scope checks pass.
