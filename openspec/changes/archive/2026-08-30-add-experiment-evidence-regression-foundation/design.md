## Context

See `proposal.md` for motivation. Experiment 01 and Experiment 02 have accepted local metrics, but their `artifacts` and `generated` directories are excluded globally, the reports contain host-specific paths, and the current baseline reader can skip missing evidence. The core delivery workflow already supports `source.mode = 'reuse'`, while experiment wrappers and baseline behavior remain experiment-specific.

The design must preserve the accepted visual measurements, avoid committing dependency or framework caches, support fresh-clone verification without Figma credentials, and respect package write boundaries during implementation.

## Goals / Non-Goals

**Goals:**

- Establish durable accepted evidence for Experiment 01 and Experiment 02.
- Make required-file existence, size, hash, source identity, and run identity enforceable.
- Provide explicit archive-check, cached-source regeneration, provider-refresh, and baseline-update operations.
- Add Experiment 02 and aggregate regression baselines without prematurely designing the Experiment 03 runner.
- Preserve read compatibility with current `v0` evidence and accepted metrics.

**Non-Goals:**

- Do not implement Experiment 03, component extraction, design tokens, routes, or cross-page reuse.
- Do not unify all experiment wrappers into a universal runner in this change.
- Do not add a database, hosted artifact service, dashboard, automatic repair, or production deployment.
- Do not version dependency directories, framework caches, browser downloads, or temporary runtime state.
- Do not change accepted mismatch thresholds or reclassify mobile behavior evidence as a visual baseline.

## Decisions

### Decision 1: Store accepted evidence outside globally ignored roots

Each experiment will gain a curated accepted evidence root:

```text
examples/<experiment>/evidence/accepted/
  baseline-manifest.json
  source/
  reports/
  visual/
```

Candidate and exploratory runs remain under ignored `artifacts/runs/<run-id>/` paths. Acceptance copies or materializes only manifest-declared evidence into the accepted root.

Rationale: changing the global meaning of `artifacts` and `generated` risks committing caches throughout the repository. A dedicated accepted root makes version policy explicit and reviewable.

Alternative considered: force-add the existing artifact and generated directories. Rejected because local generated projects include dependency and framework caches, and the ignored roots do not distinguish accepted evidence from temporary runs.

### Decision 2: Use regular Git for the first curated accepted evidence set

Regular Git stores manifests, metadata, node trees, Design IR, reports, generated tree-hash records, and the first curated set of accepted PNG, SVG, font, and other provider or visual evidence. The implementation adds narrowly scoped `.gitattributes` rules for the accepted evidence roots so binary files avoid text conversion while unrelated repository files remain unchanged.

Generated project source is not required to be committed. Cached-source regeneration produces it and compares a deterministic source-tree hash recorded in the accepted manifest. `node_modules`, `.next`, build output, browser downloads, and temporary logs remain local-only.

Rationale: the first accepted set is intentionally limited to manifest-required evidence, so regular Git provides the simplest fresh-clone materialization path without adding contributor tooling. Artifact inventories record file counts and byte sizes so repository growth remains visible before additional experiments are accepted.

Alternatives considered: Git LFS and external object storage. Both remain supported by the manifest storage contract but are deferred until accepted binary volume or update frequency justifies additional tooling, availability, authentication, retention, or provisioning requirements.

### Decision 3: Separate accepted baseline manifest from execution run manifest

Introduce two related records:

- `experiment-run.v1`: immutable identity and evidence index for one workflow execution or regeneration candidate.
- `experiment-baseline.v1`: the currently accepted gates and required artifact inventory for one experiment.

The visual-refinement iteration ledger references `runId` and remains focused on hypotheses, phase ownership, and decisions. It is not expanded into the complete delivery artifact inventory.

Rationale: a run record describes what happened; a baseline manifest describes what is accepted. Combining them would make every run appear accepted or force baseline state into an append-only iteration document.

### Decision 4: Canonical artifact references are relative to the experiment root

New accepted manifests and run manifests store canonical workspace-relative paths or immutable locators. Existing absolute paths may be retained in migrated reports as diagnostic fields but are not used to materialize evidence or determine consistency.

Path comparison normalizes separators and resolves references from a declared experiment root. Reports that cannot be migrated without ambiguity remain candidate evidence until explicitly mapped.

### Decision 5: Baseline verification has three execution levels

```text
Archive check
  read-only, no generation, no network

Cached-source regeneration
  frozen source -> IR -> project -> build -> screenshots -> diff

Provider refresh
  Figma API -> candidate source and downstream evidence
```

Baseline update is an explicit transition applied only to an update-eligible candidate from cached-source regeneration or provider refresh. Update eligibility requires the coverage, runtime, responsive, maintainability, visual, and terminal-decision gates to pass or be not applicable. Normal checks never modify accepted files.

Rationale: the existing single baseline command conflates reported-state validation with evidence regeneration. Separate levels make cost, credentials, and guarantees clear.

### Decision 6: Missing required evidence is fatal

The accepted manifest defines each artifact as `required`, `optional`, or `regenerable`. The evaluator attempts to materialize and verify every required entry. A missing required artifact is a workflow-readiness failure; it is never skipped because of extension or readability.

Text secret scanning remains an additional check after existence and hash verification. Binary evidence receives size and hash verification but is not decoded for secret scanning.

Build and runtime logs are optional by default. A report may reference a local diagnostic log, but the accepted manifest must not require it unless the workflow actually persists and hashes it.

### Decision 7: Generalize the baseline evaluator, not the complete experiment runner

The implementation extracts manifest reading, artifact materialization, integrity checks, aggregate baseline evaluation, and reusable source orchestration. Experiment-specific manifests retain coverage gates, viewport roles, and accepted values. Existing Experiment 01 and Experiment 02 wrapper commands remain thin entrypoints.

Rationale: two single-page experiments justify shared regression infrastructure but not the final route, component, or design-system model. Experiment 03 will provide the evidence needed for those abstractions.

### Decision 8: Migrate existing evidence without changing accepted measurements

Migration reads current `v0` reports, computes missing artifact hashes from the local accepted workspace, and writes candidate `v1` run and baseline manifests. The operator reviews the artifact inventory before materialization into the accepted evidence root.

The migration preserves accepted source mode, coverage counts, viewport roles, mismatch values, and thresholds. If a referenced artifact is missing, such as the current Experiment 02 build log, migration marks it optional or removes the accepted reference based on the artifact policy; it does not fabricate the file.

### Decision 9: Fresh-clone verification is a local release gate first

The change adds a documented clean-checkout verification command or script that checks out regular-Git accepted evidence, runs both archive checks, and runs at least one cached-source regeneration. CI integration is deferred until the command is stable and its runtime cost is known.

### Decision 10: Baseline update is a staged acceptance transaction

Baseline update consumes an existing candidate run rather than invoking source ingest or regeneration. A candidate is eligible only when its run mode is `cached-source` or `provider-refresh`, its actual candidate gates are recorded, every non-identity quality gate passes or is not applicable, and every artifact needed for the proposed accepted snapshot can be resolved without leaving the candidate or current accepted roots. The ordinary comparison status may still be `failed` when the only differences are source or generated-source hashes, because those phases compare against the current accepted identity rather than determining whether a reviewed replacement is safe.

For `cached-source`, update eligibility requires the accepted source id, source mode, source artifact hash, and baseline hash to remain unchanged. For `provider-refresh`, source artifact and baseline hashes may change, but the candidate run, delivery source record, and all report evidence identities must agree on the new source identity. Generated-source hashes may change in either mode when the candidate declares the generated-source artifact and all downstream quality gates pass.

Provider-refresh candidate manifests include the fetched node tree, baseline render, optional SVG, and exported node assets in addition to downstream reports. Cached-source candidates may retain the currently accepted provider artifacts only when their source identity is unchanged. A provider-refresh candidate with changed source identity cannot borrow provider artifacts from the previous accepted run.

The updater requires a non-empty operator reason, computes the previous manifest hash, appends old and new run identities and gate values to update history, and preserves the prior accepted manifests under an immutable history path. It first assembles and verifies a complete staged accepted root, then swaps the staged root into place. Failures before the swap leave the accepted snapshot unchanged; failures during the swap restore the previous root.

Archive check, cached-source regeneration, and provider refresh remain non-accepting operations. Baseline update has a separate command surface and performs no provider network access.

Rationale: trusting a comparison status or overwriting accepted files one at a time would allow stale metrics, incomplete provider evidence, or partially updated snapshots to become authoritative. A staged transaction makes the mutation explicit, reviewable, and recoverable.

## Risks / Trade-offs

- [Accepted binary history increases clone cost] → Store only reviewed manifest-required binaries, report inventory byte totals, and move future evidence to Git LFS or external storage before repository growth becomes unacceptable.
- [Generated source-tree hashes vary because file ordering or transient files leak in] → Define a deterministic tree-hash algorithm with normalized relative paths and an explicit exclusion list.
- [Browser or font revisions change raster output] → Record runtime and visual fingerprints and report environmental drift separately from product mismatch.
- [Strict verification initially exposes more missing evidence] → Treat migration failures as expected foundation work; do not weaken required-file checks to preserve a green result.
- [Cross-package implementation violates project boundaries] → Execute source-adapters, agent-environment, verification-loop, and delivery-runner changes as separate package-scoped tasks with explicit handoff artifacts.
- [Regular Git becomes unsuitable later] → Keep manifest locators and storage types explicit so accepted artifacts can move to Git LFS or an external immutable store without changing acceptance semantics.

## Migration Plan

1. Add the `v1` run and baseline manifest schemas plus compatibility readers for current `v0` reports.
2. Define deterministic file hashing, tree hashing, canonical path resolution, and required/optional/regenerable artifact semantics.
3. Build candidate manifests for Experiment 01 and Experiment 02 from the current local evidence and report missing references without accepting them.
4. Configure accepted evidence roots and narrowly scoped regular-Git attributes for structured and binary evidence.
5. Review and materialize the curated Experiment 01 and Experiment 02 accepted artifact sets; exclude caches and dependencies.
6. Add strict archive checks, Experiment 02 baseline, and aggregate baseline commands.
7. Expose cached-source regeneration and candidate run directories.
8. Run clean-checkout materialization, archive checks, and cached-source regeneration.
9. Accept the `v1` manifests only after all gates pass and preserve the previous `v0` evidence interpretation for rollback.

Rollback removes the new command wiring and accepted `v1` manifests while leaving existing `v0` readers and local evidence untouched.

## Open Questions

- The initial accepted set uses regular Git. Artifact inventory size and update frequency will determine when a later change migrates binary evidence to Git LFS or an external immutable store.
- CI adoption may follow after local fresh-clone runtime and storage costs are measured; it is not required for the first accepted implementation.
