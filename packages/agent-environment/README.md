# Agent Environment

Project ID: `agent-environment`

Project Root: `packages/agent-environment`

Purpose: Provide the build/run environment for generated projects, including dependencies, environment variables, build runtime, browser runtime, and agent tools

Stack: `typescript-package-docker-playwright`

## Agent Boundary

- Agent: `agent-environment-agent`
- Write scope: `packages/agent-environment/**`
- Protected scope: `packages/source-adapters/**`, `packages/design-understanding/**`, `packages/project-generator/**`, `packages/verification-loop/**`, `packages/deployment-adapters/**`, `packages/delivery-runner/**`

## Required Reads

- `docs/architecture/agent-environment.md`
- `docs/architecture/delivery-pipeline.md`

## Verification

- Verification commands are not configured yet; bind an existing project or materialize a starter first.

## Environment Report

`createEnvironmentReport` and `inspectGeneratedProjectEnvironment` describe how a generated project can be installed, built, run, and rendered by browser tooling.

- Uses Docker as the first isolation boundary with the default image `node:24-bookworm`.
- Records explicit `npm install`, `npm run build`, `npm run dev`, and `npm run start` commands when the generated project exposes matching scripts.
- Reports Node.js minimum version, browser engine, headless mode, and availability flags for install, build, run, and browser use.
- Records a runtime fingerprint with the actual Node.js and npm versions, installed Playwright version, bundled Chromium version and revision, and SHA-256 hashes for the generated project's package manifest and npm lockfile when each probe is available.
- Treats unavailable optional version and lockfile probes as omitted fingerprint fields rather than environment issues.
- Records missing build or run scripts as issues instead of silently treating the environment as ready.

Run the package verification with:

```bash
npm test --prefix packages/agent-environment
```

## Planning Stage

`runEnvironmentPlanningStage` is the stable workflow entrypoint for delivery orchestration. It inspects the generated project's `package.json`, optionally writes `environment-report.json`, and returns runner-ready stage data for install, build, run, and browser steps.

Example:

```ts
await runEnvironmentPlanningStage({
  projectPath: './examples/experiment-01-cruip-simple-light/generated/cruip-simple-light',
  reportPath: './examples/experiment-01-cruip-simple-light/artifacts/environment-report.json',
  previewUrl: 'http://127.0.0.1:3100/',
});
```
