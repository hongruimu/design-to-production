# Tasks: recover-exp03-provider-component-definition-depth-evidence

## Change Guardrails

- [x] Source-of-truth ownership remains: OpenSpec owns requirements, GSD owns execution evidence, architecture docs own durable direction, and Agent Fabric owns bridge/drift validation.
- [x] Verify this change does not create a second interpretation of source evidence; component-definition/direct-node facts must cite provider/source provenance or blocker reasons.
- [x] Record forbidden behavior checks or explicit N/A reasons for no `packages/project-generator/**`, generated output, accepted baselines, screenshots/source baselines, threshold changes, or provider-secret persistence.
- [x] Check affected docs/specs/templates/policies and record whether runtime instructions need regeneration.
- [x] Back completion claims with provider/source evidence, source-consumption evidence, package tests, and protected-scope checks.
- [x] Classify Visual Diff Hard Gate as not-applicable for this non-output change and record that any later output-affecting generator work must pass it.
- [x] Apply issue-analysis governance for provider/API blockers, token requirements, semantic coverage interpretation, or next-slice routing changes.

## Generator Capability Work Mode

- [x] Declare exactly one mode: `implementation-iteration`.
- [x] Record why `implementation-iteration` applies and why `promotion-readiness`, `baseline-sync`, and `discovery-probe` are excluded.
- [x] Record allowed actions, forbidden actions, required evidence gates, allowed claims, forbidden claims, output-affecting status, Visual Diff Hard Gate status, and stop/split conditions.
- [x] Keep source evidence recovery, downstream generator implementation, promotion, accepted baseline replacement, stable mismatch reduction, visual improvement, and fallback reduction as separate claims.
- [x] Stop and split if work requires `packages/project-generator/**`, generated output, page generation, visual evidence, accepted baselines, threshold changes, or broad generator compile decisions.

## Issue Analysis Governance

- [x] Classify provider depth problems as existing-node-tree gap, component-definition access gap, direct-node-refresh gap, provider access blocker, provider response blocker, unrecoverable source gap, unsupported provider evidence, or `unclassified`.
- [x] Map each non-trivial issue to affected gates: Source Evidence Gate, Semantic Coverage Gate, Raster Fallback Budget interpretation, Visual Diff Hard Gate boundary, and next-slice selection gate.
- [x] Record observed evidence, root cause or `Unclassified`, adversarial objections, decision, minimal fix, durable fix, and verification evidence.
- [x] Record allowed claims and forbidden claims before marking issues resolved.
- [x] Route durable updates to OpenSpec, GSD evidence, architecture docs, or package implementation within allowed scopes only.

## Decision Governance

- [x] Confirm this change consumes `archive/2026-09-22-recover-exp03-figma-instance-component-source-evidence` as the source decision.
- [x] Use the prior recovery status as input: 21 provider-blocked shallow instances, 54 still-unavailable empty containers, 35 recovered sections, and 0 unclassified findings.
- [x] Map new evidence to source evidence / component recognition / asset classification / layout intent categories, or leave as blocking `unclassified` with rationale.
- [x] Treat high-impact `unclassified`, provider-blocked, and still-unavailable findings as blockers for downstream generator implementation until classified or scoped.
- [x] Verify implementation completion does not imply promotion, stable mismatch reduction, accepted baseline replacement, visual improvement, fallback reduction, final broad Experiment 03 acceptance, or global generator improvement.
- [x] Record whether the result enables a future downstream generator slice or remains evidence-blocked.

## Characterize

- [x] Read the archived recovery evidence and current Experiment 03 source-preparation/source-consumption artifacts.
- [x] Inventory provider-blocked shallow instances and still-unavailable empty containers by family: Header, Footer, Hero, Feature, CTA, FAQ, repeated-content, and other.
- [x] Identify available Figma fields for component references, component properties, component definitions, instance descendants, related node ids, and provider metadata.
- [x] Record which evidence requires token-backed provider refresh, component definition API calls, or direct node refresh.
- [x] Confirm project boundary: `packages/source-adapters/**` and `packages/design-understanding/**` only.

## Select

- [x] Select the smallest recovery seam: reuse existing node-tree evidence, fetch component definitions, refresh direct nodes, or classify a provider/source blocker.
- [x] Define rejected alternatives: downstream generator compile, visual-only inference, broad layout compiler rewrite, baseline sync, promotion, and discovery probe.
- [x] Define stop/split conditions for provider token requirement, unavailable component definitions, unrecoverable Figma data, or scope pressure into `project-generator`.

## Contract

- [x] Define provider depth evidence fields for recovered children, component references, component definitions, direct-node refresh status, provider blockers, provenance, confidence, unsupported evidence, and unrecoverable gaps.
- [x] Define Design IR/source-consumption evidence fields for family-level depth recovery status and counts.
- [x] Preserve backward compatibility for existing source artifacts, Design IR consumers, and existing `sourceEvidenceRecovery` fields.
- [x] Run `openspec validate recover-exp03-provider-component-definition-depth-evidence --strict`.

## Implementation

- [x] Implement focused modules under `packages/source-adapters/**` and/or `packages/design-understanding/**`; do not grow broad logic in package `index.ts` files.
- [x] Add targeted tests for component-definition-backed evidence, direct-node refresh evidence, provider-access-required blockers, provider-response blockers, secret-safe metadata, and Design IR consumption.
- [x] If token-backed provider access is required, stop and provide the exact user command instead of attempting to access secrets.
- [x] Refresh Experiment 03 source-preparation/source-consumption evidence only when source artifacts are available or after user-run provider output is supplied.
- [x] Keep `packages/project-generator/**`, generated app output, accepted baselines, screenshots/source baselines, provider secrets, and visual thresholds unchanged.

## Verification

- [x] Run targeted package tests for changed source-adapters/design-understanding modules.
- [x] Run Experiment 03 provider refresh or source-consumption evidence workflow as permitted; if token is required, record user command and wait for user output.
- [x] Record before/after counts for recovered, partially recovered, provider-blocked, unsupported, unrecoverable, still-unavailable, and `unclassified` sections.
- [x] Record protected-scope evidence proving no `packages/project-generator/**`, generated output, accepted baselines, screenshots/source baselines, provider secrets, or thresholds changed.
- [x] Run OpenSpec status/validation, Agent Fabric doctor/generate checks, handoff checks, and `git diff --check`.
- [x] Record allowed and forbidden claims in `VERIFICATION.md` and `SUMMARY.md`.

## Architecture Drift Check

- [x] Confirm OpenSpec spec, source evidence implementation, Design IR evidence, roadmap, and architecture docs agree.
- [x] Confirm `docs/architecture/project-generator-system-roadmap.md` names the next real candidate after provider-depth recovery or records why no selection is safe.
- [x] Confirm Visual Diff Hard Gate is not bypassed or misused for this non-output change.
- [x] Confirm no runtime instruction regeneration is required, or run Agent Fabric generate/check if required.
- [x] Confirm skipped checks include reasons and do not hide missing provider/source evidence.
