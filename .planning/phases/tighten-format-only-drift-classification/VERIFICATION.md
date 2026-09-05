# Verification

## Commands

| Command | Status | Evidence |
| --- | --- | --- |
| `node --experimental-strip-types --test packages/delivery-runner/test/generated-source-comparator.test.ts` | passed | Targeted comparator tests passed: `9/9`. Red phase first failed for code-like string and JSX drift as expected. |
| `npm run test:delivery-runner` | passed | Exit code `0`; `240/240` delivery-runner tests passed. |
| `npm run test:clean-checkout` | passed | Exit code `0`; `7/7` clean-checkout tests passed. |
| `npx openspec validate tighten-format-only-drift-classification --strict` | passed | Change validation passed. |
| `npx agent-fabric doctor --target .` | passed | Agent workflow registry, capabilities, policies, templates, OpenSpec schema, and runtime files passed doctor checks. |
| `npx agent-fabric generate --target . --runtime all --check` | passed | Generated runtime instructions were current. |
| `git diff --check` | passed | No whitespace errors were reported. |
| `git status --short -- packages/project-generator examples` | passed | No project-generator package, examples, accepted evidence, screenshot, baseline, or generated page output changes were reported. |

## Visual Diff Hard Gate

- Required: no
- Reason: this change only tightens delivery-runner generated-source comparator classification and does not modify generated page output, generator behavior, screenshots, visual review logic, or mismatch thresholds.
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

## TDD Evidence

- Red: `node --experimental-strip-types --test packages/delivery-runner/test/generated-source-comparator.test.ts` failed before implementation for code-like string drift and JSX text drift because both were classified `non-blocking`.
- Green: the same targeted test command passed after comparator changes.
- Regression: full delivery-runner and clean-checkout tests passed after updating the provider-refresh integration fixture to use JSON structural format-only drift instead of TSX broad normalization.

## Issue Analysis

- Problem: broad whitespace/semicolon normalization could under-classify code-like semantic drift as `format-only-drift`.
- Problem Type: Evidence Gap + Implementation Defect + Gate Bypass Risk.
- Affected Gate: Candidate Implementation Gate, Generated-Source Baseline Gate, Baseline Sync Gate, Promotion Gate, Archive Gate.
- Evidence Observed: red tests showed string and JSX semantic drift were previously `non-blocking`.
- Root Cause: comparator lacked file-type-specific semantic equivalence proof but treated normalized equality as safe.
- Decision: code-like files now fail closed; JSON format-only drift requires successful deterministic parse and stable serialization equality.
- Verification Evidence: targeted and full test suites plus OpenSpec, Agent Fabric, runtime drift, and diff checks passed.
- Allowed Claims: comparator `format-only-drift` classification is more conservative for code-like generated-source drift.
- Forbidden Claims: stable mismatch reduction, capability promotion, accepted baseline replacement, global generator improvement.

## Scope Confirmation

- No project-generator package files were modified.
- No accepted baselines were updated.
- No accepted screenshots were updated.
- No generated page output was updated.
- Visual Diff Hard Gate remains mandatory for future output-affecting generator changes.
