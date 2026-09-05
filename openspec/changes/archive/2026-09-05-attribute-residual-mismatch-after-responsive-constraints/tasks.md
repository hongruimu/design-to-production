# Tasks: attribute-residual-mismatch-after-responsive-constraints

## Change Guardrails

- [x] Source-of-truth ownership is unchanged or explicitly updated.
- [x] This change does not create a second interpretation of the same fact.
- [x] Forbidden behavior has a test, or an explicit N/A reason is recorded.
- [x] Affected templates, policies, docs, and current project replay were checked when relevant.
- [x] Completion claims are backed by fresh verification evidence.
- [x] Visual diff hard gate is classified as not-applicable with a reason.
- [x] Issue analysis governance is applied because this affects candidate selection, gates, and evidence sufficiency.

## Characterize

- [x] Inventory post-Responsive evidence, including Responsive Constraints verification, accepted visual evidence, candidate artifacts, visual diff reports, responsive reports, generated-source comparator output, baseline comparison status, viewport, threshold, command, timestamp, and artifact source.
- [x] Record missing, stale, or inaccessible evidence and whether it blocks attribution.
- [x] Identify which residual findings can be analyzed at region/category level and which remain aggregate-only.

## Select

- [x] Classify residual findings by owner stage, thirteen-layer problem-space category, candidate capability, confidence, evidence path, reason, impact, and blocking status.
- [x] Compare candidate impact across Layout Stack, Responsive Constraints follow-up, Typography, Asset and Vector Handling, Token and Theme Emission, source/Design IR, verification scaling, and generated-source drift explanations.
- [x] Preserve non-generator ownership and high-impact `unclassified` blockers instead of forcing findings into generator candidates.

## Contract

- [x] Choose exactly one next safe action: `ready-to-select-output-capability`, `no-selection`, `split-investigation`, `more-evidence-required`, or `non-generator-follow-up-required`.
- [x] If a candidate can be recommended, define rejected alternatives, required Design IR facts, deterministic seam expectations, fallback behavior, visual evidence requirements, generated-source drift expectations, and kill criteria.
- [x] Preserve forbidden claims: no output implementation, no stable mismatch reduction, no promotion, no accepted baseline replacement, and no global generator improvement.

## Implementation

- [x] Compile the attribution decision into GSD phase artifacts without editing `packages/**` business code.
- [x] Update only planning, OpenSpec, or architecture documentation if the assessment reveals durable governance drift.
- [x] Do not modify generated project artifacts, screenshots, accepted evidence, or visual baselines.

## Verification

- [x] Run `npx openspec validate attribute-residual-mismatch-after-responsive-constraints --strict`.
- [x] Run `npx openspec status --change attribute-residual-mismatch-after-responsive-constraints`.
- [x] Run `agent-fabric handoff ready --target . --change attribute-residual-mismatch-after-responsive-constraints --phase attribute-residual-mismatch-after-responsive-constraints --check` after GSD plan creation.
- [x] Run `npx agent-fabric doctor --target .`.
- [x] Run `npx agent-fabric generate --target . --runtime all --check`.
- [x] Run `git diff --check`.

## Architecture Drift Check

- [x] Confirm the attribution decision follows `docs/architecture/project-generator-system-roadmap.md`, `docs/architecture/project-generator-capability-system-adversarial-review.md`, and `docs/architecture/project-generator.md`.
- [x] Confirm OpenSpec facts, GSD artifacts, roadmap state, and Agent Fabric generated runtime files remain synchronized.
- [x] Confirm this change remains non-output and does not satisfy any future generator implementation Visual Diff Hard Gate by itself.
