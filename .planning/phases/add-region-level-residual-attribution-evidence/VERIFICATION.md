# Verification

## Commands

| Command | Status | Evidence |
| --- | --- | --- |
| `node --test --experimental-strip-types packages/verification-loop/test/region-residual-attribution.test.ts` | passed | Red phase first failed because `createRegionResidualAttributionReport` was not exported; green phase passed `2/2` focused tests after implementation. |
| `npm test --prefix packages/verification-loop` | passed | Exit code `0`; `14/14` verification-loop tests passed. |
| `npx openspec validate add-region-level-residual-attribution-evidence --strict` | passed | Change validation passed. |
| `npx agent-fabric doctor --target .` | passed | Agent workflow registry, capabilities, policies, templates, OpenSpec schema, and runtime files passed doctor checks. |
| `npx agent-fabric generate --target . --runtime all --check` | passed | Generated runtime instructions were current. |
| `git diff --check` | passed | No whitespace errors were reported. |
| `git status --short -- packages/project-generator examples` | passed | No project-generator package files, examples, generated project source, accepted screenshots, accepted evidence, or accepted baselines were modified. |

## Derived Evidence

- Region attribution report: `.planning/phases/add-region-level-residual-attribution-evidence/region-residual-attribution-report.json`, derived from existing Experiment 02 target/generated screenshots, visual report, diff image, and Design IR.
- Attribution interpretation: `.planning/phases/add-region-level-residual-attribution-evidence/REGION_RESIDUAL_ATTRIBUTION.md`, recording inputs, method, top residual regions, allowed claims, forbidden claims, and next safe use.

## Visual Diff Hard Gate

- Required: no.
- Reason: this change reads existing visual artifacts and writes derived attribution reports only.
- Generation evidence: not-applicable; generated project artifacts are unchanged.
- Browser render evidence: not-applicable for this non-output change.
- Target screenshot: existing input only.
- Generated screenshot: existing input only.
- Visual diff or mismatch report: existing input only.
- Threshold: consumed from existing verification report, `0.15`.
- Viewport: consumed from existing verification report, `1440x5344` logical viewport with render scale `0.5`.
- Command: not-applicable as a hard-gate command; derived report command is recorded in the report inputs.
- Timestamp: not-applicable as fresh output evidence; derived report timestamp is recorded in the report inputs.
- Result: passed
- Result reason: not-applicable hard-gate classification for this non-output change; future output-affecting generator work still requires fresh visual diff evidence.
- Blocking status: pass
- Blocking reason: this change is non-output and has no deferred visual gate.

## TDD Evidence

- Red: `node --test --experimental-strip-types packages/verification-loop/test/region-residual-attribution.test.ts` failed before implementation with missing export for `createRegionResidualAttributionReport`.
- Green: the same focused test command passed after adding the region residual attribution module and type exports.
- Regression: full `packages/verification-loop` tests passed after implementation.

## Issue Analysis

Problem: post-Responsive residual mismatch evidence was too aggregate to support governed capability scoring or selection.
Problem Type: Evidence Gap + Workflow Routing Gate risk.
Affected Gate: Capability Effect Gate, Capability Selection Gate, Archive Gate for this evidence-tooling change, and future Visual Diff Hard Gate boundaries.
Evidence Observed: previous post-Responsive attribution concluded `more-evidence-required`; new derived report attributes `17,534` residual pixels across `10` regions and `164` bounded components.
First-Principles Impact: a generator capability should not be selected from full-page mismatch alone because full-page ratios do not identify region ownership, component ownership, or candidate capability relevance.
Root Cause: existing visual evidence stopped at page-level pass/fail and mismatch ratio, so residual ownership remained under-classified.
Adversarial Objections: region hints may be mistaken for root cause; component overlap may double-count supporting evidence; no generated output changed, so this cannot prove improvement.
Decision: add deterministic evidence tooling in `packages/verification-loop/**` and write derived reports under the GSD phase path only.
Minimal Fix: produce section/component attribution from existing target/generated screenshots, verification report metadata, and Design IR bounds.
Durable Fix: use this report as input to a later governed capability-selection change, not as implementation, promotion, or baseline replacement evidence.
Verification Evidence: focused TDD tests, full package tests, OpenSpec validation, Agent Fabric doctor, runtime generation check, diff whitespace check, and protected-scope status check passed.
Allowed Claims: region/component-level residual attribution evidence is produced from existing visual artifacts; the report can feed later evidence-only capability scoring.
Forbidden Claims: stable mismatch reduction, generated output improvement, capability selection, capability implementation, capability promotion, accepted baseline replacement, or global generator improvement.

## Scope Confirmation

- No `packages/project-generator/**` files were modified.
- No generated project source was modified.
- No generated screenshots were modified.
- No accepted screenshots were modified.
- No accepted baselines or accepted evidence were modified.
- Visual Diff Hard Gate remains mandatory for future output-affecting generator changes.
