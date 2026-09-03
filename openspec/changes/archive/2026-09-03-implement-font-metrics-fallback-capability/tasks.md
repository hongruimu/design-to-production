# Tasks: implement-font-metrics-fallback-capability

## Change Guardrails

- [x] 0.1 Confirm source-of-truth ownership remains: OpenSpec owns behavior contract, architecture docs own long-term strategy, GSD owns execution state, and Agent Fabric owns generated workflow routing; verify no duplicate source of truth is introduced.
- [x] 0.2 Confirm this change does not create a second interpretation of typography facts; verify `project-generator` consumes explicit Design IR facts and does not infer hidden intent.
- [x] 0.3 Add or update a hard guard for forbidden behavior, or record an explicit N/A reason; verify experiment id, file key, node id, page name, and benchmark identity are not used for font behavior.
- [x] 0.4 Check affected templates, policies, docs, and current project replay when relevant; verify `agent-fabric generate --target . --runtime all --check` passes after any registry or runtime changes.
- [x] 0.5 Back completion claims with fresh verification evidence; verify command output is recorded in the GSD phase `VERIFICATION.md`.
- [x] 0.6 Apply the Visual Diff Hard Gate for this output-affecting `project-generator` change; skipped, pending, blocked, follow-up, or unavailable visual diff evidence blocks handoff completion and ready-to-archive.

## Decision Governance

- [x] 1.1 Verify `proposal.md#decision-context` records the archived source decision, selected capability, problem-space category, allowed claims, forbidden claims, and promotion evidence.
- [x] 1.2 Verify the capability maps to problem-space category 7, Typography and text layout, or records unresolved findings as `unclassified` with a blocking or non-blocking rationale.
- [x] 1.3 Verify high-impact `unclassified` typography findings block promotion claims until classified, scoped out, or resolved by evidence.
- [x] 1.4 Verify implementation completion and capability promotion are evaluated separately in reports and final summary.
- [x] 1.5 Verify this change consumes the prior selection decision without hard-coding it as a universal prerequisite for future capabilities.

## Characterize

- [x] 2.1 Create a characterization note in the GSD phase or change directory that identifies current typography behavior in `packages/project-generator/src/index.ts`, including existing typography tokens, `@font-face` rendering, font asset copying, CSS font stack construction, and centered-text fallback offset.
- [x] 2.2 Identify the first typography-sensitive regression fixture and at least one holdout or cross-experiment rationale; verify missing evidence is recorded as a limitation rather than omitted.
- [x] 2.3 Identify impacted project boundaries and required reads from `AGENTS.md`; verify any cross-project scope beyond `packages/project-generator/**` is split or explicitly documented before implementation.
- [x] 2.4 Record current `unclassified` items or explain why none block implementation; verify high-impact unknowns have stop or split conditions.

## Select

- [x] 3.1 Confirm `Font Metrics and Fallback` remains the smallest safe implementation slice; verify `Layout Stack`, Responsive Constraints, Asset/Vector Handling, and Token/Theme Emission remain deferred.
- [x] 3.2 Record alternatives rejected and cite `docs/architecture/project-generator-system-roadmap.md`, `docs/architecture/project-generator-capability-system-adversarial-review.md`, and the archived selection change as selection evidence.
- [x] 3.3 Confirm stop, split, or re-scope conditions for missing Design IR facts, missing browser evidence, high-impact `unclassified` findings, or pressure to add experiment-specific heuristics.

## Contract

- [x] 4.1 Verify the `project-generator-font-metrics-fallback` delta spec covers explicit typography input, deterministic font fallback compilation, stable text metric emission, mismatch attribution, and evidence-gated promotion.
- [x] 4.2 Define the internal TypeScript contract for typography facts, compilation output, degraded reasons, and report evidence before changing generator behavior; verify module boundaries are focused and do not expand `index.ts` unnecessarily.
- [x] 4.3 Verify public generator entrypoints remain compatible or document a spec-backed migration if an extension is necessary.
- [x] 4.4 Record unsupported, degraded, and legacy fallback behavior; verify missing or ambiguous typography facts do not produce hidden design intent.
- [x] 4.5 Run `openspec validate implement-font-metrics-fallback-capability --strict` after contract updates and record the result.

## Implementation

- [x] 5.1 Add focused `packages/project-generator/src/typography-*` modules, or an equivalent focused module boundary, for typography normalization, fallback stack construction, stable metric emission, and degraded reason reporting; verify new code is not concentrated in `index.ts`.
- [x] 5.2 Add tests first for the typography seam, including supported font facts, missing font fallback, ambiguous metric facts, and forbidden experiment-specific behavior; verify the tests fail before implementation or record why red/green cannot be demonstrated.
- [x] 5.3 Route existing Next.js generation through the typography seam while preserving current public entrypoints and legacy fallback behavior.
- [x] 5.4 Update generated report or evidence surfaces so degraded typography reasons and `unclassified` findings can be inspected.
- [x] 5.5 Update architecture or package documentation if implementation introduces new module seams, fallback semantics, or verification expectations.

## Verification

- [x] 6.1 Run focused `project-generator` tests and record command output.
- [x] 6.2 Run relevant workflow or regeneration checks for the selected typography regression fixture and record generated project artifact paths; if provider credentials or evidence availability require a user-run command, keep this task open and record the exact blocker.
- [x] 6.3 Capture browser render evidence, target and generated screenshots, and visual diff or mismatch report for the typography-sensitive case with threshold, viewport, command, timestamp, and artifact paths; this task cannot be completed by skipped-check rationale or follow-up notes.
- [x] 6.4 Verify generated artifacts have no drift with `agent-fabric generate --target . --runtime all --check`.
- [x] 6.5 Run `agent-fabric doctor --target .`, `openspec validate implement-font-metrics-fallback-capability --strict`, and `git diff --check`; record outputs in GSD verification.
- [x] 6.6 Compare candidate visual mismatch against accepted baselines and classify each covered experiment as `improved`, `neutral`, or `regressed`; record whether the capability is visually safe, genuinely improved, or only bounded-safe.
- [x] 6.7 Record capability effect evidence and claim boundaries; verify full-page visual threshold pass is not treated as proof of typography-specific improvement without attribution.

## Architecture Drift Check

- [x] 7.1 Confirm implementation still matches `docs/architecture/project-generator.md`, `docs/architecture/project-generator-system-roadmap.md`, `docs/architecture/project-generator-capability-system-adversarial-review.md`, `docs/architecture/design-ir.md`, `docs/architecture/design-understanding.md`, and `docs/architecture/verification-loop.md`, or update docs.
- [x] 7.2 Confirm `AGENTS.md`, `GEMINI.md`, and `.claude/agents/*` required reads match `agent-workflow/agents.json`, or regenerate them.
- [x] 7.3 Confirm OpenSpec specs, docs, code, evidence, baselines, and GSD phase artifacts are synchronized after visual diff evidence exists, or record an explicit baseline-sync deferral with allowed/forbidden claims; missing visual delta or effect evidence is effect drift, not accepted drift.
- [x] 7.4 Confirm skipped checks include a reason and do not support completion, handoff completion, ready-to-archive, capability completion, promotion, or mismatch-improvement claims beyond the evidence actually collected.
