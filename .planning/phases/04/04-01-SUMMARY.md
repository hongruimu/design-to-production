---
phase: "04"
plan: "01"
subsystem: testing
tags: [node-test, visual-model, jdcloud, structured-output, replay, security]
requires:
  - phase: "02"
    provides: governed Hero/Feature fixtures, human-authored truth, structure observations, and stable evaluator identity
provides:
  - human-approved JDCloud GPT-5.6-sol fresh-live selection with exact prompt and fixture identities
  - provider-neutral Hero/Feature fixture index without human-truth leakage
  - complete RED visual-model contract suite guarded by one module-missing sentinel
affects: [04-02, 04-03, 04-04, visual-model-evaluation]
actuals:
  tokens: 21304
  tasks: 3
  commits: 0
tech-stack:
  added: []
  patterns: [closed-schema RED contract, hash-bound evidence, persist-before-normalize, provider-neutral sidecar]
key-files:
  created:
    - packages/design-understanding/test/fixtures/visual-model-evaluation/fixture-index.json
    - packages/design-understanding/test/visual-model-evaluation.test.ts
    - .planning/phases/04/04-01-SUMMARY.md
  modified:
    - .planning/phases/04/MODEL_SELECTION.md
key-decisions:
  - "Use provider jdcloud-openai-compatible with configured model GPT-5.6-sol and require exact response model gpt-5.6-sol-2026-07-09 before normalization."
  - "Authorize fresh-live evidence for the two governed fixtures, with JDCLOUD_API_KEY remaining user-owned and environment-injected."
  - "Keep Phase 04 RED until packages/design-understanding/src/visual-model-evaluation.ts is implemented by Plan 04-02; no production module was added in this plan."
patterns-established:
  - "Selection binding: provider, configured/observed model identities, prompt bytes, fixture bytes, execution mode, and claim boundary are explicit and hash-bound."
  - "RED sentinel: selection and fixture guards execute before dynamic module loading, so pre-implementation failure is exclusively PHASE04_PRODUCTION_MODULE_MISSING."
requirements-completed:
  - explicit-visual-model-run-manifest
  - credential-gated-injected-provider-execution
  - bounded-visual-model-evaluation-claims
coverage:
  - id: D1
    description: "The blocking-human selection is recorded completely without persisting a credential value."
    requirement: credential-gated-injected-provider-execution
    verification:
      - kind: other
        ref: "04-01-PLAN.md Task 3 selection-record validator"
        status: pass
    human_judgment: false
  - id: D2
    description: "The governed Hero and Feature evidence is indexed by exact fixture, screenshot, structure, and target-region identities without provider truth leakage."
    requirement: explicit-visual-model-run-manifest
    verification:
      - kind: unit
        ref: "packages/design-understanding/test/visual-model-evaluation.test.ts#top-level fixture and selection guards"
        status: pass
    human_judgment: false
  - id: D3
    description: "The complete visual-model contract is RED only because the planned production module is absent."
    requirement: bounded-visual-model-evaluation-claims
    verification:
      - kind: unit
        ref: "node --test --experimental-strip-types packages/design-understanding/test/visual-model-evaluation.test.ts (expected RED sentinel)"
        status: pass
    human_judgment: false
duration: 30min
completed: 2026-10-10
status: complete
---

# Phase 04 Plan 01: Selection And RED Contract Summary

**JDCloud GPT-5.6-sol selection bound to exact prompt/fixture hashes, plus a provider-neutral fixture index and complete module-missing RED contract suite**

## Performance

- **Duration:** 30 min for the Task 3 continuation; Task 1 was already complete at resume.
- **Resumed:** 2026-10-10 after the blocking-human decision.
- **Completed:** 2026-10-10T07:09:12Z.
- **Tasks:** 3/3, including the previously completed Task 1 and resolved Task 2 decision checkpoint.
- **Plan files:** 7 evidence/test/summary files; no production module.
- **Commits:** 0, per explicit user prohibition.

## Accomplishments

- Recorded `jdcloud-openai-compatible` / `GPT-5.6-sol` as the human-selected fresh-live configuration and required exact response model `gpt-5.6-sol-2026-07-09` before normalization.
- Preserved the exact canonical prompt bytes with SHA-256 `3eca82a301bf2887797f189f14f8f7ba58924412bc71985e907680114a47fe14`, with no trailing newline.
- Created a truth-free fixture index for Hero `5d4a9db55f98b69d92bc985cfb00cecf3cbabc0b1842027243c012b626e568a4` and Feature `dcc704f4b2393ff17c1718a4b83f84567bf4187702dce29da35a4defdc848f64`.
- Added the complete `node:test` RED contract for closed schemas, identity/path/secret validation, fixed dimensions, one-call/no-retry behavior, persist-before-normalize ordering, deterministic replay, Hero/Feature comparison, evidence separation, Design IR non-authority, prompt injection, and bounded claims.
- Kept `packages/design-understanding/src/visual-model-evaluation.ts` absent; Phase 04 production implementation remains exclusively owned by Plan 04-02.

## Task Commits

No commits were created. The user explicitly prohibited `git commit`; Task 1 also had no commit in the supplied continuation state.

## Files Created/Modified

- `.planning/phases/04/EXECUTION_BASELINE.json` - Previously completed Task 1 machine-readable execution baseline; not overwritten during this continuation.
- `.planning/phases/04/EXECUTION_BASELINE.md` - Previously completed Task 1 baseline explanation; not overwritten.
- `.planning/phases/04/FIXTURE_ENVIRONMENT_CHARACTERIZATION.md` - Previously completed fixture/environment characterization; not overwritten.
- `.planning/phases/04/MODEL_SELECTION.md` - Complete selected fresh-live configuration, exact model requirement, deterministic setting, claim boundary, and canonical prompt evidence without secrets.
- `packages/design-understanding/test/fixtures/visual-model-evaluation/fixture-index.json` - Provider-neutral Hero/Feature evidence index and target-region metadata without human truth fields.
- `packages/design-understanding/test/visual-model-evaluation.test.ts` - Complete RED contract suite with pre-import selection/fixture guards and exact module-missing sentinel.
- `.planning/phases/04/04-01-SUMMARY.md` - Non-halted Plan 01 execution record.

## Decisions Made

- The provider is `jdcloud-openai-compatible`, using the JoyBuilder general/pay-as-you-go API at `https://modelservice.jdcloud.com/v1`.
- The configured model remains exactly `GPT-5.6-sol`; the capability probe observation `gpt-5.6-sol-2026-07-09` is recorded inside provider-account evidence rather than introducing an undeclared strict selection field.
- Live execution must fail before normalization unless the provider response model id is exactly `gpt-5.6-sol-2026-07-09`.
- The credential contract records only environment-variable name `JDCLOUD_API_KEY`; the secret is user-owned and absent from repository artifacts.
- Fresh-live permits one call per fixture with no automatic retry, followed by immutable raw-response persistence/hash and replay as deterministic authority for the covered fixtures only.

## Verification Evidence

- Selection-record validator: passed with all required selected fields, approvals, fresh-live branch fields, and exact fixture identities.
- Prompt and fixture recomputation: all three supplied SHA-256 values matched exactly.
- Focused RED: failed only with `PHASE04_PRODUCTION_MODULE_MISSING`; no assertion, fixture identity, selection, schema, or secret failure occurred before the sentinel.
- Full package RED: 58 existing tests passed and exactly 1 expected Phase 04 module-missing test failed; archived evaluator diagnostic remained `623227b2dc332bdeb06957c8c97bece72e262d670dfb82961257d0f49b308a9f`.
- Handoff-ready check: passed without running handoff completion.
- `openspec validate evaluate-visual-model-against-multimodal-contract --strict`: passed.
- Secret scan and `git diff --check`: passed.
- Immutable baseline records and trees: preserved. `test.sh` was already untracked when this continuation began, remained untouched, and is outside the Task 3 authorized write set.

## Deviations from Plan

### Auto-fixed Issues

**1. [Rule 2 - Information Disclosure] Removed a secret-shaped literal from test source**
- **Found during:** Task 3 secret scan.
- **Issue:** The adversarial manifest test initially contained a literal matching the repository secret detector even though it was synthetic.
- **Fix:** Constructed the same attack value at runtime so secret-rejection coverage remains while repository text contains no secret-shaped token.
- **Files modified:** `packages/design-understanding/test/visual-model-evaluation.test.ts`.
- **Verification:** The exact Task 3 secret scan exits 0 and the RED suite still reaches only the module-missing sentinel.
- **Commit:** None; commits are prohibited.

**Total deviations:** 1 auto-fixed security-test fixture issue.

## Issues Encountered

- The optional broader baseline checker identified `test.sh` as newer than the original Task 1 baseline. It was present in the working tree before this continuation started, belongs to concurrent work, and was neither edited nor removed. The original baseline artifact was intentionally not rewritten.
- `.planning/STATE.md` and `.planning/ROADMAP.md` already contained unrelated uncommitted work and are outside the Task 3 authorized paths captured by the immutable baseline, so this continuation did not run state/roadmap mutation handlers.
- The shell name `status` is read-only in zsh; verification was rerun under bash using `exit_code`. This did not affect repository files or evidence outcomes.

## Known Stubs

None in the files created by this plan. The absent production module is the deliberate RED gate for Plan 04-02, not a placeholder implementation.

## Threat Flags

No new production threat surface was introduced. The test contract covers secret disclosure, evidence tampering, provider/model spoofing, prompt injection, unsafe paths, hidden retries, and model-to-Design-IR authority transfer.

## User Setup Required

No action is required to complete Plan 04-01. A later fresh-live plan requires the user-owned `JDCLOUD_API_KEY` environment variable; its value must not be written to repository files or logs.

## Next Phase Readiness

- Plan 04-02 can implement the provider-neutral `visual-model-evaluation.ts` module against the RED contract.
- Plans 04-03 and 04-04 must retain the fresh-live/replay covered-fixtures-only claim boundary and exact response-model requirement.
- No archive, handoff completion, baseline replacement, production multimodal, generated-output, mismatch-reduction, provider-superiority, or promotion claim is authorized.

## Self-Check: PASSED

- All Plan 01 evidence, selection, fixture-index, RED-test, and summary files exist.
- Exact prompt/Hero/Feature hashes were recomputed successfully.
- No task or metadata commit was expected or created.

---
*Phase: 04*
*Completed: 2026-10-10*
