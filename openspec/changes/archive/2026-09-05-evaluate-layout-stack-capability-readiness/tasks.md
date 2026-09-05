# Tasks: evaluate-layout-stack-capability-readiness

## Change Guardrails

- [x] Source-of-truth ownership is unchanged or explicitly updated.
- [x] This change does not create a second interpretation of the same fact.
- [x] Forbidden behavior has a test, or an explicit N/A reason is recorded.
- [x] Affected templates, policies, docs, and current project replay were checked when relevant.
- [x] Completion claims are backed by fresh verification evidence.
- [x] Visual diff hard gate is classified as not-applicable with a reason.
- [x] Issue analysis governance is applied because this affects candidate selection, gates, and evidence sufficiency.

## Characterize

- [x] Collect current Layout Stack evidence from roadmap, archived probe batch, residual mismatch readiness, Responsive Constraints implementation, and generated-source drift work.
- [x] Classify each relevant finding by owner stage, thirteen-layer problem-space category, candidate capability, confidence, evidence, reason, impact, and status.
- [x] Record high-impact `unclassified` findings and whether they block Layout Stack selection.

## Select

- [x] Compare Layout Stack against Responsive Constraints follow-up, Typography stabilization, Asset and Vector Handling, Token and Theme Emission, source/IR gaps, verification scaling gaps, and generated-source drift explanations.
- [x] Choose exactly one readiness outcome: `select-layout-stack-for-implementation`, `defer-layout-stack`, `reject-layout-stack`, `more-evidence-required`, or `split-upstream-downstream`.
- [x] Record rejected alternatives and stop, split, or re-scope conditions.

## Contract

- [x] If Layout Stack is selected, define the follow-up implementation contract: Design IR facts, deterministic generator seam, fallback/degraded behavior, visual evidence, generated-source drift expectations, and kill criteria.
- [x] If Layout Stack is not selected, define the next safe requirement and the evidence needed to revisit Layout Stack.
- [x] Preserve allowed and forbidden claims, including no stable mismatch reduction, no promotion, and no accepted baseline replacement.

## Implementation

- [x] Compile the readiness decision into GSD phase artifacts without editing `packages/**` business code.
- [x] Update only planning, OpenSpec, or architecture documentation if the evaluation reveals durable governance drift.
- [x] Do not modify generated project artifacts, screenshots, accepted evidence, or visual baselines.

## Verification

- [x] Run `npx openspec validate evaluate-layout-stack-capability-readiness --strict`.
- [x] Run `npx openspec status --change evaluate-layout-stack-capability-readiness`.
- [x] Run `agent-fabric handoff ready --target . --change evaluate-layout-stack-capability-readiness --phase evaluate-layout-stack-capability-readiness --check` after GSD plan creation.
- [x] Run `npx agent-fabric doctor --target .`.
- [x] Run `npx agent-fabric generate --target . --runtime all --check`.
- [x] Run `git diff --check`.

## Architecture Drift Check

- [x] Confirm the readiness decision follows `docs/architecture/project-generator-system-roadmap.md`, `docs/architecture/project-generator-capability-system-adversarial-review.md`, and `docs/architecture/project-generator.md`.
- [x] Confirm OpenSpec facts, GSD artifacts, roadmap state, and Agent Fabric generated runtime files remain synchronized.
- [x] Confirm this change remains non-output and does not satisfy any future Layout Stack Visual Diff Hard Gate by itself.
