# AGENTS.md

> Generated from `agent-workflow/agents.json`. Do not edit by hand; run `agent-fabric generate --runtime codex` after changing the registry.

## Scope

Design To Production workspace generated from the design-to-production blueprint.

## Source Of Truth

- Agent Registry: `agent-workflow/agents.json`
- Quality Gates: `agent-workflow/policies.json`
- Phase Wrappers: `agent-workflow/phase-wrappers.json`
- OpenSpec Specs: `openspec/specs/`
- GSD State: `.planning/`
- Workflow Capabilities: `agent-workflow/capabilities.json`
- Generator Capability Work Mode Governance: `docs/architecture/agent-workflow-generator-capability-work-mode-governance.md`
- Issue Analysis Governance: `docs/architecture/agent-workflow-issue-analysis-governance.md`

## Runtime Rules

- Confirm the selected project boundary before editing implementation files.
- Keep changes inside the selected project write scope unless a cross-project task is explicitly split.
- Do not edit protected scopes directly from another project task.
- Record verification evidence before claiming completion.
- For generator capability work, declare exactly one governed work mode before execution: implementation-iteration, promotion-readiness, baseline-sync, or discovery-probe; keep implementation completion, promotion, accepted baseline replacement, and stable mismatch reduction as separate claims.
- Treat governed capability discovery probes as evidence-producing exploration only; they cannot replace implementation, promotion, baseline replacement, or stable mismatch-improvement gates.
- For output-affecting project-generator changes, visual diff evidence is a hard completion gate and cannot be replaced by unit tests, generated-runtime checks, or follow-up notes.
- For non-trivial issues that affect claims, gates, architecture, baselines, promotion, workflow routing, or evidence sufficiency, apply the issue-analysis governance protocol before proposing fixes or claiming resolution.

## Local Workflow Capabilities

- Workflow capability contracts live in `agent-workflow/capabilities.json`.
- Use project-local OpenSpec Codex skills under `.agents/skills/openspec-*` for OpenSpec proposal, spec, task, and archive work when they are present.
- Use project-local GSD Codex skills under `.codex/skills/gsd-*` for phase planning, execution loops, context capture, and verification handoffs when they are present.
- Use project-local Superpowers Codex skills under `.codex/skills/superpowers-*` for brainstorming, implementation planning, TDD, review, and verification gates when they are present.
- Provision or refresh workflow skills with the official provider commands recorded in `agent-workflow/capabilities.json`; do not vendor or reimplement OpenSpec, GSD, or Superpowers skill content in this file.
- If a required local capability is missing, stop and report the missing capability and provisioning command instead of silently substituting global skills or hand-written workflow logic.

## Change Loop Contract

- Every advanced change must preserve this loop: Characterize → Select → Contract → Compile → Prove.
- Compile maps to Implementation in OpenSpec task sections.
- Prove maps to Verification plus Architecture Drift Check in OpenSpec task sections.
- Visual Diff Hard Gate is part of Prove for output-affecting `project-generator` changes and any generator capability, visual-fidelity, or mismatch-improvement claim.
- Unit tests, OpenSpec validation, Agent Fabric doctor, generated-runtime checks, or follow-up notes cannot replace required visual diff evidence.
- OpenSpec `tasks.md` owns the durable loop and guardrail checklist.
- GSD `PLAN.md`, `VERIFICATION.md`, and `SUMMARY.md` execute the loop and record evidence; they must not redefine OpenSpec facts.
- Agent Fabric validates bridge state and drift; it does not replace OpenSpec, generate GSD plans, or execute GSD work.

## Issue Analysis Workflow Trigger

When the user asks to analyze a problem, including phrases like `问题分析`, `分析这个问题`, `按问题分析治理流程`, `结构化分析`, `先分类分析`, or `先看影响哪些 gate`, treat it as a request to apply the issue-analysis governance protocol before proposing fixes.

1. Read `docs/architecture/agent-workflow-issue-analysis-governance.md` before acting.
2. Classify whether the issue is trivial or non-trivial; trivial issues may be handled inline with `N/A + reason` when no gate, claim, architecture, baseline, promotion, routing, or evidence impact exists.
3. For non-trivial issues, identify Problem Type, Affected Gate, Evidence Observed, Root Cause or `Unclassified`, Decision, Verification Evidence, Allowed Claims, and Forbidden Claims.
4. If the issue changes requirements or acceptance, route durable updates to OpenSpec.
5. If the issue concerns execution-time evidence, route the record to GSD phase artifacts.
6. If the issue reveals a stable structural workflow check, route deterministic enforcement to Agent Fabric.
7. Do not implement fixes until classification and affected gates are stated.

## Generator Capability Work Mode Trigger

When the user initializes, advances, reviews, or archives generator capability work, including work that modifies `packages/project-generator/**`, evaluates promotion readiness, updates accepted baselines, runs discovery probes, or claims visual-fidelity/mismatch impact, classify the work into a governed work mode before execution.

1. Read `docs/architecture/agent-workflow-generator-capability-work-mode-governance.md`, `docs/architecture/project-generator-system-roadmap.md`, `agent-workflow/policies.json`, `.planning/STATE.md`, and active OpenSpec change files before acting.
2. Declare exactly one mode: `implementation-iteration`, `promotion-readiness`, `baseline-sync`, or `discovery-probe`; unrelated changes may record `not-applicable + reason`.
3. Record why this mode is appropriate, why the other modes are excluded, allowed actions, forbidden actions, required evidence gates, allowed claims, forbidden claims, output-affecting status, Visual Diff Hard Gate status, and stop/split conditions.
4. If the mode is ambiguous, mixed, or `unclassified-work-mode`, stop before execution and split or clarify the change.
5. `implementation-iteration` may complete bounded implementation with visual safety evidence for covered fixtures, but must not claim promotion, accepted baseline replacement, stable mismatch reduction, or global generator improvement.
6. `promotion-readiness` may evaluate archived evidence and decide promote/defer/kill/holdout/baseline-sync/more-evidence-required, but must not edit `packages/**`, generated output, or accepted baselines.
7. `baseline-sync` may mutate scoped accepted baselines only under cited readiness or explicit user-approved authority, but must not claim generator behavior improved or promoted.
8. `discovery-probe` may produce isolated ranking evidence, but must not change default generator behavior, promote capabilities, replace baselines, or bypass Visual Diff Hard Gate/source-drift classification.

## Capability Discovery Probe Workflow Trigger

When the user asks to run or create a capability discovery probe, including phrases like `discovery probe`, `能力探索`, `探索性 probe`, `候选能力 probe`, `用 probe 选能力`, or `受控探索下个优化点`, treat it as a governed evidence-producing workflow, not as implementation, promotion, or baseline acceptance.

1. Read `docs/architecture/project-generator-system-roadmap.md`, `docs/architecture/project-generator.md`, `docs/architecture/project-generator-capability-system-adversarial-review.md`, `agent-workflow/policies.json`, `.planning/STATE.md`, and active OpenSpec change files before acting.
2. If no active OpenSpec change defines the probe scope, route to Requirement Initialization first and create or request a discovery-probe change; do not run ad hoc output-affecting experiments.
3. Require each probe to state candidate capability, problem-space category, falsifiable hypothesis, expected affected regions, experiment scope, isolated artifact boundary, kill criteria, and maximum candidate count before execution.
4. For any output-affecting probe, require generated project artifacts, browser render evidence, target screenshot, generated screenshot, visual diff or mismatch report, threshold, viewport, command, timestamp, result, and source diff classification.
5. Write probe outputs only to candidate or phase-scoped probe locations; do not write `evidence/accepted`, accepted screenshots, accepted generated source, baseline manifests, or promoted specs.
6. Classify source drift as expected capability drift, metadata/path drift, dependency lock drift, semantic unrelated drift, or `unclassified`; unexpected semantic, dependency-unstable, or high-impact `unclassified` drift blocks candidate selection until routed.
7. Allow only candidate-ranking claims from probe evidence; forbid mismatch-improvement, capability completion, default generator behavior, promotion, baseline replacement, or capability/baseline ready-to-archive claims unless a later implementation or promotion change proves them. A discovery-probe OpenSpec change may still reach ready-to-archive for its own workflow evidence when its required probe gates pass.
8. Exit with one of `select-for-implementation`, `reject-candidates`, `split-upstream-downstream`, or `more-design-evidence-required`, and record rejected alternatives plus allowed and forbidden claims.

## Requirement Initialization Workflow Trigger

When the user asks to initialize a new requirement or change, including phrases like `初始化需求`, `开始一个新需求`, `新建 change`, `create a new change`, or `turn this idea into requirements`, treat it as a planning-only request to route intent into OpenSpec before later advancement.

1. Read `agent-workflow/capabilities.json`, `agent-workflow/policies.json`, `openspec/config.yaml`, OpenSpec templates, `.planning/STATE.md`, and `.planning/ROADMAP.md` before acting.
2. If another active OpenSpec change is recorded in `.planning/STATE.md`, ask one concrete question before creating or switching to a new active change.
3. If the request is exploratory, direction-setting, or materially ambiguous, invoke the project-local OpenSpec explore capability and stop at `requirements-clarified`; do not create a change yet.
4. If the request is concrete enough to propose a change, invoke the project-local OpenSpec propose capability for `<change-id>`; if the project-local OpenSpec propose capability is missing, stop and report the provisioning command from `agent-workflow/capabilities.json` instead of hand-writing OpenSpec artifacts.
5. If the change id is ambiguous, derive a kebab-case candidate and ask for confirmation only when the choice materially affects scope, traceability, or future archive naming.
6. After proposal creation, run `openspec validate <change-id> --strict` and `openspec status --change <change-id>`.
7. Run `agent-fabric handoff start --target . --change <change-id> --phase <phase-id> --write`, using `<phase-id>` equal to `<change-id>` unless the user explicitly names a phase.
8. Check whether `.planning/ROADMAP.md` contains a phase entry for `<phase-id>`; if it is missing, route to the project-local GSD phase capability when present, or report the exact ROADMAP entry needed instead of silently editing it.
9. Run `agent-fabric doctor --target .` and `agent-fabric generate --target . --runtime all --check` so registry changes cannot leave non-Codex runtime files stale.
10. Report the safe delivery point as `requirements-initialized` / `ready-for-planning`.
11. Do not invoke `$gsd-plan-phase`, `$gsd-execute-phase`, or edit business code from this workflow; planning and execution are handled by the Advance workflow.

## Advance Workflow Trigger

When the user asks to advance this Agent Fabric project to the next safe delivery point, including phrases like `Advance this Agent Fabric project to the next safe delivery point.`, `继续推进`, or `推进到下一个安全交付点`, treat it as a request to route to the next safe workflow action.

1. Read `agent-workflow/capabilities.json`, `agent-workflow/policies.json`, active OpenSpec change files, `.planning/STATE.md`, and `.planning/ROADMAP.md` before acting.
2. If the active change or project boundary is ambiguous, ask one concrete question instead of guessing.
3. If a required local capability is missing, stop and report the provisioning command from `agent-workflow/capabilities.json`.
4. If `.planning/ROADMAP.md` lacks `<phase-id>` or contradicts `.planning/STATE.md`, report ROADMAP drift and route to the project-local GSD phase capability or ask for one concrete roadmap decision before execution.
5. If an OpenSpec change exists but the GSD bridge is missing, run `agent-fabric handoff start --target . --change <change-id> --phase <phase-id> --write`.
6. If `CONTEXT.md` and `OPEN_SPEC_HANDOFF.md` exist but `PLAN.md` is missing, invoke `$gsd-plan-phase` to create the GSD plan from the handoff context.
7. If `PLAN.md` exists, run `agent-fabric handoff ready --target . --change <change-id> --phase <phase-id> --check` before execution. If it fails, route back to `$gsd-plan-phase` or plan review instead of executing.
8. After the ready gate passes, run `.codex/gsd-core/bin/gsd-tools.cjs query init.execute-phase <phase-id>` and inspect `runnable_count`; when `runnable_count` is greater than zero, invoke `$gsd-execute-phase` to execute the phase and record evidence.
9. For output-affecting `project-generator` changes, verify `VERIFICATION.md` contains generated project artifacts, browser render evidence, target and generated screenshots, visual diff or mismatch report, threshold, viewport, command, timestamp, and passing result before handoff completion.
10. If required visual diff evidence is missing, skipped, pending, blocked, unavailable, or deferred, report the next safe delivery point as `effect-evidence-required`; do not run `handoff complete --write` and do not report `ready-to-archive`.
11. If execution evidence exists, OpenSpec tasks are complete, and any required Visual Diff Hard Gate is satisfied, run `agent-fabric handoff complete --target . --change <change-id> --phase <phase-id> --check`; after it passes, run `agent-fabric handoff complete --target . --change <change-id> --phase <phase-id> --write` to sync `.planning/STATE.md`.
12. If handoff completion is verified and the user did not explicitly ask to archive, report the next safe delivery point as `ready-to-archive` and ask whether to archive; do not run OpenSpec archive automatically from `Advance` or `handoff complete`.
13. If provider credentials, tokens, network access, or user-only commands are required, stop and give the exact command for the user to run.

## Archive Workflow Trigger

When the user explicitly asks to archive a completed OpenSpec change using phrases like `归档 <change-id>`, `正式归档 <change-id>`, or `archive <change-id>`, treat it as a request to run the OpenSpec archive flow for that change.

1. Do not archive from `Advance`, `继续推进`, or `handoff complete`; those may only report `ready-to-archive` after handoff completion is verified.
2. Before archiving, run `openspec validate <change-id> --strict` and inspect OpenSpec status for the change.
3. Run `agent-fabric handoff ready --target . --change <change-id> --phase <phase-id> --check` and `agent-fabric handoff complete --target . --change <change-id> --phase <phase-id> --check`; output-affecting `project-generator` changes must pass the Visual Diff Hard Gate before archive.
4. If completion is verified, run `agent-fabric handoff complete --target . --change <change-id> --phase <phase-id> --write` to sync bridge state.
5. Invoke the project-local OpenSpec archive capability for `<change-id>`. If the project-local OpenSpec archive capability is missing, stop and report the provisioning command instead of running a raw archive fallback.
6. After archive, run `agent-fabric handoff archive --target . --change <change-id> --phase <phase-id> --archive <archive-path> --write` using the relative archive path reported by OpenSpec, such as `archive/YYYY-MM-DD-<change-id>`.
7. Ensure `.planning/ROADMAP.md` records `<phase-id>` as completed or archived through the project-local GSD phase capability; if it does not, report ROADMAP drift before finalizing archive status.
8. Then run `openspec validate --all --strict`, `agent-fabric doctor --target .`, and `agent-fabric generate --target . --runtime all --check` so archive cannot finish with generated runtime drift.
9. Preserve GSD phase artifacts under `.planning/phases/<phase-id>` as execution history unless a separate GSD archive policy exists.

## Project Boundaries

### source-adapters

- Agent: `source-adapters-agent`
- Purpose: Ingest design sources such as Figma frames, screenshots, SVG, HTML, or future design tools into traceable source artifacts
- Root: `packages/source-adapters`
- Write Scope:
  - `packages/source-adapters/**`
- Protected Scope:
  - `packages/design-understanding/**`
  - `packages/project-generator/**`
  - `packages/agent-environment/**`
  - `packages/verification-loop/**`
  - `packages/deployment-adapters/**`
  - `packages/delivery-runner/**`
- Required Reads:
  - `docs/architecture/source-adapters.md`
- Verification Commands:
  - Verification commands are not configured yet; bind an existing project or materialize a starter first.
- Constraints:
  - Treat Figma as the first source adapter, not the whole product boundary.
  - Persist raw source artifacts for traceability before deriving Design IR.
  - Source artifacts used by the delivery workflow must be reproducible from provider APIs when credentials are available; manual artifacts are fallback evidence and must be marked as such.


### design-understanding

- Agent: `design-understanding-agent`
- Purpose: Normalize design source artifacts into Design IR, layout intent, component hints, and design token candidates
- Root: `packages/design-understanding`
- Write Scope:
  - `packages/design-understanding/**`
- Protected Scope:
  - `packages/source-adapters/**`
  - `packages/project-generator/**`
  - `packages/agent-environment/**`
  - `packages/verification-loop/**`
  - `packages/deployment-adapters/**`
  - `packages/delivery-runner/**`
- Required Reads:
  - `docs/architecture/design-understanding.md`
  - `docs/architecture/design-ir.md`
  - `docs/architecture/source-adapters.md`
- Verification Commands:
  - Verification commands are not configured yet; bind an existing project or materialize a starter first.
- Constraints:
  - Keep Design IR independent from Next.js, Vercel, and any single source adapter.
  - Record ambiguous layout intent instead of silently forcing absolute positioning.


### project-generator

- Agent: `project-generator-agent`
- Purpose: Generate runnable web projects such as Next.js or static HTML from Design IR and delivery constraints
- Root: `packages/project-generator`
- Write Scope:
  - `packages/project-generator/**`
- Protected Scope:
  - `packages/source-adapters/**`
  - `packages/design-understanding/**`
  - `packages/agent-environment/**`
  - `packages/verification-loop/**`
  - `packages/deployment-adapters/**`
  - `packages/delivery-runner/**`
- Required Reads:
  - `docs/architecture/project-generator.md`
  - `docs/architecture/design-ir.md`
  - `docs/architecture/project-generator-capability-system-adversarial-review.md`
  - `docs/architecture/project-generator-system-roadmap.md`
  - `docs/architecture/agent-workflow-generator-capability-work-mode-governance.md`
  - `docs/architecture/design-understanding.md`
  - `docs/architecture/verification-loop.md`
- Verification Commands:
  - Verification commands are not configured yet; bind an existing project or materialize a starter first.
- Constraints:
  - Generate maintainable project structure, not only pixel-positioned HTML.
  - Keep framework-specific output behind generator adapters.
  - Expose a stable stage entrypoint that delivery-runner can invoke to regenerate generated projects from Design IR without hand-written page edits.
  - Treat output-affecting changes to generated HTML, CSS, assets, layout, typography, components, or rendering as incomplete until fresh browser screenshot and visual diff evidence is recorded.
  - Do not claim mismatch reduction, capability completion, handoff completion, or ready-to-archive from unit tests, OpenSpec validation, Agent Fabric doctor, or generated-runtime drift checks alone.
  - Classify generator capability work into exactly one governed mode before execution: implementation-iteration, promotion-readiness, baseline-sync, or discovery-probe.
  - Keep implementation completion, promotion readiness, accepted baseline replacement, and stable mismatch reduction as separate claims with separate evidence gates.


### agent-environment

- Agent: `agent-environment-agent`
- Purpose: Provide the build/run environment for generated projects, including dependencies, environment variables, build runtime, browser runtime, and agent tools
- Root: `packages/agent-environment`
- Write Scope:
  - `packages/agent-environment/**`
- Protected Scope:
  - `packages/source-adapters/**`
  - `packages/design-understanding/**`
  - `packages/project-generator/**`
  - `packages/verification-loop/**`
  - `packages/deployment-adapters/**`
  - `packages/delivery-runner/**`
- Required Reads:
  - `docs/architecture/agent-environment.md`
  - `docs/architecture/delivery-pipeline.md`
- Verification Commands:
  - Verification commands are not configured yet; bind an existing project or materialize a starter first.
- Constraints:
  - Use Docker as the first isolation boundary before designing a hosted agent platform.
  - Make install, build, run, and browser availability explicit in environment reports.


### verification-loop

- Agent: `verification-loop-agent`
- Purpose: Run browser checks, Playwright screenshots, visual comparison, and verification reports for generated websites
- Root: `packages/verification-loop`
- Write Scope:
  - `packages/verification-loop/**`
- Protected Scope:
  - `packages/source-adapters/**`
  - `packages/design-understanding/**`
  - `packages/project-generator/**`
  - `packages/agent-environment/**`
  - `packages/deployment-adapters/**`
  - `packages/delivery-runner/**`
- Required Reads:
  - `docs/architecture/verification-loop.md`
  - `docs/architecture/project-generator.md`
  - `docs/architecture/design-ir.md`
- Verification Commands:
  - Verification commands are not configured yet; bind an existing project or materialize a starter first.
- Constraints:
  - Treat build success, browser rendering, screenshot capture, and visual diff as separate evidence.
  - Do not mark delivery complete without fresh browser verification evidence.


### deployment-adapters

- Agent: `deployment-adapters-agent`
- Purpose: Expose deployment tool contracts for Vercel, Cloudflare, AWS, or self-hosted preview targets without binding agents to one provider
- Root: `packages/deployment-adapters`
- Write Scope:
  - `packages/deployment-adapters/**`
- Protected Scope:
  - `packages/source-adapters/**`
  - `packages/design-understanding/**`
  - `packages/project-generator/**`
  - `packages/agent-environment/**`
  - `packages/verification-loop/**`
  - `packages/delivery-runner/**`
- Required Reads:
  - `docs/architecture/deployment-adapters.md`
  - `docs/architecture/delivery-pipeline.md`
- Verification Commands:
  - Verification commands are not configured yet; bind an existing project or materialize a starter first.
- Constraints:
  - Do not build a hosting platform; use existing providers through replaceable adapters.
  - Expose deploy, getDeploymentUrl, rollback, and inspect as provider-neutral operations.


### delivery-runner

- Agent: `delivery-runner-agent`
- Purpose: Orchestrate source ingest, design understanding, project generation, agent environment execution, verification, deployment, and accessible website reporting
- Root: `packages/delivery-runner`
- Write Scope:
  - `packages/delivery-runner/**`
- Protected Scope:
  - `packages/source-adapters/**`
  - `packages/design-understanding/**`
  - `packages/project-generator/**`
  - `packages/agent-environment/**`
  - `packages/verification-loop/**`
  - `packages/deployment-adapters/**`
- Required Reads:
  - `docs/architecture/delivery-pipeline.md`
  - `docs/architecture/source-adapters.md`
  - `docs/architecture/design-understanding.md`
  - `docs/architecture/design-ir.md`
  - `docs/architecture/project-generator.md`
  - `docs/architecture/agent-environment.md`
  - `docs/architecture/verification-loop.md`
  - `docs/architecture/deployment-adapters.md`
- Verification Commands:
  - Verification commands are not configured yet; bind an existing project or materialize a starter first.
- Constraints:
  - Preserve step artifacts so failed deliveries can be debugged and retried.
  - The delivery endpoint is an accessible website plus a verification report, not merely generated code.
  - Expose a project-local workflow entrypoint that runs source ingest or reuse, Design IR generation, project generation, environment build/run, screenshot capture, visual diff, deploy dry-run, and delivery report.
  - Do not mark final delivery complete with report-only helpers; the delivery-runner entrypoint is the end-to-end acceptance surface.

