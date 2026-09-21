# Verification: define-semantic-code-generation-acceptance-gate

## Result

Status: passed for non-output-affecting acceptance-gate handoff.

## Commands

| Command | Status | Evidence |
| --- | --- | --- |
| `openspec validate define-semantic-code-generation-acceptance-gate --strict` | passed | `Change 'define-semantic-code-generation-acceptance-gate' is valid`. |
| `openspec status --change define-semantic-code-generation-acceptance-gate` | passed | `Progress: 4/4 artifacts complete`. |
| `./node_modules/.bin/agent-fabric doctor --target .` | passed | Agent workflow files and local schema status passed. |
| `./node_modules/.bin/agent-fabric generate --target . --runtime all --check` | passed | Claude agents, `AGENTS.md`, and `GEMINI.md` passed generated-runtime drift check. |
| protected scope diff check | passed | `git diff --name-only` plus protected path filter found no `packages/**`, generated app, image artifact, or accepted evidence changes. |

## Evidence Produced

- Gate evidence: `.planning/phases/define-semantic-code-generation-acceptance-gate/SEMANTIC_CODE_GENERATION_GATE.md`
- Machine-readable gate summary: `.planning/phases/define-semantic-code-generation-acceptance-gate/semantic-code-generation-gate.json`
- Plan: `.planning/phases/define-semantic-code-generation-acceptance-gate/PLAN.md`

## Claims Check

Allowed:

- Semantic code generation acceptance gate is defined.
- Visual Diff Gate is necessary but insufficient for semantic code-generation acceptance.
- Raster fallback is degraded/scaffold/reference evidence and must be budgeted.
- Future capability selection must account for semantic coverage and raster fallback reduction.

Forbidden:

- Any `packages/**` implementation changed.
- Any generated output changed.
- Any generator capability was promoted.
- Stable mismatch reduction was proven.
- Accepted baselines were replaced.
- Experiment 03 is semantically accepted.
- Visual-region fallback proves real code generation quality.

## Visual Diff Hard Gate

Not applicable for this change because generated output did not change. This change defines additional gates that future output-affecting changes must satisfy alongside visual diff.

## Architecture Drift

- `docs/architecture/project-generator.md` now defines Semantic Code Generation Acceptance as Visual Diff Gate + Semantic Coverage Gate + Raster Fallback Budget.
- `docs/architecture/project-generator-system-roadmap.md` now routes the next implementation candidate under semantic coverage and fallback-budget governance.
- OpenSpec delta specs define `semantic-code-generation-acceptance`, and update visual refinement and generator capability selection rules.
- No `packages/**`, generated app, provider artifact, accepted baseline, threshold, screenshot, or diff files were changed.
