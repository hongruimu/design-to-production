# Tasks: tighten-format-only-drift-classification

## Change Guardrails

- [x] Source-of-truth ownership is unchanged or explicitly updated.
- [x] This change does not create a second interpretation of the same fact.
- [x] Forbidden behavior has a test, or an explicit N/A reason is recorded.
- [x] Affected templates, policies, docs, and current project replay were checked when relevant.
- [x] Completion claims are backed by fresh verification evidence.
- [x] Visual diff hard gate is classified as not-applicable with a reason.
- [x] Issue analysis governance is applied because this affects candidate gates and evidence sufficiency.

## Characterize

- [x] Record current broad `format-only-drift` behavior and affected comparator gate.
- [x] Identify code-like extensions that should fail closed without stronger equivalence proof.
- [x] Record claim boundaries and non-output scope.

## Contract

- [x] Update generated-source drift normalization spec so code-like formatting drift requires stronger deterministic proof before non-blocking classification.
- [x] Define unsupported broad whitespace normalization behavior.
- [x] Preserve existing comparator report schema compatibility.

## Implementation

- [x] Update focused delivery-runner comparator logic without expanding `index.ts`.
- [x] Keep non-code metadata/path and dependency drift behavior unchanged.
- [x] Preserve strict replay, baseline update, and Visual Diff Hard Gate requirements.

## Tests

- [x] Add regression tests proving code-like whitespace/string/JSX/template-literal semantic drift is blocking.
- [x] Keep or adjust tests for truly non-code format-only cases if supported.
- [x] Run delivery-runner and clean-checkout tests.

## Verification And Drift

- [x] Run `npm run test:delivery-runner`.
- [x] Run `npm run test:clean-checkout`.
- [x] Run `npx openspec validate tighten-format-only-drift-classification --strict`.
- [x] Run `npx agent-fabric doctor --target .`, `npx agent-fabric generate --target . --runtime all --check`, and `git diff --check`.
- [x] Record no generated page output, accepted baseline, screenshot, or project-generator package changes.
