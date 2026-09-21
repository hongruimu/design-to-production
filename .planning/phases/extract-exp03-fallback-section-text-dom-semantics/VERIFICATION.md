# Verification

## Commands

| Command | Status | Evidence |
| --- | --- | --- |
| `./node_modules/.bin/agent-fabric handoff ready --target . --change extract-exp03-fallback-section-text-dom-semantics --phase extract-exp03-fallback-section-text-dom-semantics --check` | passed | OpenSpec change, GSD phase, handoff bridge, and pre-execute plan gate passed. |
| `node --test --experimental-strip-types packages/design-understanding/test/semantic-section-classification.test.ts packages/design-understanding/test/semantic-section-evidence.test.ts` | passed | 7/7 targeted semantic extraction and metric tests passed. |
| `node --test --experimental-strip-types packages/design-understanding/test/*.test.ts` | passed | 37/37 design-understanding tests passed. |
| `npm run workflow:experiment-03:consume-source` | passed | Status `design-ir-source-consumed`; blockers `[]`; report `examples/experiment-03-synkra/artifacts/design-ir/source-consumption-report.json`. |
| `openspec status --change extract-exp03-fallback-section-text-dom-semantics` | passed | 4/4 planning artifacts complete. |
| `openspec validate extract-exp03-fallback-section-text-dom-semantics --strict` | passed | Change validation passed. |
| `./node_modules/.bin/agent-fabric doctor --target .` | passed | Agent workflow sources, policies, templates, runtime files, and AGENTS/GEMINI checks passed. |
| `./node_modules/.bin/agent-fabric generate --target . --runtime all --check` | passed | Runtime instructions had no generated drift. |
| `git diff --check` | passed | No whitespace errors were reported. |
| `git status --short -- packages/project-generator examples/experiment-03-synkra/generated examples/experiment-03-synkra/evidence/accepted examples/experiment-03-synkra/artifacts/experiment-03-provider-source-preparation` | passed | No protected project-generator, generated app, accepted evidence, or provider source artifact changes were reported. |

## Generated Artifact Drift

- Runtime: `agent-fabric generate --target . --runtime all --check` was run after this change.
- Result: no generated runtime drift was reported.

## Visual Diff Hard Gate

- Required: no.
- Reason: this change refreshed Design IR/source-consumption semantics only and did not regenerate pages or make visual/mismatch claims.
- Generation evidence: not-applicable.
- Browser render evidence: not-applicable.
- Target screenshot: not-applicable.
- Generated screenshot: not-applicable.
- Visual diff or mismatch report: not-applicable.
- Threshold: not-applicable.
- Viewport: not-applicable.
- Command: not-applicable.
- Timestamp: not-applicable.
- Result: not-applicable.
- Blocking status: not-applicable.

## Issue Analysis Records

- Problem: Experiment 03 visual evidence passed while semantic code generation remained fallback-heavy.
- Problem Type: Semantic Coverage Gap + Raster Fallback Budget Gap.
- Affected Gate: Semantic Coverage Gate, Raster Fallback Budget, Visual Diff Hard Gate boundary, Promotion Gate, Baseline Sync Gate.
- Evidence Observed: archived baseline reported section semantic coverage `7/110`, text DOM readiness `0/14`, component recognition `7/49`, and fallback reliance `103/110`.
- First-Principles Impact: visual similarity cannot prove generated code quality when source text/actions are not represented as real semantic facts.
- Root Cause: fallback-backed sections could preserve nested source text/action evidence, but semantic classification discarded those facts whenever visual-region fallback existed.
- Adversarial Objections: counting fallback facts could accidentally promote raster-backed regions; widening generated output would bypass the selected upstream source-understanding slice.
- Decision: keep fallback-backed sections degraded, but expose independently source-backed text hierarchy and action/button-like semantic facts with provenance and confidence.
- Minimal Fix: add a focused design-understanding extraction seam and coverage accounting for source-backed fallback text/action facts.
- Durable Fix: later generator changes can consume these facts and must prove real DOM/CSS output with Visual Diff Hard Gate and Semantic Coverage/Raster Fallback evidence.
- Verification Evidence: targeted tests, full design-understanding tests, source-consumption refresh, OpenSpec validation, Agent Fabric checks, and protected-scope check passed.
- Allowed Claims: bounded source-understanding semantic extraction and measured Design IR/source-consumption movement.
- Forbidden Claims: stable mismatch reduction, generator promotion, accepted baseline replacement, final broad Experiment 03 acceptance, global project-generator improvement, or generated-output improvement.

## Completion Evidence

- Tests: `node --test --experimental-strip-types packages/design-understanding/test/*.test.ts` passed with 37/37 tests.
- Build: not-applicable; this package currently uses Node strip-types tests rather than a package build command.
- Lint: `git diff --check` passed.
- Manual validation: protected-scope status check reported no `packages/project-generator/**`, generated app, accepted evidence, or provider source artifact changes.

## Unable To Run

- Visual Diff Hard Gate was not run because no generated output was refreshed and no visual/mismatch claim is made.
