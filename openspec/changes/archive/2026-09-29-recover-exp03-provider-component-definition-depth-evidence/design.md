# Design: recover-exp03-provider-component-definition-depth-evidence

## Overview

This change follows the archived source recovery result and focuses on the remaining upstream evidence gap: provider-blocked shallow instances and still-unavailable empty containers. It must decide whether Figma provider component definitions or direct section node refresh can recover deeper source structure without relying on screenshots as semantic evidence.

## Inputs

- Prior recovery evidence: `.planning/phases/recover-exp03-figma-instance-component-source-evidence/SOURCE_EVIDENCE_RECOVERY.md`.
- Experiment 03 node tree: `examples/experiment-03-synkra/artifacts/experiment-03-provider-source-preparation/source/figma-selected-nodes.json`.
- Experiment 03 source-consumption report: `examples/experiment-03-synkra/artifacts/design-ir/source-consumption-report.json`.
- Roadmap: `docs/architecture/project-generator-system-roadmap.md`.
- Allowed package scopes: `packages/source-adapters/**`, `packages/design-understanding/**`.

## Approach

1. Characterize blocked node classes from prior evidence.
   - Provider-blocked shallow instances: component references exist but descendants or text component properties are insufficient.
   - Still-unavailable empty containers: section frames have no provider-returned children or component evidence.
   - Unclassified: should remain `0` unless new evidence introduces unknown states.

2. Select the smallest provider-backed recovery seam.
   - Prefer direct use of existing node-tree evidence if component definitions are already present.
   - If missing, attempt or specify provider-backed component-definition/direct-node-depth retrieval.
   - If provider access is required, stop and emit the exact user command instead of attempting to access secrets.

3. Preserve recovered source facts without overclaiming.
   - Facts must carry provenance: file key, requested node id, source node id, source URL when available, capture timestamp/source mode, and recovery method.
   - Recovered fields may include component definition children, instance component properties, text/action labels, asset hints, layout/container hints, or explicit provider blocker states.
   - Visual-region fallback screenshots remain visual evidence only and cannot satisfy source evidence depth.

4. Surface family-level status in Design IR/source-consumption evidence.
   - Header, Footer, Hero, Feature, CTA, FAQ, and repeated-content families must report recovered, partially recovered, provider-blocked, unsupported, unrecoverable, still-unavailable, or unclassified states.
   - Counts must distinguish source-backed descendants, component-property-backed facts, direct-node refreshed facts, component-definition-backed facts, and remaining blockers.

## Data Contracts

### Provider Depth Evidence

A provider depth evidence record should include:

- `schemaVersion`
- `generatedAt` / `runId`
- `fileKey`
- `rootNodeId`
- `requestedNodeIds`
- `recoveryMethod`: `existing-node-tree`, `component-definition`, `direct-node-refresh`, `provider-blocker`
- `status`: `recovered`, `partially-recovered`, `provider-access-required`, `provider-response-omitted-children`, `component-definition-unavailable`, `unsupported-component-evidence`, `unrecoverable-source-gap`, `unclassified`
- `sourceNodeId`
- `componentId` when available
- `counts`: child, descendant, text, component, instance, asset, component-property counts
- `provenance`: source mode, source URL when available, capture timestamp, artifact paths, hashes where available
- `blockerReason` when unavailable

### Design IR Depth Evidence

Design IR/source-consumption evidence should include family-level aggregates:

- `family`
- `total`
- `recovered`
- `partiallyRecovered`
- `providerBlocked`
- `unsupported`
- `unrecoverable`
- `stillUnavailable`
- `unclassified`
- `nodeIds`
- `blockerReasons`

## Compatibility

- Existing source artifacts and Design IR consumers must continue to work when depth evidence is absent.
- New fields must be additive and optional.
- Existing `sourceEvidenceRecovery` output may be extended but not redefined incompatibly.

## Token Handling

If provider access is required, execution must stop and ask the user to run a command like:

```bash
read -s FIGMA_ACCESS_TOKEN
export FIGMA_ACCESS_TOKEN
EXPERIMENT_03_RUN_ID=recover-depth-user npm run workflow:experiment-03:provider-refresh > /tmp/exp03-provider-depth.log 2>&1
echo $? > /tmp/exp03-provider-depth.exit
unset FIGMA_ACCESS_TOKEN
```

The workflow must then ask the user to provide:

```bash
cat /tmp/exp03-provider-depth.exit
tail -120 /tmp/exp03-provider-depth.log
```

No token value may be logged, stored, or inferred.

## Verification Strategy

- Unit tests for provider depth evidence classification and secret-safe blocker behavior.
- Unit tests for Design IR consumption/reporting of recovered and blocked depth evidence.
- Experiment 03 source-consumption workflow when source artifacts are available.
- Provider refresh only through a user-run token command when required.
- Protected-scope checks proving no `packages/project-generator/**`, generated output, accepted baselines, screenshots/source baselines, provider secrets, or thresholds changed.
- OpenSpec validation/status, Agent Fabric doctor/generate, handoff checks, and `git diff --check`.

## Risks

- Figma provider APIs may not return component definitions for the Community file or selected nodes.
  - Mitigation: classify as provider-access-required, component-definition-unavailable, provider-response-omitted-children, unsupported-component-evidence, or unrecoverable-source-gap.
- Direct node refresh may still return empty containers.
  - Mitigation: preserve blocker provenance and prevent downstream generator work from treating visual fallback as semantic evidence.
- The work may pressure a downstream generator change.
  - Mitigation: stop and split; no `packages/project-generator/**` changes in this change.
