# Tasks: recover-exp03-figma-instance-component-source-evidence

## Change Guardrails

- [x] Source-of-truth ownership remains: OpenSpec owns requirements, GSD owns execution evidence, architecture docs own durable direction, and Agent Fabric owns bridge/drift validation.
- [x] Verify this change does not create a second interpretation of source evidence; recovered facts must cite provider/source provenance or blocker reasons.
- [x] Record forbidden behavior checks or explicit N/A reasons for no `packages/project-generator/**`, generated output, accepted baselines, screenshots/source baselines, or threshold changes.
- [x] Check affected docs/specs/templates/policies and record whether runtime instructions need regeneration.
- [x] Back completion claims with source-preparation/source-consumption evidence, package tests, and protected-scope checks.
- [x] Classify Visual Diff Hard Gate as not-applicable for this non-output change and record that any later output-affecting generator work must pass it.
- [x] Apply issue-analysis governance for provider/source evidence blockers, token requirements, semantic coverage interpretation, or next-slice routing changes.

## Generator Capability Work Mode

- [x] Declare exactly one mode: `implementation-iteration`.
- [x] Record why `implementation-iteration` applies and why `promotion-readiness`, `baseline-sync`, and `discovery-probe` are excluded.
- [x] Record allowed actions, forbidden actions, required evidence gates, allowed claims, forbidden claims, output-affecting status, Visual Diff Hard Gate status, and stop/split conditions.
- [x] Keep source evidence recovery, downstream generator implementation, promotion, accepted baseline replacement, stable mismatch reduction, visual improvement, and fallback reduction as separate claims.
- [x] Stop and split if work requires `packages/project-generator/**`, generated output, page generation, visual evidence, accepted baselines, threshold changes, or broad generator compile decisions.

## Issue Analysis Governance

- [x] Classify source evidence problems as source-adapter gap, design-understanding consumption gap, provider access blocker, unrecoverable source gap, or `unclassified`.
- [x] Map each non-trivial issue to affected gates: Source Evidence Gate, Semantic Coverage Gate, Visual Diff Hard Gate boundary, Raster Fallback Budget interpretation, and next-slice selection gate.
- [x] Record observed evidence, root cause or `Unclassified`, adversarial objections, decision, minimal fix, durable fix, and verification evidence.
- [x] Record allowed claims and forbidden claims before marking issues resolved.
- [x] Route durable updates to OpenSpec, GSD evidence, architecture docs, or package implementation within allowed scopes only.

## Decision Governance

- [x] Confirm this change consumes `archive/2026-09-21-assess-exp03-internal-component-semantics-impact-and-next-slice` as the source decision.
- [x] Map recovered evidence gaps to source evidence / component recognition / asset classification / layout intent categories, or leave as blocking `unclassified` with rationale.
- [x] Treat high-impact `unclassified` findings as blockers for downstream generator implementation until classified or scoped.
- [x] Verify implementation completion does not imply promotion, stable mismatch reduction, accepted baseline replacement, visual improvement, fallback reduction, final broad Experiment 03 acceptance, or global generator improvement.
- [x] Record whether the result enables a future downstream generator slice or remains evidence-blocked.

## Characterize

- [x] Read archived assessment and current Experiment 03 source-preparation/source-consumption artifacts.
- [x] Inspect current Figma node artifact for Header, Footer, Hero, Feature, CTA, FAQ, and repeated content blocks to establish shallow/empty baseline counts.
- [x] Identify whether component references, component properties, component definitions, instance descendants, or related provider fields exist in current artifacts.
- [x] Record which evidence requires token-backed provider refresh or additional provider API calls.
- [x] Confirm project boundary: `packages/source-adapters/**` and `packages/design-understanding/**` only.

## Select

- [x] Select the smallest recovery seam: preserve existing provider-returned evidence, fetch additional component/instance evidence, or classify provider blocker.
- [x] Define rejected alternatives: downstream generator compile, visual-only inference, broad layout compiler rewrite, baseline sync, promotion, and discovery probe.
- [x] Define stop/split conditions for provider token requirement, unrecoverable Figma data, or scope pressure into `project-generator`.

## Contract

- [x] Define source artifact/recovery report fields for recovered children, component references, component definitions, provider blockers, provenance, confidence, and unsupported evidence.
- [x] Define Design IR/source-consumption evidence fields for family-level recovery status and counts.
- [x] Preserve backward compatibility for existing source artifacts and Design IR consumers.
- [x] Run `openspec validate recover-exp03-figma-instance-component-source-evidence --strict`.

## Implementation

- [x] Implement focused modules under `packages/source-adapters/**` and/or `packages/design-understanding/**`; do not grow broad logic in package `index.ts` files.
- [x] Add targeted tests for recovered component evidence, blocked provider evidence, secret-safe metadata, and Design IR consumption of recovered evidence.
- [x] If token-backed provider refresh is required, stop and provide the exact user command instead of attempting to access secrets.
- [x] Refresh Experiment 03 source-preparation/source-consumption evidence only when source artifacts are available.
- [x] Keep `packages/project-generator/**`, generated app output, accepted baselines, screenshots/source baselines, provider secrets, and visual thresholds unchanged.

## Verification

- [x] Run targeted package tests for changed source-adapters/design-understanding modules.
- [x] Run Experiment 03 provider refresh or reuse-source/consume-source evidence workflow as permitted; if token is required, record user command and wait for user output.
- [x] Record before/after counts for child-bearing sections, shallow instances, empty source nodes, recovered text/action facts, recovered asset/component facts, provider-blocked sections, and remaining `unclassified` findings.
- [x] Record protected-scope evidence proving no `packages/project-generator/**`, generated output, accepted baselines, screenshots/source baselines, provider secrets, or thresholds changed.
- [x] Run OpenSpec status/validation, Agent Fabric doctor/generate checks, handoff checks, and `git diff --check`.
- [x] Record allowed and forbidden claims in `VERIFICATION.md` and `SUMMARY.md`.

## Architecture Drift Check

- [x] Confirm OpenSpec spec, source evidence implementation, Design IR evidence, roadmap, and architecture docs agree.
- [x] Confirm `docs/architecture/project-generator-system-roadmap.md` names the next real candidate after recovery or records why no selection is safe.
- [x] Confirm Visual Diff Hard Gate is not bypassed or misused for this non-output change.
- [x] Confirm no runtime instruction regeneration is required, or run Agent Fabric generate/check if required.
- [x] Confirm skipped checks include reasons and do not hide missing provider/source evidence.
