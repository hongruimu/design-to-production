import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import test from 'node:test';
import { pathToFileURL } from 'node:url';

const projectRoot = path.resolve(import.meta.dirname, '..');

test('renders the complete Agent Fabric landing-page structure', async () => {
  const html = await readFile(path.join(projectRoot, 'index.html'), 'utf8');

  for (const sectionId of ['overview', 'architecture', 'workflow', 'metrics', 'sandbox']) {
    assert.match(html, new RegExp(`id=["']${sectionId}["']`));
  }

  for (const label of [
    'Build intelligent workflows. Ship with confidence.',
    'Modular by design',
    'Evidence first',
    'Built for iteration',
    'Inspect the control plane',
    'Verify every run',
    'Try it locally',
    'Build the workflow. Prove the result.',
  ]) {
    assert.match(html, new RegExp(label.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')));
  }

  assert.match(html, /unpkg\.com\/lucide/);
  assert.match(html, /data-action="run-workflow"/);
  assert.match(html, /data-action="copy-command"/);
  assert.match(html, /aria-label="Open navigation"/);
});

test('keeps the visual system flat, responsive, and free of gradients', async () => {
  const css = await readFile(path.join(projectRoot, 'styles.css'), 'utf8');

  assert.doesNotMatch(css, /(?:linear|radial|conic)-gradient/i);
  assert.match(css, /--cobalt:\s*#1f5eff/i);
  assert.match(css, /grid-template-columns:\s*repeat\(3,/i);
  assert.match(css, /@media\s*\(max-width:\s*900px\)/i);
  assert.match(css, /@media\s*\(max-width:\s*760px\)/i);
  assert.match(css, /position:\s*sticky/i);
});

test('creates deterministic run output for the interactive workflow demo', async () => {
  const moduleUrl = pathToFileURL(path.join(projectRoot, 'app.mjs')).href;
  const { createRunResult, formatRunId } = await import(moduleUrl);
  const now = new Date('2026-08-28T08:30:00.000Z');

  assert.equal(formatRunId(42), 'run-0042');
  assert.deepEqual(createRunResult(now, 42), {
    runId: 'run-0042',
    completedAt: '2026-08-28 08:30:00 UTC',
    mismatch: '0.8%',
    deploymentUrl: 'https://preview.agent-fabric.dev/run-0042',
  });
});

test('normalizes completed timestamps to whole UTC seconds', async () => {
  const moduleUrl = pathToFileURL(path.join(projectRoot, 'app.mjs')).href;
  const { createRunResult } = await import(moduleUrl);

  assert.equal(
    createRunResult(new Date('2026-08-28T08:30:00.427Z'), 43).completedAt,
    '2026-08-28 08:30:00 UTC',
  );
});

test('keeps mobile navigation state and accessibility labels synchronized', async () => {
  const moduleUrl = pathToFileURL(path.join(projectRoot, 'app.mjs')).href;
  const { setNavigationOpen } = await import(moduleUrl);
  const classes = new Set();
  const attributes = new Map();
  const navigation = {
    classList: {
      toggle(name, force) {
        if (force) classes.add(name);
        else classes.delete(name);
      },
    },
  };
  const menuButton = {
    setAttribute(name, value) {
      attributes.set(name, value);
    },
  };

  setNavigationOpen(menuButton, navigation, true);
  assert.equal(classes.has('is-open'), true);
  assert.equal(attributes.get('aria-expanded'), 'true');
  assert.equal(attributes.get('aria-label'), 'Close navigation');

  setNavigationOpen(menuButton, navigation, false);
  assert.equal(classes.has('is-open'), false);
  assert.equal(attributes.get('aria-expanded'), 'false');
  assert.equal(attributes.get('aria-label'), 'Open navigation');
});
