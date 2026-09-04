# Verification

## Commands

| Command | Status | Evidence |
| --- | --- | --- |
| `openspec validate add-issue-analysis-governance-protocol --strict` | passed | Change validation passed. |
| `node --experimental-strip-types ../agent-fabric/src/cli.ts doctor --target .` | passed | Agent workflow sources and templates passed doctor checks. |
| `node --experimental-strip-types ../agent-fabric/src/cli.ts generate --target . --runtime all --check` | passed | Claude, Codex, and Gemini runtime instructions had no generated drift. |
| `git diff --check` | passed | No whitespace errors were reported. |
| `git status --short -- packages examples` | passed | No `packages/**`, experiment evidence, accepted baseline, screenshot, or generated page artifact changes were reported. |
| `cd ../agent-fabric && npm test` | passed | 72/72 tests passed after fixing the deterministic Visual Diff Hard Gate classifier false positive for governance-only generator-capability references. |

## Generated Artifact Drift

- Runtime: `agent-fabric generate --target . --runtime all` was run after `agent-workflow/agents.json` and `agent-workflow/policies.json` changed.
- Result: `agent-fabric generate --target . --runtime all --check` passed.

## Visual Diff Hard Gate

- Required: no
- Reason: this is workflow governance only and does not modify `packages/project-generator/**`, generated page output, visual-fidelity logic, or mismatch-improvement behavior.
- Generation evidence: not-applicable
- Browser render evidence: not-applicable
- Target screenshot: not-applicable
- Generated screenshot: not-applicable
- Visual diff or mismatch report: not-applicable
- Threshold: not-applicable
- Viewport: not-applicable
- Command: not-applicable
- Timestamp: not-applicable
- Result: not-applicable
- Blocking status: not-applicable

## Issue Analysis Records

- Problem: agents previously relied on ad hoc review when non-trivial issues affected gates, baselines, promotion, and claim boundaries.
- Problem Type: Workflow Gap + Acceptance Gap + Evidence Gap.
- Affected Gate: Workflow Routing Gate, Archive Gate, Promotion Gate, Baseline Sync Gate, Delta Gate, Capability Effect Gate.
- Evidence Observed: prior Font Metrics and Fallback work needed user prompts to separate visual safety from visual improvement and implementation from promotion.
- First-Principles Impact: design-to-production quality depends on reproducible evidence and accurate claims, not only task completion.
- Root Cause: no project-local protocol required classification, affected-gate mapping, adversarial objections, verification evidence, and allowed/forbidden claims before resolving non-trivial issues.
- Adversarial Objections: a mandatory protocol can become paperwork; classification can overlap; Agent Fabric should not judge business correctness.
- Decision: add a tiered project-local issue-analysis protocol and keep tool enforcement limited to stable, deterministic structure.
- Minimal Fix: add documentation, policy, runtime-rule, and template entries for issue analysis.
- Durable Fix: future stable mechanical checks may be implemented in Agent Fabric only after the protocol proves useful locally.
- Verification Evidence: OpenSpec validation, Agent Fabric doctor, runtime generation check, whitespace check, and no-business-code scope check.
- Allowed Claims: project workflow now has a documented and templated protocol for non-trivial issue analysis.
- Forbidden Claims: this does not guarantee all future agent decisions are correct and does not change business generator behavior.

### Visual Diff Gate Classifier False Positive

- Problem: `agent-fabric handoff complete --check` treated this governance-only change as requiring visual diff evidence because the OpenSpec text referenced generator capability governance.
- Problem Type: Workflow Gap + Acceptance Gap.
- Affected Gate: Visual Diff Hard Gate and Handoff Complete Gate.
- Evidence Observed: the change explicitly marked `Visual Diff Hard Gate` as `Required: no`, changed no `packages/**` files, but handoff completion still reported missing visual diff evidence.
- First-Principles Impact: workflow governance changes should be able to discuss generator capability rules without pretending to affect generated page output.
- Root Cause: the classifier treated broad phrases such as `generator capability` as always output-affecting, before respecting explicit non-output gate classification.
- Adversarial Objections: explicit `Required: no` must not allow real `packages/project-generator/**` output changes to bypass visual evidence.
- Decision: update the classifier so positive output-affecting project-generator path signals still force the gate, while explicit non-output `Required: no` can suppress broad governance-only text matches.
- Minimal Fix: adjusted Agent Fabric classifier order and path-signal detection.
- Durable Fix: added a regression test that accepts governance-only generator-capability references marked not applicable, while existing tests still reject output-affecting generator changes marked not applicable.
- Verification Evidence: `cd ../agent-fabric && npm test` passed with 72/72 tests.
- Allowed Claims: the handoff classifier no longer blocks governance-only changes merely for mentioning generator capability governance.
- Forbidden Claims: Agent Fabric still does not judge business correctness, and output-affecting `packages/project-generator/**` changes still require visual diff evidence.

## Completion Evidence

- Tests: not-applicable; no package test surface changed.
- Build: not-applicable; no package build changes.
- Lint: `git diff --check` passed.
- Manual validation: no `packages/**`, experiment evidence, accepted baseline, screenshot, or generated page artifact changes.

## Unable To Run

- None currently.
