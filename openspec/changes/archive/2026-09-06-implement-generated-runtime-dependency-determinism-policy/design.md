# Design: implement-generated-runtime-dependency-determinism-policy

## Overview

This change turns the prior dependency-normalization decision into a bounded implementation. The immediate problem is not typography rendering itself; it is that generated project runtime dependency declarations allow ambient package resolution drift. That drift appears in `package-lock.json` and blocks Font Metrics baseline-sync.

The preferred minimal seam is generated project dependency policy: make generated dependency declarations deterministic, then verify comparator behavior and visual safety. This avoids broad rewrites and avoids weakening generated-source gates.

## Five-Step Loop

### 1. Characterize

- Current generator emits generated project dependencies with permissive ranges.
- Font Metrics adds `@fontsource/inter` when bundled Inter weights are needed.
- Prior evidence shows direct manifest drift is isolated to `@next/font` removal and `@fontsource/inter` addition, while lockfile drift includes unrelated transitive changes.
- Owner is expected to be primarily `project-generator` for manifest emission and possibly `agent-environment` / `delivery-runner` if controlled lockfile generation or comparator evidence needs adjustment.

### 2. Select

Select the smallest safe implementation seam:

1. First preference: exact generated dependency versions in `project-generator` package manifest emission.
2. If exact versions are insufficient, consider a narrowly scoped generated runtime dependency policy helper or comparator evidence adjustment.
3. Do not implement broad package-manager orchestration or baseline-sync in this change.

Rejected alternatives:

- Ignore lockfiles: rejected because it weakens reproducibility.
- Authorize all lockfile drift: rejected because it hides unrelated runtime changes.
- Update accepted baselines now: rejected because this is not `baseline-sync` mode.
- Rewrite generator architecture: rejected as too broad.

### 3. Contract

The implementation contract must ensure:

- Generated dependency declarations are deterministic and inspectable.
- Font Metrics dependencies remain emitted only when the Font Metrics seam requires them.
- Dependency policy is testable without fixture-specific experiment ids.
- Comparator semantics continue to block unauthorized dependency/runtime drift.
- A later `baseline-sync` change can cite the produced evidence but must still update accepted baselines separately.

### 4. Compile

Allowed implementation scope:

- `packages/project-generator/**` for generated dependency manifest policy.
- Focused tests in `packages/project-generator/test/**`.
- If strictly required, small comparator or evidence-reporting updates in `packages/delivery-runner/**`, split into modules rather than adding more logic to an existing `index.ts`.

Not allowed:

- accepted baseline mutation,
- generated evidence promotion,
- broad runner rewrites,
- provider refresh,
- screenshot acceptance.

### 5. Prove

- Run focused project-generator tests for package manifest determinism.
- Run generated-source comparator tests if comparator behavior changes.
- Run relevant Experiment 01/02 reuse-source or candidate workflow only if needed and available without credentials; if user-only commands are needed, report exact commands.
- For output-affecting generated project changes, record Visual Diff Hard Gate evidence before handoff completion.
- Record generated-source drift classification separately from visual evidence.

## Implementation Guidance

The most likely first patch is to replace generated dependency ranges with exact versions, for example:

- `@fontsource/inter`: `5.3.0`
- `next`: current pinned version selected by the project policy
- `react`: current pinned version selected by the project policy
- `react-dom`: current pinned version selected by the project policy
- dev dependency versions likewise pinned if emitted into generated projects

The implementation should avoid scattering version literals. Prefer a small helper/module such as `generated-runtime-dependencies.ts` under `packages/project-generator/src/` if changing `packages/project-generator/**`, in line with the project rule to avoid growing `index.ts` further.

## Stop Conditions

Stop and ask or split if:

- choosing exact versions requires a product decision not present in the repo,
- running package install or workflow commands requires network/provider credentials,
- dependency determinism requires modifying `packages/agent-environment/**` or `packages/delivery-runner/**` beyond a narrow evidence seam,
- visual diff evidence cannot be produced for output-affecting generated project changes,
- accepted baselines need to change.
