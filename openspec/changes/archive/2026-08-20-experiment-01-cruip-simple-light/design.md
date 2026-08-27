# Design: Experiment 01: Cruip Simple Light Design To Production

Requirement: `REQ-EXP01-CRUIP`

## Impacted Projects

### source-adapters

- Root: `packages/source-adapters`
- Purpose: Ingest design sources such as Figma frames, screenshots, SVG, HTML, or future design tools into traceable source artifacts
- Reason: Specified by requirement bundle.
- Confidence: not specified
- Required reads:
  - `docs/architecture/source-adapters.md`
  - `docs/experiments/experiment-01.md`
- Verification commands:
  - Verification commands are not configured yet.

### design-understanding

- Root: `packages/design-understanding`
- Purpose: Normalize design source artifacts into Design IR, layout intent, component hints, and design token candidates
- Reason: Specified by requirement bundle.
- Confidence: not specified
- Required reads:
  - `docs/architecture/design-ir.md`
  - `docs/experiments/experiment-01.md`
- Verification commands:
  - Verification commands are not configured yet.

### project-generator

- Root: `packages/project-generator`
- Purpose: Generate runnable web projects such as Next.js or static HTML from Design IR and delivery constraints
- Reason: Specified by requirement bundle.
- Confidence: not specified
- Required reads:
  - `docs/architecture/project-generator.md`
  - `docs/architecture/design-ir.md`
- Verification commands:
  - Verification commands are not configured yet.

### agent-environment

- Root: `packages/agent-environment`
- Purpose: Provide the build/run environment for generated projects, including dependencies, environment variables, build runtime, browser runtime, and agent tools
- Reason: Specified by requirement bundle.
- Confidence: not specified
- Required reads:
  - `docs/architecture/agent-environment.md`
  - `docs/architecture/delivery-pipeline.md`
- Verification commands:
  - Verification commands are not configured yet.

### verification-loop

- Root: `packages/verification-loop`
- Purpose: Run browser checks, Playwright screenshots, visual comparison, and verification reports for generated websites
- Reason: Specified by requirement bundle.
- Confidence: not specified
- Required reads:
  - `docs/architecture/verification-loop.md`
  - `docs/experiments/experiment-01.md`
- Verification commands:
  - Verification commands are not configured yet.

### deployment-adapters

- Root: `packages/deployment-adapters`
- Purpose: Expose deployment tool contracts for Vercel, Cloudflare, AWS, or self-hosted preview targets without binding agents to one provider
- Reason: Specified by requirement bundle.
- Confidence: not specified
- Required reads:
  - `docs/architecture/deployment-adapters.md`
  - `docs/architecture/delivery-pipeline.md`
- Verification commands:
  - Verification commands are not configured yet.

### delivery-runner

- Root: `packages/delivery-runner`
- Purpose: Orchestrate source ingest, design understanding, project generation, agent environment execution, verification, deployment, and accessible website reporting
- Reason: Specified by requirement bundle.
- Confidence: not specified
- Required reads:
  - `docs/architecture/delivery-pipeline.md`
  - `docs/experiments/experiment-01.md`
- Verification commands:
  - Verification commands are not configured yet.

## Contracts And Risks

- Keep changes inside each project write scope unless a cross-project task is explicitly split.
- Use the acceptance criteria as the verification target for implementation evidence.
