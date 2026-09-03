# Project Generator

Project ID: `project-generator`

Project Root: `packages/project-generator`

Purpose: Generate runnable web projects such as Next.js or static HTML from Design IR and delivery constraints

Stack: `typescript-package-nextjs-output`

## Agent Boundary

- Agent: `project-generator-agent`
- Write scope: `packages/project-generator/**`
- Protected scope: `packages/source-adapters/**`, `packages/design-understanding/**`, `packages/agent-environment/**`, `packages/verification-loop/**`, `packages/deployment-adapters/**`, `packages/delivery-runner/**`

## Required Reads

- `docs/architecture/project-generator.md`
- `docs/architecture/design-ir.md`

## Verification

- Verification commands are not configured yet; bind an existing project or materialize a starter first.

## Next.js Generator

`generateNextJsProject` converts Design IR v0 into a maintainable App Router project file set instead of pixel-positioned HTML.

- Generates `package.json`, `next.config.mjs`, `tsconfig.json`, `app/layout.tsx`, `app/page.tsx`, and `app/globals.css`.
- Preserves source traceability in the generated page through the upstream Design IR source artifact reference.
- Renders semantic sections, headings, paragraphs, image placeholders with alt text, and buttons from Design IR content nodes.
- Keeps framework-specific output inside the Next.js adapter API.

## Typography Capability

`Font Metrics and Fallback` is the first focused generator capability seam. Typography compilation lives in dedicated modules instead of accumulating inside `src/index.ts`.

- `src/typography-capability.ts` compiles explicit Design IR typography facts into style entries and degraded findings.
- `src/typography-css.ts` owns CSS string helpers for font stacks, numeric formatting, and `@font-face` emission.
- `generateNextJsProject` and `runProjectGenerationStage` expose `typographyReport` so unavailable fonts, missing or ambiguous typography facts, and `unclassified` findings can be inspected without claiming universal visual mismatch reduction.

Run the package verification with:

```bash
npm test --prefix packages/project-generator
```

## Stage Entrypoint

`runProjectGenerationStage` is the stable workflow entrypoint for delivery orchestration. It reads a Design IR JSON file, regenerates the Next.js project into the requested output directory, and returns a report with the framework, normalized project name, generated file list, source Design IR path, output directory, and generation timestamp.

Example:

```ts
await runProjectGenerationStage({
  designIrPath: './examples/experiment-01-cruip-simple-light/artifacts/design-ir.json',
  outputDirectory: './examples/experiment-01-cruip-simple-light/generated/cruip-simple-light',
  projectName: 'cruip-simple-light',
});
```

Call this entrypoint from workflow runners instead of hand-editing generated page files.
