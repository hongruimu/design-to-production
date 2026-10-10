# Proposal: integrate-exp03-provider-depth-into-source-consumption

## Problem

Experiment 03 has reached a decision point. The current generated output can pass visual evidence only with heavy visual-region fallback, and the semantic evidence shows the system is not yet producing broad real DOM/CSS/component coverage from source-backed design structure.

The latest archived provider-depth recovery change proved that the Figma provider can return deeper source structure for the probed Synkra nodes: 10/10 component definitions and 10/10 direct section nodes were recovered, with 854 descendants and 180 text descendants. This means the previous shallow/empty evidence was at least partly caused by source artifact selection/depth, not necessarily by unrecoverable design input.

The project now needs a small Experiment 03 decision milestone: wire provider-depth evidence into the source-preparation/source-consumption path and decide whether deeper provider source materially improves Design IR semantic evidence enough to justify another downstream generator slice.

## Change Classification

- Risk level: medium
- Change type: contract | implementation | verification
- Minimum loop applicability: Characterize current fallback/source-depth evidence, Select the narrow provider-depth consumption seam, Contract deterministic artifact and decision outputs, Compile only source-adapter/design-understanding integration, and Prove with refreshed Experiment 03 source-consumption evidence plus explicit Go/No-Go decision.

## Affected Foundations

- Layered problem space plus `unclassified`: distinguishes source-depth gaps, provider-depth availability, Design IR consumption gaps, generator gaps, and remaining unclassified semantic blockers.
- Authoritative Design IR contract: only source-backed provider-depth facts may enrich Design IR; visual-region fallback screenshots remain degraded visual evidence.
- Deterministic generator compile seam: protected; this change must not edit `packages/project-generator/**` or generated output.
- Visual evidence and regression acceptance: not directly output-affecting; Visual Diff Hard Gate is not required for completion, but any later generator claim must pass it.

## Decision Context

- Applies to generator capability governance: yes
- Work mode: `implementation-iteration`
- Source decision changes: `archive/2026-09-22-recover-exp03-figma-instance-component-source-evidence` and `archive/2026-09-29-recover-exp03-provider-component-definition-depth-evidence`
- Decision status: selected as next safe candidate
- Candidate capability: `integrate-exp03-provider-depth-into-source-consumption`
- Problem-space category: source evidence recovery / Design IR source traceability / semantic generation prerequisite
- Evidence consumed: `.planning/phases/recover-exp03-provider-component-definition-depth-evidence/PROVIDER_DEPTH_EVIDENCE.md`, `.planning/phases/recover-exp03-provider-component-definition-depth-evidence/provider-depth-summary.json`, Experiment 03 source-preparation/source-consumption artifacts, and `docs/architecture/project-generator-system-roadmap.md`.
- Allowed implementation claim: provider-depth artifacts are consumed by source-preparation/source-consumption and a decision report states whether Experiment 03 semantic source evidence materially improved, stayed blocked, or requires more provider data.
- Forbidden implementation claim: generated output changed, raster fallback reduced, visual mismatch improved, stable mismatch reduction, generator promotion, accepted baseline replacement, final broad Experiment 03 acceptance, or global generator improvement.

## Generator Capability Work Mode

- Mode: `implementation-iteration`
- Why this mode: the change implements a bounded upstream source-adapter/design-understanding seam needed before downstream generator work can be selected safely.
- Why other modes are excluded: it does not evaluate promotion readiness, does not update accepted baselines, and does not run isolated discovery probes for ranking default generator behavior.
- Allowed actions: read archived provider-depth evidence, define deterministic local provider-depth artifact inputs, integrate provider-depth summaries into source-preparation/source-consumption evidence, add targeted tests, refresh Experiment 03 Design IR/source-consumption reports when provider artifacts are available, and record a Go/No-Go decision.
- Forbidden actions: edit `packages/project-generator/**`, generate pages, mutate generated app output, update accepted baselines, mutate screenshots, relax thresholds, store provider secrets, commit large raw provider JSON without explicit approval, or treat fallback screenshots as semantic source facts.
- Required evidence gates: package tests for touched source-adapter/design-understanding modules, refreshed source-consumption evidence or explicit provider-data-required blocker, before/after semantic/source-depth metrics, source-drift classification, OpenSpec validation, Agent Fabric doctor/generate check, and decision report.

## Milestone Decision Output

This change must end with exactly one of these outcomes:

- `go-generator-slice`: provider-depth consumption materially improves source-backed semantic evidence for one or more target families enough to select a downstream generator slice.
- `no-go-current-route`: provider-depth consumption does not materially improve source-backed semantic evidence; pause this route and reconsider visual/multimodal/source strategy.
- `provider-data-required`: the implementation seam is ready, but token-backed provider-depth artifacts are missing or insufficient; provide exact user-run commands and do not proceed to generator work.

## Non-Goals

- Do not implement Layout, Hero, Header, Footer, FAQ, CTA, or Feature generation.
- Do not retire visual-region fallback.
- Do not replace baselines or update accepted screenshots.
- Do not claim Experiment 03 is broadly accepted.
- Do not add new generic workflow governance unless it is required to complete this specific milestone.
