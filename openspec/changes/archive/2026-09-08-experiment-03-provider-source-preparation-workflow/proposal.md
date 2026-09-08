# Proposal: experiment-03-provider-source-preparation-workflow

## Problem

Experiment 03 now has a complete `experiment.json` source and validation contract, but `npm run workflow:experiment-03` still stops at `workflow-not-implemented`. The project cannot safely start Synkra Design System or multi-page generation work until there is a deterministic provider source preparation workflow that consumes the Experiment 03 contract, fetches or validates Figma source artifacts, and records evidence without leaking credentials or making generation-quality claims.

## Change Classification

- Risk level: medium
- Change type: workflow + verification
- Minimum loop applicability: Characterize existing Experiment 03 contract and source-adapter behavior; Select source-preparation-only as the safe slice; Contract source artifact and command behavior; Compile the Experiment 03 workflow seam; Prove with fail-closed no-token checks and token-backed user-run evidence when credentials are required.

## Affected Foundations

- Layered problem space plus `unclassified`: source preparation must preserve unresolved source or frame ambiguity instead of converting it into generator assumptions.
- Authoritative Design IR contract: this change prepares source artifacts for later Design IR generation but does not redefine Design IR.
- Deterministic generator compilation seam: unchanged; no `packages/project-generator/**` behavior is modified.
- Visual evidence and regression acceptance: source render artifacts may be produced, but generated browser visual diff remains a future hard gate.

## Decision Context

- Applies to generator capability governance: no
- Source decision change: Experiment 03 moves from source contract completeness to provider source preparation readiness.
- Decision status: selected
- Candidate capability: not-applicable
- Problem-space category: source-adapters / delivery workflow preparation
- Open `unclassified` findings: exact provider render reliability, source artifact sizes, and whether all selected Figma nodes export successfully remain unclassified until token-backed execution evidence exists.
- Evidence consumed: archived Experiment 03 prework, `examples/experiment-03-synkra/experiment.json`, existing Figma API source baseline contract, source-adapter behavior, delivery workflow conventions.
- Allowed implementation claim: Experiment 03 provider source artifacts can be prepared or validated from the configured Figma source.
- Forbidden implementation claim: no generated output quality, visual mismatch reduction, baseline replacement, generator capability improvement, or promotion claim.
- Promotion evidence required: not-applicable.

## Generator Capability Work Mode

- Mode: not-applicable
- Why this mode: the change prepares source artifacts and workflow routing for Experiment 03; it does not modify `packages/project-generator/**`, evaluate generator capability readiness, update accepted baselines, or run discovery probes.
- Why other modes are excluded: implementation-iteration would imply output-affecting generator work; promotion-readiness and baseline-sync require archived generator evidence; discovery-probe is for candidate ranking, not required source preparation.
- Allowed actions: update Experiment 03 workflow scripts, add source-preparation reports, reuse existing source-adapter APIs, validate configured Figma nodes, record provider/reuse evidence, and fail closed on missing credentials or source artifacts.
- Forbidden actions: generate or hand-edit business pages, update accepted baselines, claim visual pass, change default generator behavior, or use Synkra implementation source as generation input.
- Required evidence gates: OpenSpec validation, Agent Fabric checks, no-placeholder Experiment 03 config check, no-token fail-closed behavior, provider-refresh command contract, reuse-source validation behavior, and token-backed operator evidence when provider access is required.
- Allowed claims: Experiment 03 source preparation workflow exists and validates or materializes provider source artifacts.
- Forbidden claims: Experiment 03 generated output exists, visual diff passed, Design System extraction is complete, stable mismatch was reduced, or any generator capability is promoted.
- Output-affecting: no
- Visual Diff Hard Gate: not-applicable
- Stop/split conditions: if implementation must alter `packages/project-generator/**`, generate pages, update baselines, or decide visual acceptance, split into a later output-affecting change.

## Goals

- Implement a deterministic Experiment 03 provider source preparation workflow that consumes `examples/experiment-03-synkra/experiment.json`.
- Support credential-safe `provider-refresh` behavior using `FIGMA_ACCESS_TOKEN` without writing secrets to artifacts or logs.
- Support `reuse-source` behavior that validates previously prepared source artifacts without calling Figma.
- Produce machine-readable source preparation evidence for selected desktop/mobile page frames and design-system source frames.
- Preserve fail-closed behavior when provider credentials, configured nodes, rendered images, or required source artifacts are missing.

## Non-Goals

- Do not generate the Synkra web project.
- Do not implement Design IR extraction or project-generator changes.
- Do not run or claim browser visual diff for generated output.
- Do not create or replace accepted baselines.
- Do not use external Synkra implementation source as generation input.

## Proposed Change

Replace the current Experiment 03 placeholder-only workflow with a source-preparation workflow. The workflow should read `experiment.json`, validate the configured Figma source contract, fetch node metadata and rendered images for selected page/design-system frames when `--provider-refresh` is used with credentials, and write a source preparation report under the Experiment 03 artifact/source roots. When `--reuse-source` is used, it should verify the expected local artifacts against the configured source identity. If credentials or artifacts are unavailable, it must fail closed with actionable operator commands and no success claim.

## Capabilities

### New Capabilities

- None.

### Modified Capabilities

- `experiment-03-synkra-design-system-multipage`: add provider source preparation workflow requirements before generation or visual acceptance work.

## Minimum Slice Rationale

- Why this is the smallest safe change: Experiment 03 cannot proceed to Design IR or generation until source artifacts are reproducible and validated.
- Why broader work is deferred: generation, Design IR extraction, and Visual Diff Hard Gate execution require source artifacts first and should be separate output-affecting changes.
- What would make this change stop, split, or be re-scoped: provider API limitations for multi-node renders, required package API changes beyond source preparation, or discovery that selected Figma nodes do not match the intended pages.

## Affected Projects

- Project: source-adapters
- Reason: the workflow may reuse or lightly extend Figma artifact preparation behavior.
- Boundary impact: if package TypeScript changes are needed, add focused modules rather than putting more logic into `index.ts`.

- Project: delivery-runner
- Reason: the Experiment 03 script may need to call existing delivery/source preparation APIs or align artifact contracts.
- Boundary impact: no final delivery or generated page acceptance should be claimed.

- Project: root workflow/examples
- Reason: `run-experiment-03-workflow.mjs`, package scripts, and `examples/experiment-03-synkra/**` are the primary integration surface.
- Boundary impact: allowed for this change.

## Success Criteria

- `npm run workflow:experiment-03` no longer reports `workflow-not-implemented` when source artifacts are present and valid.
- `npm run workflow:experiment-03:provider-refresh` either prepares source artifacts from Figma with credential-safe logs or fails closed with the exact user command needed.
- `npm run workflow:experiment-03:reuse-source` validates existing source artifacts and reports missing/mismatched artifacts without calling Figma.
- Source preparation report records fileKey, selected node ids, node names, dimensions, artifact paths, hashes, command mode, timestamp, and blockers.
- No `packages/project-generator/**` behavior, generated output, accepted baseline, or visual-diff acceptance is changed.

## Issue Analysis Governance

- Required: yes
- Reason: this change affects workflow routing, evidence sufficiency, and claims for Experiment 03 source readiness.
- Problem Type: Workflow Gap + Evidence Gap
- Affected Gate: Source Completeness Gate, Workflow Routing Gate, Archive Gate
- Allowed Claims: source-preparation workflow exists; source artifacts are prepared or validated when evidence supports it.
- Forbidden Claims: generated output quality, visual mismatch pass, Design System extraction completion, baseline replacement, stable mismatch reduction, generator promotion.

## Visual Diff Hard Gate

- Required: no
- Reason: this change does not modify `packages/project-generator/**` and must not generate or accept browser output. Figma render artifacts are source evidence, not generated-output visual diff evidence.
- Required evidence when `yes`: not-applicable for this change; required in later Experiment 03 generation changes.
- Blocking rule: if this change starts generating pages or making visual-fidelity claims, Visual Diff Hard Gate becomes required and the work must split.

## Drift Expectations

- Architecture docs expected to change: no, unless implementation reveals a reusable source-preparation contract gap.
- OpenSpec specs expected to change: yes, update Experiment 03 spec with source-preparation workflow behavior.
- Agent required reads expected to change: no.
- Evidence or baseline expected to change: source-preparation artifacts may be written under Experiment 03 source/artifact roots; accepted baselines must not change.

## Open Questions

- Should provider-refresh fetch every desktop/mobile page frame image in one batch or chunk requests to avoid Figma render API limits?
- Should design-system source frames be rendered as images immediately, or is metadata-only sufficient for this source-preparation slice?
- What exact source artifact manifest shape should be reused by later Design IR generation work?
