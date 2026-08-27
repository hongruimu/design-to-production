## Context

Experiment 01 is now a protected regression baseline with `npm run baseline:experiment-01`. Experiment 02 uses the Landwind community landing-page design to test the next level of capability: reusable component recognition and responsive behavior across desktop and mobile viewports. Experiment 03 can then introduce Synkra as the design-system and multi-page engineering challenge.

## Goals / Non-Goals

**Goals:**

- Register Landwind as a separate experiment with its own source, artifacts, generated project, and evaluation output.
- Reuse the existing delivery workflow instead of creating a parallel pipeline.
- Produce component-reuse expectations and desktop/mobile responsive evidence.
- Validate that the configured Figma URL, file key, and node id refer to the same source node.
- Produce enough evidence to identify which phase owns the first generalization failure.
- Keep Experiment 01 baseline passing throughout Experiment 02 work.
- Seed a failure taxonomy from observed Experiment 02 evidence.

**Non-Goals:**

- Do not optimize Experiment 02 to visual perfection in the first pass.
- Do not create a hosted dashboard or database-backed evaluation platform.
- Do not add automatic repair agents.
- Do not hand-edit generated business code as an acceptance path.
- Do not use Landwind's existing HTML, Tailwind, or framework implementation as generation input.
- Do not weaken Experiment 01 baseline gates.

## Decisions

### Decision 1: Use Landwind as the selected intermediate challenge

The selected source is Landwind because it retains a single-page delivery shape while adding enough repeated sections and responsive expectations to test abstractions beyond Simple Light. The Figma URL is authoritative; configured file key and node id must match it.

Alternative considered: jump directly to a dashboard or app shell. That combines component, layout-model, and application-shell failures too early and makes ownership harder to diagnose.

### Decision 2: Reuse delivery-runner as orchestration boundary

Experiment 02 should be orchestrated through `packages/delivery-runner`, matching Experiment 01. Stage-specific fixes should happen later in the responsible package only after real Experiment 02 evidence identifies the owner phase.

Alternative considered: copy Experiment 01 code and immediately specialize it. That would hide overfitting instead of revealing it.

### Decision 3: Isolate artifact roots

Experiment 02 must write to its own `examples/experiment-02-*/artifacts` and `examples/experiment-02-*/generated` roots. This prevents baseline pollution and keeps `npm run baseline:experiment-01` meaningful.

Alternative considered: reuse Experiment 01 artifact paths with a different source. That would make regressions hard to distinguish from new experiment evidence.

### Decision 4: Treat first failure as useful output

Experiment 02 should not require first-run mismatch below `0.01`. Instead, it should produce an owner phase, owner package, blocker reason, evidence paths, and recommended next step. Once failures are understood, later changes can decide whether to improve source extraction, Design IR, generator, assets, or verification.

Alternative considered: enforce Experiment 01's visual threshold immediately. That would likely block on visual polish before the system learns where generalization breaks.

### Decision 5: Keep comparison lightweight

A small JSON or Markdown comparison is enough for Experiment 01 versus Experiment 02. A dashboard should wait until more experiments exist.

Alternative considered: build a full evaluation matrix UI now. That is premature with only one accepted baseline and one new challenge.

### Decision 6: Separate exploratory execution from final acceptance

A selected source with a valid token may run while viewport confirmation or a mobile Figma baseline is still pending. These conditions block final acceptance, not source ingestion. The run must preserve the blockers in machine-readable evaluation evidence.

### Decision 7: Capture responsive evidence without changing verification-loop

The existing delivery workflow keeps the desktop Figma frame as its primary visual-diff baseline. The Experiment 02 runner captures additional configured viewport screenshots and horizontal-overflow metrics into a file-based responsive report owned by `delivery-runner`.

## Risks / Trade-offs

- Landwind may be too similar to Experiment 01 at the page-category level → focus acceptance on repeated component reuse and responsive behavior, not merely section presence.
- The public Landwind implementation could contaminate the experiment → prohibit it as generation input and use it only for optional human validation.
- First run may fail early in source completeness → record this as useful evidence rather than bypassing with fake artifacts.
- Pipeline changes may regress Experiment 01 → run `npm run baseline:experiment-01` before accepting slices.
- Cross-experiment comparison can sprawl → keep it file-based and minimal.
- Failure taxonomy can become speculative → only include categories backed by Experiment 02 artifacts.

## Migration Plan

1. Normalize Landwind source metadata and isolated paths.
2. Validate Figma URL, file key, and node id consistency.
3. Add desktop/mobile responsive evidence targets to the local workflow entrypoint.
4. Run with token-backed source when available and record the first owner phase.
5. Add minimal comparison and taxonomy evidence from the actual run.
6. Preserve Experiment 01 baseline verification as the acceptance guard.
