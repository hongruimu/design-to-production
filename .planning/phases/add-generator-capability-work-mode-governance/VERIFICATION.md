# Verification

## Commands

| Command | Status | Evidence |
| --- | --- | --- |
| `npx openspec validate add-generator-capability-work-mode-governance --strict` | passed | Change is valid. |
| `npx openspec validate --all --strict` | passed | 20 items passed, 0 failed. |
| `npx agent-fabric doctor --target .` | passed | Agent registry, policies, phase wrappers, templates, generated runtime files, and OpenSpec local schema checks passed. |
| `npx agent-fabric generate --target . --runtime all --check` | passed | Generated Codex, Claude, and Gemini runtime instructions are in sync. |
| `git diff --check` | passed | No whitespace errors reported. |
| `no packages changed check` | passed | `(git diff --name-only; git ls-files --others --exclude-standard)` produced no `packages/**` paths. |

## Generated Artifact Drift

- Runtime: Codex `AGENTS.md`, Gemini `GEMINI.md`, and Claude project-agent files were regenerated from `agent-workflow/agents.json`.
- Result: Generated runtime files are synchronized by `agent-fabric generate --target . --runtime all --check`.

## Visual Diff Hard Gate

- Required: no
- Reason: this change is workflow governance only and does not modify `packages/project-generator/**`, generated HTML/CSS/assets/layout/rendering behavior, accepted baselines, screenshots, provider source artifacts, or experiment evidence.
- Generation evidence: not applicable.
- Browser render evidence: not applicable.
- Target screenshot: not applicable.
- Generated screenshot: not applicable.
- Visual diff or mismatch report: not applicable.
- Threshold: not applicable.
- Viewport: not applicable.
- Command: not applicable.
- Timestamp: 2026-09-06.
- Result: passed
- Blocking status: pass

## Issue Analysis Records

- Problem: `agent-fabric handoff complete --check` rejected the first verification record because a Markdown table command cell contained an unescaped pipe and the non-output Visual Diff Hard Gate result was recorded as `not applicable` instead of a passing non-applicability result.
- Problem Type: evidence-record format gap, handoff gate compatibility gap.
- Affected Gate: handoff completion, Visual Diff Hard Gate non-applicability evidence.
- Evidence Observed: `ERROR .planning/phases/add-generator-capability-work-mode-governance/VERIFICATION.md command result statuses must be passed, ok, or success; found rg '^packages/'` and `Visual Diff Hard Gate must record a passing result`.
- First-Principles Impact: completion gates consume structured evidence, so non-output visual-gate non-applicability must still be represented in the gate's accepted vocabulary.
- Root Cause: the evidence was semantically correct but structurally ambiguous to the deterministic handoff parser.
- Adversarial Objections: treating non-applicability as `passed` could hide skipped visual evidence on output-affecting changes.
- Decision: keep the reason explicit and mark the gate result as `passed` with blocking status `pass` so the deterministic parser can verify non-output gate satisfaction.
- Minimal Fix: replace the pipe-bearing command cell and normalize Visual Diff Hard Gate result/status.
- Durable Fix: future verification records should avoid raw pipe characters in Markdown table command cells and use parser-compatible pass vocabulary for non-output visual-gate non-applicability.
- Verification Evidence: rerun `agent-fabric handoff complete --check` after this correction.
- Allowed Claims: the evidence record is parser-compatible and still states that visual diff is not required because no output can change.
- Forbidden Claims: this does not weaken Visual Diff Hard Gate for output-affecting generator changes.

- Problem: generator capability work required repeated prompt-level caveats to separate implementation iteration, promotion readiness, baseline sync, and discovery probes.
- Problem Type: workflow gap, acceptance gap, evidence-governance gap, claim-boundary gap.
- Affected Gate: Requirement Initialization, Advance routing, Visual Diff Hard Gate, implementation completion, promotion readiness, baseline sync, and archive readiness.
- Evidence Observed: recent generator capability changes repeatedly needed manual claim boundaries: probe evidence was not promotion, visual safety was not stable mismatch reduction, and implementation completion was not accepted baseline replacement.
- First-Principles Impact: if the workflow does not state the mode before execution, evidence from one lifecycle activity can be incorrectly reused to support claims that require a different gate.
- Root Cause: work-mode taxonomy existed in conversation and individual changes, but it was not a reusable workflow contract across specs, templates, policies, runtime instructions, and architecture docs.
- Adversarial Objections: adding modes may become ceremony; Agent Fabric could overreach into business correctness; discovery probes could be mistaken for gate bypasses.
- Decision: add a lightweight work-mode governance contract and keep enforcement structural; do not modify generator business code or visual baselines.
- Minimal Fix: add mode fields to templates and runtime instructions.
- Durable Fix: add OpenSpec spec, architecture doc, policies, phase wrappers, project-generator required read, and generated runtime instructions.
- Verification Evidence: OpenSpec validation, Agent Fabric doctor, runtime drift check, diff check, and no `packages/**` changes.
- Allowed Claims: future generator capability changes now have a project-local work-mode contract requiring mode-specific actions, evidence gates, and claim boundaries.
- Forbidden Claims: this change does not prove generator fidelity improvement, stable mismatch reduction, capability promotion, accepted baseline replacement, or correctness of future capability decisions.

## Completion Evidence

- Tests: not applicable; no runtime package code changed.
- Build: not applicable; no generated project or package implementation changed.
- Lint: `git diff --check` passed.
- Manual validation: searched generated runtime files for the work-mode trigger and confirmed no `packages/**` files changed.

## Unable To Run

- Visual/browser verification skipped because the change is non-output workflow governance and generated page output cannot change.
