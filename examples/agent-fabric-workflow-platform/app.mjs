export function formatRunId(sequence) {
  return `run-${String(sequence).padStart(4, '0')}`;
}

export function createRunResult(now = new Date(), sequence = 1) {
  const runId = formatRunId(sequence);

  return {
    runId,
    completedAt: now.toISOString().replace('T', ' ').replace(/\.\d{3}Z$/, ' UTC'),
    mismatch: '0.8%',
    deploymentUrl: `https://preview.agent-fabric.dev/${runId}`,
  };
}

export function setNavigationOpen(menuButton, navigation, isOpen) {
  navigation?.classList.toggle('is-open', isOpen);

  if (!menuButton) return;

  const label = isOpen ? 'Close navigation' : 'Open navigation';
  menuButton.setAttribute('aria-expanded', String(isOpen));
  menuButton.setAttribute('aria-label', label);
  menuButton.setAttribute('title', label);
}

function initializePage() {
  const menuButton = document.querySelector('[data-action="toggle-menu"]');
  const navigation = document.querySelector('[data-navigation]');
  const runButtons = document.querySelectorAll('[data-action="run-workflow"]');
  const demoButtons = document.querySelectorAll('[data-action="view-demo"]');
  const copyButton = document.querySelector('[data-action="copy-command"]');
  const command = document.querySelector('[data-command]');
  let runSequence = 42;
  const closeNavigation = () => setNavigationOpen(menuButton, navigation, false);

  menuButton?.addEventListener('click', () => {
    const isOpen = !(navigation?.classList.contains('is-open') ?? false);
    setNavigationOpen(menuButton, navigation, isOpen);
  });

  document.querySelectorAll('[data-navigation] a').forEach((link) => {
    link.addEventListener('click', closeNavigation);
  });

  runButtons.forEach((button) => {
    button.addEventListener('click', () => {
      closeNavigation();
      runSequence += 1;
      runWorkflowDemo(createRunResult(new Date(), runSequence));
    });
  });

  demoButtons.forEach((button) => {
    button.addEventListener('click', () => {
      closeNavigation();
      document.querySelector('#sandbox')?.scrollIntoView({ behavior: 'smooth' });
      window.setTimeout(() => document.querySelector('[data-command-card]')?.classList.add('is-highlighted'), 450);
      window.setTimeout(() => document.querySelector('[data-command-card]')?.classList.remove('is-highlighted'), 1500);
    });
  });

  copyButton?.addEventListener('click', async () => {
    const value = command?.textContent?.trim() ?? '';
    if (!value) return;

    try {
      await navigator.clipboard.writeText(value);
      setCopyState(copyButton, 'Copied');
    } catch {
      setCopyState(copyButton, 'Select command');
      window.getSelection()?.selectAllChildren(command);
    }
  });

  window.lucide?.createIcons();
}

function runWorkflowDemo(result) {
  const status = document.querySelector('[data-run-status]');
  const runId = document.querySelector('[data-run-id]');
  const completedAt = document.querySelector('[data-completed-at]');
  const mismatch = document.querySelector('[data-mismatch]');
  const endpoint = document.querySelector('[data-deployment-url]');
  const steps = [...document.querySelectorAll('[data-run-step]')];

  status?.setAttribute('data-state', 'running');
  if (status) status.textContent = 'RUNNING';
  if (runId) runId.textContent = result.runId;
  steps.forEach((step, index) => {
    step.classList.remove('is-complete');
    window.setTimeout(() => step.classList.add('is-complete'), 120 + index * 110);
  });

  window.setTimeout(() => {
    status?.setAttribute('data-state', 'passed');
    if (status) status.textContent = 'PASSED';
    if (completedAt) completedAt.textContent = result.completedAt;
    if (mismatch) mismatch.textContent = result.mismatch;
    if (endpoint instanceof HTMLAnchorElement) {
      endpoint.href = result.deploymentUrl;
      endpoint.textContent = result.deploymentUrl;
    }
  }, 920);
}

function setCopyState(button, label) {
  const original = button.getAttribute('aria-label') || 'Copy command';
  button.setAttribute('aria-label', label);
  button.setAttribute('title', label);
  button.classList.add('is-copied');

  window.setTimeout(() => {
    button.setAttribute('aria-label', original);
    button.setAttribute('title', original);
    button.classList.remove('is-copied');
  }, 1400);
}

if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializePage);
  } else {
    initializePage();
  }
}
