# Tasks: evaluate-visual-model-against-multimodal-contract

## Change Guardrails

- [ ] Confirm `HumanAuthoredVisualTruth` remains the truth source, `StructureDerivedSectionObservation` remains structure evidence, and visual-model observations remain a third sidecar evidence category; verify the ownership table is recorded in the phase characterization artifact.
- [ ] Confirm the selected project boundary is `design-understanding` and the authorized implementation write scope is `packages/design-understanding/**`; verify `git diff --name-only` contains no protected package path.
- [ ] Confirm `DesignIrV0`, `createDesignIrV0`, generator routing, generated projects, accepted screenshots, mismatch thresholds, and deployment behavior are outside scope; verify regression assertions cover the unchanged default IR path.
- [ ] Add negative tests for credentials in manifests, provider-coupled semantic fields, unknown dimensions, fixture/response identity drift, malformed provider responses, and model-to-IR authority transfer.
- [ ] Record that model/provider effectiveness, prompt sensitivity, responsive inference, cross-design generalization, cost acceptability, and default Design IR merge policy remain `unclassified`; verify each has an explicit blocking or defer rule.
- [ ] Classify the Visual Diff Hard Gate as `not-applicable` because generated page output cannot change; verify completion evidence contains no visual-fidelity or mismatch-improvement claim.
- [ ] Require fresh completion evidence for the exact selected provider/model/prompt/fixture identities; verify replay-only evidence is never reported as a fresh live run.

## Generator Capability Work Mode

- [ ] Record `not-applicable` for generator capability work mode because no `packages/project-generator/**`, promotion-readiness, baseline-sync, or generator probe work is authorized.
- [ ] Record why `implementation-iteration`, `promotion-readiness`, `baseline-sync`, and `discovery-probe` are excluded; verify the rationale appears in phase context and verification evidence.
- [ ] Record allowed actions, forbidden actions, evidence gates, allowed claims, forbidden claims, output-affecting status, Visual Diff Hard Gate status, and stop/split conditions; verify they match `proposal.md` and `design.md`.
- [ ] Verify implementation completion is not collapsed into production multimodal readiness, Design IR integration, generator promotion, accepted baseline replacement, or stable mismatch reduction.
- [ ] Stop and split the change before implementation if generated output, accepted baselines, default Design IR authority, multiple providers, or another project write scope becomes necessary.

## Issue Analysis Governance

- [ ] Create or update the phase issue-analysis artifact with the initial `Evidence Gap + Architecture Decision Gap`, affected evidence/integration gates, observed evidence, adversarial objections, decision, allowed claims, and forbidden claims.
- [ ] Classify provider access or credential absence as `External Constraint` rather than an implementation success or failure; verify the exact user-only command or blocked evidence state is recorded without secret values.
- [ ] Classify live/replay divergence, malformed structured output, observation-schema mismatch, or default-IR drift before proposing fixes; verify each non-trivial finding uses the project issue-analysis block.
- [ ] Route durable behavior changes to OpenSpec, execution evidence to GSD, architecture authority decisions to architecture docs, and only stable structural enforcement to Agent Fabric; verify no owner is silently substituted.

## Decision Governance

- [ ] Verify `proposal.md#decision-context` records generator governance as not applicable and identifies upstream multimodal evidence as the problem-space category.
- [ ] Preserve high-impact `unclassified` findings as blockers for production integration or broad superiority claims; verify no task converts them into assumptions.
- [ ] Evaluate experiment implementation success separately from any later provider selection, Design IR merge policy, production readiness, or generator capability decision.
- [ ] Confirm the selected model configuration is an experiment-specific decision and not a universal prerequisite for future providers or models.

## Characterize

- [ ] Read `docs/architecture/design-understanding.md`, `docs/architecture/design-ir.md`, `docs/architecture/source-adapters.md`, the archived Phase 02 artifacts, the main multimodal evaluation spec, and current package APIs; verify exact paths are listed in the phase characterization artifact.
- [ ] Recompute and record the Hero and Feature fixture screenshot, structure, and fixture identities; verify they match the archived contract before any provider call or replay.
- [ ] Record the current focused and full-package test baselines plus the stable archived evaluator report hash; verify commands, timestamps, and results are captured before implementation.
- [ ] Inventory available provider access without recording secrets: provider, candidate model, structured-output support, image-input support, credential environment variable names, expected usage metadata, and network constraints; verify unavailable items are marked explicitly.
- [ ] Record the current exported multimodal APIs and default Design IR serialization behavior; verify an observable compatibility baseline exists for later comparison.
- [ ] Define experiment-scoped artifact locations for run manifests, raw recorded responses, normalized observations, benchmark reports, and phase evidence; verify none target accepted generator baseline paths.

## Select

- [ ] Select exactly one provider/model configuration and one prompt version after confirming image input, structured output, response persistence, and credential availability; verify a model-selection record includes rationale and evidence.
- [ ] Record at least two rejected alternatives, including immediate Design IR integration and a multi-provider bakeoff; verify trade-offs cite scope, evidence quality, cost, and architecture impact.
- [ ] Confirm the smallest safe fixture set remains the governed Hero positive and Feature negative control; verify no additional fixture is required for the initial contract slice.
- [ ] Define minimum live evidence as one traceable selected-model run per governed fixture when credentials are available and minimum deterministic evidence as replay for both recorded responses; verify the distinction is explicit.
- [ ] Confirm stop/split conditions for missing credentials without recorded evidence, unsupported structured output, response persistence failure, fixture drift, provider-semantic leakage, cross-project edits, default Design IR changes, or generated-output changes.

## Contract

- [ ] Add RED tests for `VisualModelRunManifestV0`, including live/replay modes, exact fixture/evidence identity, provider/model/prompt/schema identity, claim boundary, credential rejection, and non-secret execution metadata.
- [ ] Add RED tests for `VisualModelObservationV0`, including fixed dimension order, supported/missing/ambiguous/unsupported states, confidence, provenance, unknown-dimension rejection, and provider-coupled semantic rejection.
- [ ] Add RED tests for injected adapter execution states: success, `credentials-unavailable`, provider failure, malformed response, unsupported structured output, and fixture-evidence failure.
- [ ] Add RED tests for immutable recorded-response references, hash mismatch failure, credential-free replay, repeated replay byte identity, and explicit live-versus-replay reporting.
- [ ] Add RED tests for Hero and Feature benchmark comparison, Hero overclassification detection, unsupported model claims, unresolved ambiguity, latency, usage/cost metadata, and bounded claim output.
- [ ] Add RED compatibility tests proving live execution, replay, and omission preserve existing structure observations, `DesignIrV0`, `createDesignIrV0`, and downstream generator input serialization.
- [ ] Finalize additive public API names and schemas for manifest validation, observation validation, adapter execution, replay, benchmark evaluation, and stable serialization; verify they are documented in `design.md` or a phase contract artifact before GREEN implementation.
- [ ] Run `openspec validate evaluate-visual-model-against-multimodal-contract --strict`; resolve only change-local failures before implementation planning proceeds.

## Implementation

- [ ] Implement versioned run-manifest, observation, response-reference, execution-result, and benchmark-report types plus strict validators in a focused module under `packages/design-understanding/src/`.
- [ ] Implement deterministic normalization from validated visual-model observations into the existing fixed multimodal comparison dimensions without mutating structure observations or human-authored truth.
- [ ] Refactor or reuse comparison internals only behind compatibility tests so existing `evaluateMultimodalDesignUnderstanding` outputs and serialization remain unchanged.
- [ ] Implement the injected `VisualModelAdapter` boundary and exactly one selected provider adapter; verify provider-specific request/response fields do not appear in semantic contracts.
- [ ] Implement credential-gated live execution with pre-call manifest validation, exact screenshot/fixture identity checks, latency measurement, response identity capture, optional usage/cost capture, and explicit non-success states.
- [ ] Implement immutable recorded-response replay with hash verification, no network/credential dependency, shared normalization, and deterministic report serialization.
- [ ] Implement Hero and Feature experiment fixtures for the selected provider response format, including exact run manifests, recorded responses, normalized observations, and expected benchmark outcomes.
- [ ] Add only additive exports from `packages/design-understanding/src/index.ts`; verify no existing export is removed or retyped incompatibly.
- [ ] Update `docs/architecture/design-understanding.md` with the live/replay experiment boundary, credential ownership, provider isolation, and bounded evidence semantics.
- [ ] Update `docs/architecture/design-ir.md` only as needed to reaffirm that visual-model observations remain non-authoritative sidecar evidence requiring a separate future integration change.
- [ ] Keep proposal, design, delta spec, and tasks synchronized with implementation discoveries; verify material scope changes route through OpenSpec before code continues.

## Verification

- [ ] Run the focused visual-model contract, validation, runner, replay, benchmark, failure-path, and compatibility tests; capture command, timestamp, passed/failed count, and artifact paths in phase verification.
- [ ] Run the full `packages/design-understanding` test suite and record total passing tests; do not fix unrelated failures without issue classification and scope approval.
- [ ] Execute the selected live provider/model run for Hero and Feature when credentials and network are available; record manifests, commands, timestamps, model/prompt identities, response hashes, latency, usage/cost metadata, and results without recording secrets.
- [ ] If the live command requires user credentials or external network access unavailable to the agent, stop at the evidence checkpoint and provide the exact user command; do not claim fresh live evidence until returned artifacts validate.
- [ ] Replay both immutable recorded responses without credentials or network and verify repeated runs produce byte-identical normalized observations and benchmark reports.
- [ ] Verify the Feature negative control rejects Hero-overclassification and the Hero fixture reports dimension-level correct additions, omissions, incorrect claims, unsupported claims, and ambiguity.
- [ ] Verify malformed response, missing credentials, provider failure, fixture drift, response hash drift, unknown dimensions, credential leakage, and provider-semantic leakage all produce explicit non-success results.
- [ ] Compare default Design IR and existing archived evaluator outputs before and after the experiment; record exact commands and byte/hash comparisons proving compatibility.
- [ ] Run repository secret-pattern checks over new manifests, fixtures, responses, reports, and phase evidence; record the command and zero-secret result without printing environment values.
- [ ] Run `openspec validate evaluate-visual-model-against-multimodal-contract --strict`, `agent-fabric doctor --target .`, `agent-fabric generate --target . --runtime all --check`, and `git diff --check`; capture all outputs.
- [ ] Run a protected-path check proving no unauthorized package, generated output, accepted baseline, screenshot threshold, or deployment artifact changed.
- [ ] Record a phase verification report that distinguishes implementation evidence, fresh live evidence, replay evidence, unavailable evidence, allowed claims, and forbidden claims.
- [ ] Record Visual Diff Hard Gate as `not-applicable` with the non-output rationale; do not use tests, OpenSpec, Agent Fabric, or replay reports to claim generated visual improvement.

## Architecture Drift Check

- [ ] Confirm implementation matches `docs/architecture/design-understanding.md` and `docs/architecture/design-ir.md`, or update those docs before completion.
- [ ] Confirm the `design-understanding` project boundary and required reads still match `agent-workflow/agents.json`; regenerate all runtimes only if the registry changes.
- [ ] Confirm the main OpenSpec capability, delta spec, docs, public APIs, fixtures, recorded responses, phase evidence, and claim boundaries describe one consistent live/replay model.
- [ ] Confirm model observations remain sidecar-only and neither default Design IR nor generator inputs consume them; record exact compatibility evidence.
- [ ] Confirm no accepted generator baseline, generated project, visual threshold, deployment artifact, or Visual Diff evidence changed; record `not-applicable + reason` for each skipped output gate.
- [ ] Confirm provider-specific transport drift is isolated behind the selected adapter and no provider field becomes semantic authority.
- [ ] Confirm all skipped or blocked checks state a reason, owner, exact next command, and effect on allowed/forbidden completion claims.
