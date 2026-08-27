# Experiment 01 Regression Baseline

Requirement ID: `REQ-EXP01-REGRESSION-BASELINE`

Proposed OpenSpec change id: `stabilize-experiment-01-regression-baseline`

Readiness: requirements-ready; promote to an OpenSpec change before implementation. Do not write business code from this requirement directly.

## Goal

Stabilize Experiment 01 as a repeatable regression benchmark before using Experiment 02 to challenge the current design-to-production pipeline.

Experiment 01 has reached a token-backed `stop-and-archive` visual refinement state. The next objective is not to keep chasing small visual improvements. The objective is to preserve the current quality floor so future changes to `source-adapters`, `design-understanding`, `project-generator`, `agent-environment`, `verification-loop`, `deployment-adapters`, or `delivery-runner` cannot silently break the hard-won baseline.

After this baseline is stable, the project should introduce Experiment 02 with a structurally different design to expose overfitting in the current pipeline.

## Current Evidence

The latest accepted Experiment 01 run provides these reference facts:

- Source mode is `figma-api`.
- Text coverage is `54` total, `54` mapped, `0` unmapped.
- Structure coverage is `6` discovered sections, `6` classified sections, `0` ambiguous sections.
- Asset coverage is `25` candidates, `25` referenced, `14` exported, `0` failed, `0` deferred, `13` generated assets, and `0` broken asset requests.
- Runtime verification passes build, browser render, and screenshot capture.
- Viewport is `1440 x 4083`.
- Visual diff status is `passed`.
- Mismatch ratio is `0.00924021008517702`, below the current `0.01` threshold.
- Daily runner decision is `stop-and-archive` with owner phase `polish-stop`.

This evidence proves the current pipeline can produce a sufficiently close and maintainable Experiment 01 website from token-backed Figma artifacts. It does not prove that future changes will preserve this behavior, and it does not prove that the pipeline generalizes to other designs.

## Problem Statement

Experiment 01 has become the first successful end-to-end visual fidelity benchmark, but it is still fragile as an engineering asset.

Without a dedicated regression baseline:

1. A future package change can degrade visual fidelity while still passing unit tests.
2. A workflow can accidentally use manual fallback source artifacts and still appear to run successfully.
3. A mismatch improvement can hide maintainability regression, such as excessive full-section image substitution.
4. Generated artifacts, screenshots, diffs, and Figma exports can pollute commits without clear policy.
5. Baseline updates can happen accidentally, making regressions look like accepted changes.
6. Experiment 02 can be introduced before there is a clear quality floor to compare against.

The project needs a lightweight, explicit golden benchmark that makes Experiment 01 safe to use as a regression guard.

## Strategic Positioning

This requirement is intentionally between Experiment 01 visual refinement and Experiment 02 generalization.

```text
Experiment 01 visual success
        |
        v
Regression baseline hardening
        |
        v
Experiment 02 challenges pipeline generality
        |
        v
Failure taxonomy and broader evaluation matrix
```

The baseline should protect against regression, not become a heavy dashboard or product platform.

## Desired Outcome

After implementation, the project should have a local, repeatable way to answer:

> Has the current codebase preserved the accepted Experiment 01 token-backed visual fidelity baseline?

The answer should be based on machine-readable evidence and clear gates, not manual inspection alone.

At minimum, the baseline should verify:

1. The source evidence is token-backed Figma API evidence, not manual fallback evidence.
2. The source, Design IR, generated project, environment, screenshot, diff, verification report, delivery report, and daily runner evaluation are fresh enough for the check being run.
3. Text coverage remains complete for the accepted source state.
4. Section and asset coverage do not regress below the accepted reference state without an explicit baseline update.
5. Build, browser render, screenshot capture, visual diff, and daily runner evaluation all pass.
6. Mismatch ratio remains below the accepted threshold.
7. The daily runner returns `stop-and-archive` or an explicitly accepted equivalent terminal decision.
8. Generated business code is produced by workflow/generator stages, not hand-edited as the acceptance path.
9. Artifacts are handled according to a clear commit/cache policy.

## Scope

### In Scope

- Define Experiment 01 as a golden regression benchmark for the current pipeline.
- Add or document a local regression command that evaluates existing or freshly generated Experiment 01 evidence.
- Make the command fail when Experiment 01 falls below the accepted baseline gates.
- Record baseline thresholds for source mode, text coverage, structure coverage, asset coverage, runtime status, visual diff, and daily runner decision.
- Distinguish required acceptance evidence from optional debugging evidence.
- Define an artifact policy for token-backed source artifacts, generated projects, screenshots, diffs, daily runner evaluations, and local-only files.
- Define a baseline update protocol for intentional changes to the Figma source, viewport, visual threshold, or generation strategy.
- Preserve the current visual refinement contract and daily runner as the basis for regression evaluation.
- Keep the solution project-local and executable from the repository without a hosted service.
- Leave room for Experiment 02 to reuse the same baseline concepts without forcing a generic benchmark platform too early.

### Out Of Scope

- Creating Experiment 02 itself.
- Designing a full cross-experiment dashboard.
- Building a hosted regression service or CI integration unless already available locally.
- Rewriting the visual refinement loop contract.
- Further optimizing Experiment 01 visual fidelity beyond the accepted threshold.
- Replacing the generated website with a full-page screenshot to improve visual diff.
- Automatically modifying business code in response to regression failures.
- Changing Figma OAuth, token management, or remote credential storage.

## Baseline Gates

### Source Completeness Gate

The regression baseline must fail when:

- `sourceMode` is not `figma-api`.
- Figma source metadata is missing.
- Source artifact hash or baseline hash is missing when expected.
- Provider export failures are present and not explicitly accepted.
- Manual fallback source artifacts are used for acceptance.

### Structure Coverage Gate

The regression baseline must fail when:

- Required Experiment 01 major sections are missing.
- Classified section count drops below the accepted baseline.
- Ambiguous section count increases without an accepted reason.
- Source-backed section node ids cannot be traced from Design IR evidence.

### Text And Typography Gate

The regression baseline must fail when:

- Source text total is unexpectedly lower than the accepted reference state.
- Mapped text count drops below total for the accepted source state.
- Unmapped text nodes appear without classification as semantic, duplicate, hidden, decorative, asset-rendered, or ambiguous.
- Typography evidence needed by downstream generation is silently removed.

### Asset Coverage Gate

The regression baseline must fail when:

- Asset candidates are no longer referenced when they were previously covered.
- Provider-exported assets fail without explicit accepted reasons.
- Broken asset requests appear in the generated project.
- The generated project falls back to placeholder assets for Figma-derived visuals.
- Asset-backed coverage increases in a way that violates maintainability guardrails, such as converting the whole page into a single screenshot.

### Runtime And Visual Gate

The regression baseline must fail when:

- Build fails.
- Browser render fails.
- Screenshot capture fails.
- Visual diff cannot run.
- Viewport no longer matches the accepted baseline unless a baseline update is requested.
- Mismatch ratio is above `0.01` unless an explicit new threshold is accepted.
- Review gate is active without human acceptance evidence.

### Daily Runner Gate

The regression baseline must fail when:

- Daily runner cannot produce machine-readable handoff output.
- Owner phase regresses to an earlier blocker unexpectedly.
- Decision is not `stop-and-archive` or an explicitly accepted terminal result.
- Recommended next step indicates unresolved source, structure, asset, text, runtime, or visual blockers.

## Artifact Policy

### Versioned Evidence Candidates

These artifacts may be versioned when they represent an accepted token-backed baseline:

- Figma source metadata with secrets redacted.
- Figma node tree snapshots needed for deterministic Design IR regression.
- Provider-exported source assets required by the generated project.
- Design IR snapshots used as golden regression evidence.
- Generated project files when they are the output of the workflow/generator, not hand edits.
- Verification report, delivery report, deploy dry-run report, and daily runner evaluation.
- Baseline screenshot, generated screenshot, and diff image when they are part of accepted visual evidence.

### Local-only Or Review-only Artifacts

These artifacts should not be committed unless explicitly promoted to accepted evidence:

- Failed no-token fallback runs.
- Local ad-hoc screenshots not produced by the workflow.
- Temporary preview logs.
- Debug-only diff experiments.
- Files containing local secrets, bearer tokens, API keys, or private authorization headers.
- Evidence with local-only absolute paths when the path itself is not already part of accepted project convention.

### Commit Safety Requirements

Before committing baseline artifacts, the workflow should verify:

- No Figma token or authorization header is present.
- Source mode is `figma-api` for acceptance evidence.
- The daily runner decision is compatible with the commit purpose.
- The artifact set is internally consistent, meaning Design IR, generated project, screenshot, diff, and reports come from the same workflow run.

## Baseline Update Protocol

A baseline update is allowed only when one of these is true:

1. The upstream Figma design intentionally changed.
2. The accepted viewport changed.
3. The visual threshold changed with an explicit rationale.
4. The generation strategy changed intentionally, such as moving content from asset-backed rendering to maintainable semantic components.
5. The verification algorithm changed and produces different but explainable diff results.

A baseline update must record:

- Why the baseline changed.
- Which artifacts changed.
- Old and new mismatch ratio.
- Old and new source artifact hash or baseline hash when available.
- Whether maintainability improved, regressed, or stayed equivalent.
- Whether the change should affect future Experiment 02+ baselines.

## Functional Requirements

### FR-001: Regression Baseline Command

Provide a project-local command or script that evaluates Experiment 01 against the accepted regression gates and exits non-zero on regression.

### FR-002: Token-backed Source Enforcement

The regression command must fail acceptance when the latest evidence uses manual fallback source artifacts instead of Figma API-backed source evidence.

### FR-003: Coverage Regression Checks

The regression command must compare structure, text, and asset coverage against accepted baseline expectations and report the first failing phase with supporting evidence paths.

### FR-004: Runtime And Visual Regression Checks

The regression command must verify build, browser render, screenshot capture, visual diff status, viewport, mismatch ratio, blockers, and review gate state.

### FR-005: Daily Runner Decision Check

The regression command must consume or invoke the daily runner evaluation and fail when the handoff no longer reaches the accepted terminal state.

### FR-006: Artifact Consistency Check

The regression command must detect inconsistent artifact sets when reports, Design IR, screenshots, or generated output appear to come from different runs.

### FR-007: Secret Redaction Check

The regression command must scan accepted evidence paths for common token and authorization patterns before artifacts are committed.

### FR-008: Baseline Manifest

Define a machine-readable baseline manifest for Experiment 01 that records accepted gates, artifact paths, hashes or timestamps where appropriate, viewport assumptions, and update notes.

### FR-009: Baseline Update Workflow

Document or provide an explicit update mode that refreshes the baseline only when the operator intentionally requests a baseline update.

### FR-010: Experiment 02 Readiness Handoff

After Experiment 01 baseline passes, provide a concise handoff explaining that the next recommended work is Experiment 02 with a structurally different design to test generalization.

## Acceptance Criteria

- AC-001: Running the Experiment 01 regression baseline command on accepted token-backed evidence succeeds.
- AC-002: Running the baseline command on manual fallback evidence fails with a source completeness error.
- AC-003: If text coverage regresses from `54/54/0` for the accepted source state, the command fails and reports the unmapped node ids or missing accounting evidence.
- AC-004: If structure or asset coverage drops below accepted baseline expectations, the command fails with the responsible phase and evidence paths.
- AC-005: If build, browser render, screenshot capture, or visual diff fails, the command fails without reporting visual acceptance.
- AC-006: If mismatch ratio rises above `0.01`, the command fails and reports the current ratio, threshold, screenshot path, baseline path, and diff path.
- AC-007: If daily runner output is not `stop-and-archive` or equivalent accepted terminal state, the command fails and reports owner phase and recommended next step.
- AC-008: If evidence artifacts contain token-like secrets, the command fails and reports only sanitized file paths or keys.
- AC-009: The baseline update path records why the baseline changed and does not silently overwrite accepted evidence.
- AC-010: The requirement does not introduce business-code changes, Experiment 02 implementation, or a hosted evaluation platform.

## Suggested Implementation Slices

### Slice 1: Baseline Manifest And Policy

Project boundary: likely `delivery-runner`, with documentation updates under `docs/` and OpenSpec specs.

- Define Experiment 01 baseline manifest shape.
- Record accepted gates and artifact expectations.
- Document artifact policy and baseline update protocol.
- Add fixtures or sample manifest data if the repository pattern supports it.

### Slice 2: Local Regression Evaluator

Project boundary: likely `delivery-runner`.

- Add a local evaluator that reads current Experiment 01 artifacts and baseline manifest.
- Reuse visual refinement daily runner evidence where possible.
- Return deterministic pass/fail output and non-zero exit on regression.
- Avoid re-fetching Figma unless explicitly requested.

### Slice 3: Secret And Artifact Consistency Checks

Project boundary: likely `delivery-runner`.

- Add checks for token-like secret patterns in accepted evidence files.
- Check that source metadata, Design IR, verification report, delivery report, and daily runner evaluation are from a consistent run.
- Report clear remediation steps for stale or mixed artifacts.

### Slice 4: Workflow Integration And Handoff

Project boundary: likely `delivery-runner`; may add top-level script entrypoint.

- Expose a simple command for local regression verification.
- Include the command in project docs.
- Print the Experiment 02 readiness handoff when Experiment 01 passes.
- Keep daily runner and regression baseline responsibilities distinct.

## Open Questions

1. Should accepted screenshot and diff PNG artifacts remain committed, or should the baseline manifest allow local regeneration from committed source artifacts?
2. Should the regression command run the full workflow by default, or only evaluate already-refreshed artifacts by default?
3. Should the baseline threshold remain exactly `0.01`, or should there be separate warning and failure thresholds?
4. Should generated project output be committed as baseline evidence, or regenerated during each verification run?
5. Should Experiment 02 reuse this baseline command shape immediately, or should Experiment 02 first run with looser exploratory evidence collection?

## Recommended Next Requirement After This

After this requirement is implemented and archived, create the next requirement for Experiment 02:

- Proposed requirement file: `docs/requirements/experiment-02-generalization-challenge.md`
- Proposed OpenSpec change id: `add-experiment-02-generalization-challenge`
- Goal: use a structurally different design to expose overfitting in source extraction, Design IR generation, asset handling, layout generation, typography, responsive assumptions, and verification gates.
