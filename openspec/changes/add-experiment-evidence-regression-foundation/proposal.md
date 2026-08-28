## Why

Experiment 01 and Experiment 02 reached accepted local results, but their generated output and evidence directories are excluded by the repository-wide ignore rules, so a fresh clone cannot independently retrieve or verify the accepted snapshots. The current baseline evaluator can also skip missing evidence files, creating a risk that reported metrics pass while referenced artifacts are absent.

This change makes accepted experiment evidence durable, portable, and strictly verifiable before Experiment 03 adds multi-page and design-system complexity.

## What Changes

- Define accepted artifact classes for durable, regenerable, and local-only evidence.
- Add machine-readable accepted baseline manifests for Experiment 01 and Experiment 02 with portable locators, sizes, hashes, quality gates, and explicit update policy.
- Make archive-integrity checks fail on missing files, hash mismatches, mixed-run evidence, unsafe secret material, or undeclared required artifacts.
- Add Experiment 02 and aggregate baseline commands alongside the existing Experiment 01 baseline.
- Expose cached-source regeneration as a stable no-token workflow that rebuilds downstream evidence without overwriting the accepted snapshot.
- Separate archive check, cached-source regeneration, provider refresh, and baseline update into explicit operator modes.
- Add minimum run identity, runtime fingerprint, visual parameters, and operational counters needed to diagnose regression differences.
- Preserve read compatibility with existing Experiment 01 and Experiment 02 `v0` evidence while introducing stricter accepted manifests.
- Keep full experiment-runner unification, Experiment 03 component metrics, hosted artifact services, and automatic repair outside this change.

## Capabilities

### New Capabilities

- `experiment-evidence-regression-foundation`: Defines durable accepted artifact policy, strict archive integrity, cached-source regeneration, Experiment 02 regression baselines, aggregate baseline evaluation, and explicit baseline update behavior.

### Modified Capabilities

- `experiment-01-cruip-simple-light`: Strengthens the accepted Experiment 01 baseline so required evidence must be materializable, present, hash-verified, and regenerable from frozen source artifacts.
- `experiment-02-generalization-challenge`: Adds durable accepted evidence and an offline regression baseline without changing the accepted Landwind quality measurements.
- `figma-api-source-baseline`: Requires portable source artifact references and supports frozen provider source artifacts as explicit cached-source regeneration input.
- `visual-refinement-loop-contract`: Adds run identity and strict accepted-artifact integrity semantics so missing evidence cannot be silently skipped by baseline evaluation.

## Impact

- Primary implementation: `packages/delivery-runner` for manifests, integrity evaluation, baseline commands, cached-source orchestration, candidate-run isolation, and explicit update flow.
- Supporting package-scoped changes: `packages/source-adapters` for portable source references, `packages/agent-environment` for runtime fingerprints, and `packages/verification-loop` for visual artifact identity and parameters.
- Root workflow surface: new baseline and regeneration commands plus fresh-clone verification instructions.
- Repository evidence policy: curated structured and binary evidence uses regular Git in the first implementation; generated project source is regenerated and compared by tree hash; dependency and build caches remain local-only. The manifest storage type remains extensible so larger evidence sets can move to Git LFS or an external immutable store later.
- Compatibility: existing `v0` artifacts remain readable, and accepted Experiment 01/02 mismatch thresholds are not recalibrated by this change.
- No business page code, Experiment 03 implementation, production deployment, hosted dashboard, database, or automatic repair behavior is included.
