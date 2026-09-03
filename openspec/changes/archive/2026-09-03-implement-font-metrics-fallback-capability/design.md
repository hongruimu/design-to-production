# Design: implement-font-metrics-fallback-capability

## Overview

This change implements the first selected `project-generator` capability slice: `Font Metrics and Fallback`. The approach is to make typography compilation explicit and deterministic rather than scattering font handling across generated page and CSS helpers.

The implementation should introduce focused module boundaries under `packages/project-generator/src/` for typography capability behavior, then route existing Next.js generation through that seam. Existing behavior already includes typography tokens, font assets, `@font-face` emission, font stacks, and a centered-text fallback offset. This change should preserve those behaviors while making the contract inspectable, reportable, and evidence-gated.

## Five-Step Loop

### 1. Characterize

- Current behavior, evidence, or baseline: `packages/project-generator/src/index.ts` currently contains Design IR type declarations, Next.js generation, font asset copy, `@font-face` rendering, CSS font stack construction, and centered-text fallback offset logic in one file. Tests in `packages/project-generator/test/nextjs-generator.test.ts` already cover some font import, source font asset, and fallback-offset behavior.
- Problem boundary: category 7, Typography and text layout, owned by `project-generator` only when explicit Design IR typography facts exist and need deterministic compilation.
- Known unknowns or `unclassified` items: exact first regression/holdout fixture must be selected during implementation; any mismatch not attributable to typography facts, generator compilation, font availability, browser rendering, or verification setup remains `unclassified`.

### 2. Select

- Selected smallest safe slice: compile explicit Design IR font metrics and fallback data through a focused typography capability seam.
- Alternatives rejected: Layout Stack is deferred because text metrics should be stabilized before layout mismatch attribution; Responsive Constraints are deferred because responsive mismatch may depend on typography and layout evidence; Token/Theme Emission is deferred because token promotion needs repeated cross-page evidence.
- Selection evidence: `docs/architecture/project-generator-system-roadmap.md` names `Font Metrics and Fallback` as the first capability, based on the archived `select-first-generator-capability-slice` decision and capability governance spec.

### 3. Contract

- API, CLI, schema, artifact, or documentation contract changes: add an OpenSpec capability contract for `project-generator-font-metrics-fallback`; implementation may add internal TypeScript interfaces for typography facts, compilation result, degraded reasons, and evidence annotations.
- Compatibility and migration expectations: existing `generateNextJsProject` and `runProjectGenerationStage` entrypoints remain stable. Generated output should remain compatible with current tests unless the new capability produces intentional, spec-backed changes.
- Unsupported, degraded, or legacy behavior: missing or ambiguous Design IR typography facts must produce deterministic fallback and reportable degraded reasons. Legacy behavior must remain available until evidence supports promotion.

### 4. Compile

- Implementation seam or documentation landing point: create focused `packages/project-generator/src/typography-*` modules or an equivalent module boundary for font metric normalization, fallback stack construction, stable CSS emission, and degraded reporting. Do not add all new TypeScript behavior directly into `packages/project-generator/src/index.ts`.
- Fallback or rollback path: preserve current font stack, `@font-face`, and centered-text fallback behavior until new evidence proves replacement behavior. If the seam cannot classify an input, fall back deterministically and report the reason.
- Module boundaries and ownership: `project-generator` owns compilation from Design IR typography facts to generated project output. Upstream Design IR inference belongs to `design-understanding`; browser screenshot and diff measurement belongs to `verification-loop`.

### 5. Prove

- Verification commands or skipped-check rationale: implementation should run the focused `project-generator` tests, relevant delivery-runner regeneration path when needed, `openspec validate implement-font-metrics-fallback-capability --strict`, `agent-fabric generate --target . --runtime all --check`, `agent-fabric doctor --target .`, and whitespace checks.
- Evidence to capture: generated source diff, generated project artifacts, browser render evidence, target and generated screenshots, visual diff or mismatch report for a typography-sensitive case, threshold, viewport, command, timestamp, generated report/degraded reason when typography facts are missing or ambiguous, and OpenSpec/GSD verification notes.
- Visual diff hard gate: required. This change affects generated typography output, so skipped, pending, blocked, follow-up, or unavailable visual diff evidence blocks handoff completion, ready-to-archive, capability completion, promotion, and mismatch-improvement claims.
- Visual delta and effect gate: required. Passing the configured mismatch threshold only proves visual safety; verification must also compare candidate mismatch against the accepted baseline, classify the result as `improved`, `neutral`, or `regressed`, and record whether typography-specific effect evidence supports capability promotion or only bounded seam completion.
- Regression, holdout, or hard-guard expectations: at least one regression case must cover existing font behavior, and holdout or cross-experiment rationale must show why the capability is not fixture-specific. Hard guards must prevent experiment-id, file-key, node-id, page-name, or benchmark-identity branching.

## Contracts

- API or CLI contract: public `generateNextJsProject` and `runProjectGenerationStage` signatures should remain stable unless a later implementation explicitly justifies a compatible extension.
- Data contract: Design IR typography facts consumed by this capability include font family, fallback stack when available, font size, line height, font weight, font style when available, letter spacing, text alignment, provenance, confidence, and ambiguity. If current Design IR lacks some fields, implementation must either add explicit internal compatibility handling or split upstream contract work into a separate change.
- Runtime instruction contract: generated agent instructions must continue to route `project-generator` work through `docs/architecture/project-generator.md`, `docs/architecture/project-generator-system-roadmap.md`, `docs/architecture/project-generator-capability-system-adversarial-review.md`, `docs/architecture/design-ir.md`, and verification-loop architecture docs.

## Architecture Drift Control

- Relevant architecture docs reviewed: `docs/architecture/project-generator-system-roadmap.md`, `docs/architecture/project-generator-capability-system-adversarial-review.md`, `docs/architecture/project-generator.md`, `docs/architecture/design-ir.md`, `docs/architecture/design-understanding.md`, and `docs/architecture/verification-loop.md`.
- Architecture docs requiring updates: likely `docs/architecture/project-generator.md` if implementation introduces new module seams or capability lifecycle details not already described.
- OpenSpec specs requiring updates: new `project-generator-font-metrics-fallback` spec on this change; main spec after archive.
- Agent registry or required reads requiring updates: none expected during initialization; update only if implementation adds new durable docs required before `project-generator` edits.
- Evidence, baseline, or artifact policy requiring updates: implementation must record typography visual diff evidence and visual delta/effect assessment before handoff completion. Accepted baseline updates are allowed only after the assessment shows the candidate is visually safe and the generated-source drift is intentionally accepted rather than accidental.
- Effect drift status: resolved for bounded implementation completion after visual safety, visual delta, and capability effect were recorded. Stable promotion remains deferred because typography-specific region attribution and accepted baseline replacement are not included in this change.
- Accepted drift, if any, with reason and follow-up: generated-source baseline drift may be explicitly deferred when visual safety passes but capability promotion does not require accepted baseline replacement; the deferral must preserve allowed/forbidden claims and cannot be used as mismatch-improvement evidence.

## Alternatives Considered

- Option: implement Layout Stack first.
- Trade-off: rejected because layout attribution may be distorted by unresolved text metrics and fallback differences.

- Option: patch current font helpers in `index.ts` only.
- Trade-off: rejected because it would make behavior harder to evolve and violates the project direction to split focused TypeScript modules instead of growing `index.ts`.

- Option: require upstream `design-understanding` typography contract changes before any generator work.
- Trade-off: deferred until implementation confirms which required facts are actually missing from current Design IR.

## Risks

- Risk: capability becomes a page-specific font tweak.
- Mitigation: forbid experiment identity branching and require regression plus holdout or cross-experiment rationale.

- Risk: missing Design IR fields force hidden inference in the generator.
- Mitigation: record degraded behavior or split upstream Design IR work instead of silently inventing intent.

- Risk: visual mismatch improves in one fixture but regresses elsewhere.
- Mitigation: preserve legacy fallback and require focused regression evidence before promotion.

- Risk: `index.ts` continues to grow.
- Mitigation: tasks require focused module boundaries before behavior expansion.

## Rollout

- Migration: add typography capability modules and route existing generation through them behind compatible public entrypoints.
- Compatibility: preserve current generated project contract and existing tests unless spec-backed output changes are intentionally introduced.
- Fallback: unsupported or ambiguous typography inputs use deterministic legacy fallback and report degraded reasons; rollback can return generation to the legacy path if evidence fails.
