## Context

Experiment 01 is now the first accepted token-backed end-to-end visual fidelity benchmark. The current repository already has a full workflow entrypoint, visual refinement contract projection, daily runner handoff, token-backed artifacts, and archived refinement changes. This change should convert that success into a regression guard before Experiment 02 is introduced.

The main implementation boundary should be `packages/delivery-runner`, because the baseline evaluator must orchestrate evidence that crosses source ingestion, Design IR, generated project output, environment, verification, deployment dry-run, and daily runner results. Lower-level packages should not import the visual refinement loop contract.

## Goals / Non-Goals

**Goals:**

- Provide a deterministic Experiment 01 regression baseline check.
- Make accepted baseline gates explicit and machine-readable.
- Reuse existing visual refinement evidence and daily runner outputs where possible.
- Prevent fallback artifacts, stale mixed artifacts, or secret-bearing evidence from being accepted.
- Preserve the next strategic handoff: after Experiment 01 passes, use Experiment 02 to challenge generalization.

**Non-Goals:**

- Do not further optimize Experiment 01 visual fidelity.
- Do not implement Experiment 02 in this change.
- Do not create a hosted dashboard or CI service.
- Do not rewrite the visual refinement loop contract.
- Do not hand-edit generated business page code to satisfy the baseline.

## Decisions

### Decision 1: Baseline evaluator lives above package stages

Place the regression baseline evaluator in `packages/delivery-runner` or an adjacent delivery-runner entrypoint because it consumes cross-stage evidence. This keeps package boundaries intact: source, IR, generator, environment, verification, and deployment packages produce evidence; delivery-runner evaluates the whole chain.

Alternative considered: put baseline logic in `verification-loop`. That would over-couple visual diff with source completeness, generation maintainability, daily runner decisions, and artifact safety.

### Decision 2: Check mode is read-only by default

The default command should evaluate existing artifacts and fail on regression. It should not refetch Figma, regenerate the site, update screenshots, or rewrite the baseline unless explicitly requested.

Alternative considered: always run the full workflow. That is useful for refresh mode, but it makes regression checks slower, token-dependent, and more likely to mutate accepted evidence accidentally.

### Decision 3: Baseline manifest is explicit and versioned

Use a machine-readable manifest that records accepted gates and artifact expectations. This avoids scattering baseline constants across scripts and makes baseline updates reviewable.

Alternative considered: encode all gates directly in code. That is simpler initially but makes intentional baseline changes harder to audit.

### Decision 4: Artifact safety is part of acceptance

Secret scanning and mixed-artifact checks should be part of baseline acceptance because the accepted evidence set includes source metadata, generated project output, screenshots, reports, and daily-runner evaluation.

Alternative considered: rely on manual review before commits. Manual review already helped during iteration, but a regression baseline should make unsafe evidence hard to accept accidentally.

### Decision 5: Experiment 02 handoff is informational, not implementation

Passing the baseline should print or record that the next recommended direction is Experiment 02 with a structurally different design. It should not create Experiment 02 artifacts automatically.

Alternative considered: auto-create the next change. That would mix regression verification with roadmap creation and make the check surprising.

## Risks / Trade-offs

- Baseline gates can become too rigid → provide an explicit update mode with rationale and old/new evidence.
- Versioned PNG and generated artifacts can increase repository weight → document which artifacts are accepted evidence versus local-only debug output.
- Read-only checks may pass stale artifacts → add consistency checks across source metadata, Design IR, reports, and daily runner evaluation.
- Secret scanning can create false positives → report sanitized paths and patterns, and allow future explicit exceptions only if justified.
- A passing Experiment 01 baseline may hide overfitting → keep the post-pass handoff focused on Experiment 02 generalization testing.

## Migration Plan

1. Add the baseline manifest and evaluator without changing existing workflow defaults.
2. Add tests that prove accepted evidence passes and common regression/fallback cases fail.
3. Add a project-local command or script entrypoint for local checks.
4. Document the baseline update process and artifact policy.
5. After validation, archive this change and create the Experiment 02 generalization requirement/change separately.
