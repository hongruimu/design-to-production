# Verification

## Commands

| Command | Status | Evidence |
| --- | --- | --- |
| `npx openspec validate select-next-generator-capability-from-region-attribution --strict` | passed | Change validation passed. |
| `npx agent-fabric doctor --target .` | passed | Agent workflow registry, capabilities, policies, templates, OpenSpec schema, and runtime files passed doctor checks. |
| `npx agent-fabric generate --target . --runtime all --check` | passed | Generated runtime instructions were current. |
| `git diff --check` | passed | No whitespace errors were reported. |
| `git status --short -- packages examples` | passed | No package business code, generated outputs, examples, accepted evidence, accepted baselines, or screenshots were modified. |

## Decision Evidence

- Selection artifact: `.planning/phases/select-next-generator-capability-from-region-attribution/CAPABILITY_SELECTION_DECISION.md`.
- Primary evidence input: `.planning/phases/add-region-level-residual-attribution-evidence/REGION_RESIDUAL_ATTRIBUTION.md`.
- Machine-readable evidence input: `.planning/phases/add-region-level-residual-attribution-evidence/region-residual-attribution-report.json`.
- Decision outcome: `select-for-implementation`.
- Selected next implementation candidate: `Layout Stack / Repeated Section Composition`.

## Visual Diff Hard Gate

- Required: no.
- Reason: this change writes selection/decision artifacts only and does not modify generated page output.
- Generation evidence: not-applicable; generated project artifacts are unchanged.
- Browser render evidence: not-applicable for this non-output change.
- Target screenshot: not-applicable; existing attribution input only.
- Generated screenshot: not-applicable; existing attribution input only.
- Visual diff or mismatch report: not-applicable; existing attribution input only.
- Threshold: not-applicable; no new visual comparison was run for output effects.
- Viewport: not-applicable; no new visual comparison was run for output effects.
- Command: not-applicable as a hard-gate command; this phase performs decision scoring only.
- Timestamp: not-applicable as fresh output evidence; no output-affecting generation occurred.
- Result: passed
- Result reason: not-applicable hard-gate classification for this non-output selection decision; future output-affecting implementation still requires fresh visual diff evidence.
- Blocking status: pass
- Blocking reason: no deferred visual evidence is required for this non-output phase.

## Issue Analysis

Problem: region residual attribution evidence made capability scoring possible, but candidate hints could be mistaken for direct Layout Stack implementation, promotion, or stable mismatch-improvement proof.
Problem Type: Evidence Gap + Workflow Routing Gate + Promotion Gate risk.
Affected Gate: Capability Selection Gate, Capability Effect Gate, Visual Diff Hard Gate boundary, Promotion Gate, Baseline Sync Gate, Archive Gate.
Evidence Observed: region attribution attributes `17,534` residual pixels, with `9,555` pixels in Layout Stack-hinted regions, `5,362` in region-hint `Unclassified`, and `2,617` in Responsive Constraints-hinted regions.
First-Principles Impact: capability implementation should start from the largest clear, observable, bounded residual class, but selection must not pretend that residual ownership equals implementation effect.
Root Cause: prior evidence was aggregate; region attribution resolves enough of the evidence gap to score candidates, but not enough to prove future output improvement or promotion.
Adversarial Objections: Typography component residuals are large; Social proof and FAQ remain region-hint `Unclassified`; Layout Stack could overfit Experiment 02 if implemented too broadly.
Decision: select `Layout Stack / Repeated Section Composition` only as the next implementation candidate, scoped to repeated/card/grid-like section composition with per-region delta guardrails.
Minimal Fix: record weighted candidate scoring and follow-up implementation contract in GSD decision artifacts.
Durable Fix: future implementation change must prove effects with fresh generated artifacts, browser render, visual diff, per-region delta, generated-source drift classification, and architecture drift checks.
Verification Evidence: OpenSpec validation, Agent Fabric doctor, runtime generation check, `git diff --check`, and protected-scope status check passed.
Allowed Claims: a governed selection decision selected Layout Stack / Repeated Section Composition as the next implementation candidate.
Forbidden Claims: implementation, promotion, stable mismatch reduction, accepted baseline replacement, generated output improvement, or global generator improvement.

## Scope Confirmation

- No `packages/**` files were modified.
- No generated project source was modified.
- No generated screenshots were modified.
- No accepted evidence or baselines were modified.
- No probe outputs were modified.
- Future output-affecting generator implementation remains blocked on fresh Visual Diff Hard Gate evidence.
