# Tasks: implement-generated-runtime-dependency-determinism-policy

## Change Guardrails

- [x] Source-of-truth ownership is unchanged or explicitly updated.
- [x] This change does not create a second interpretation of the same fact.
- [x] Forbidden behavior has a test, or an explicit N/A reason is recorded.
- [x] Affected templates, policies, docs, and current project replay were checked when relevant.
- [x] Completion claims are backed by fresh verification evidence.
- [x] Visual diff hard gate is required for generated project output changes and cannot be replaced by unit tests or generated-source comparator checks.
- [x] Issue analysis governance is applied if dependency/runtime drift, baseline-sync readiness, workflow routing, or evidence sufficiency changes during implementation.

## Generator Capability Work Mode

- [x] Declare mode as `implementation-iteration`.
- [x] Record why `promotion-readiness`, `baseline-sync`, and `discovery-probe` are excluded.
- [x] Record mode-specific allowed actions, forbidden actions, required evidence gates, allowed claims, forbidden claims, output-affecting status, Visual Diff Hard Gate status, and stop/split conditions.
- [x] Verify implementation completion, promotion readiness, accepted baseline replacement, and stable mismatch reduction are not collapsed into one claim.
- [x] If implementation requires baseline mutation, package-manager orchestration, provider refresh, or broad runtime rewrites, stop and split.

## Characterize

- [x] Read prior dependency-normalization readiness evidence and runtime dependency drift decisions.
- [x] Identify current generated package manifest dependency version policy and emitted dependency ranges.
- [x] Identify whether package-lock drift is caused by generated manifest ranges, install environment, comparator policy, or another owner.
- [x] Record protected scopes and required reads before editing implementation files.

## Select

- [x] Choose the smallest deterministic dependency seam, preferring generated dependency manifest policy before broader runner changes.
- [x] Record rejected alternatives such as ignoring lockfiles, authorizing all lockfile drift, or updating baselines.
- [x] Confirm exact stop/split conditions for dependency install, generated artifact mutation, or cross-package changes.

## Contract

- [x] Update `generated-source-drift-normalization` with deterministic dependency policy requirements.
- [x] Define allowed dependency drift and blocking dependency drift after implementation.
- [x] Define evidence a later Font Metrics `baseline-sync` may cite.

## Implementation

- [x] Implement deterministic generated runtime dependency policy in the selected seam.
- [x] If editing `packages/**` TypeScript, keep logic split into focused modules rather than adding broad logic to `index.ts`.
- [x] Update focused tests for deterministic dependency declarations and capability-specific dependencies.
- [x] Update comparator or evidence reporting only if required by the selected seam.
- [x] Do not update accepted baselines, screenshots, provider source artifacts, or experiment evidence.

## Verification

- [x] Run focused package tests for changed code.
- [x] Run generated-source comparator tests if comparator behavior changes. N/A: comparator behavior did not change; workflow comparator reports were inspected instead.
- [x] Run `npx openspec validate implement-generated-runtime-dependency-determinism-policy --strict`.
- [x] Run `npx openspec validate --all --strict`.
- [x] Run `npx agent-fabric doctor --target .`.
- [x] Run `npx agent-fabric generate --target . --runtime all --check`.
- [x] Run `git diff --check`.
- [x] For output-affecting generated project changes, produce fresh generated project artifacts, browser render evidence, target and generated screenshots, visual diff or mismatch report, threshold, viewport, command, timestamp, and passing result.
- [x] Verify no accepted baseline, accepted screenshot, provider artifact, or experiment evidence file changed.

## Architecture Drift Check

- [x] Confirm implementation aligns with `docs/architecture/project-generator-system-roadmap.md`.
- [x] Confirm generated dependency determinism remains separate from baseline-sync and promotion.
- [x] Confirm future next steps are mode-specific and do not require repeated prompt caveats.
