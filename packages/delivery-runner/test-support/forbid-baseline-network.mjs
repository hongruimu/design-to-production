import { appendFileSync } from 'node:fs';

globalThis.fetch = async () => {
  if (process.env.BASELINE_NETWORK_MARKER) {
    appendFileSync(process.env.BASELINE_NETWORK_MARKER, 'fetch-called\n');
  }

  throw new Error('Network access is forbidden during baseline archive checks.');
};
