# GEMINI.md

> Generated from `agent-workflow/agents.json`. Do not edit by hand; run `agent-fabric generate --runtime gemini` after changing the registry.

## Scope

Design To Production workspace generated from the design-to-production blueprint.

## Source Of Truth

- Agent Registry: `agent-workflow/agents.json`
- Quality Gates: `agent-workflow/policies.json`
- Phase Wrappers: `agent-workflow/phase-wrappers.json`
- OpenSpec Specs: `openspec/specs/`
- GSD State: `.planning/`
- Workflow Capabilities: `agent-workflow/capabilities.json`
- Issue Analysis Governance: `docs/architecture/agent-workflow-issue-analysis-governance.md`

## Operating Rules

- Confirm the selected project boundary before editing implementation files.
- Keep changes inside the selected project write scope unless a cross-project task is explicitly split.
- Do not edit protected scopes directly from another project task.
- Record verification evidence before claiming completion.
- For output-affecting project-generator changes, visual diff evidence is a hard completion gate and cannot be replaced by unit tests, generated-runtime checks, or follow-up notes.
- For non-trivial issues that affect claims, gates, architecture, baselines, promotion, workflow routing, or evidence sufficiency, apply the issue-analysis governance protocol before proposing fixes or claiming resolution.

## Issue Analysis Workflow Trigger

When the user asks to analyze a problem, including phrases like `问题分析`, `分析这个问题`, `按问题分析治理流程`, `结构化分析`, `先分类分析`, or `先看影响哪些 gate`, treat it as a request to apply the issue-analysis governance protocol before proposing fixes.

1. Read `docs/architecture/agent-workflow-issue-analysis-governance.md` before acting.
2. Classify whether the issue is trivial or non-trivial; trivial issues may be handled inline with `N/A + reason` when no gate, claim, architecture, baseline, promotion, routing, or evidence impact exists.
3. For non-trivial issues, identify Problem Type, Affected Gate, Evidence Observed, Root Cause or `Unclassified`, Decision, Verification Evidence, Allowed Claims, and Forbidden Claims.
4. If the issue changes requirements or acceptance, route durable updates to OpenSpec.
5. If the issue concerns execution-time evidence, route the record to GSD phase artifacts.
6. If the issue reveals a stable structural workflow check, route deterministic enforcement to Agent Fabric.
7. Do not implement fixes until classification and affected gates are stated.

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

