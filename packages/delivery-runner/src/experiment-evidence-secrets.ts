import { readFile } from 'node:fs/promises';
import path from 'node:path';

import type { ExperimentArtifactIntegrityOutcome } from './experiment-evidence-integrity.ts';

const textEvidenceExtensions = new Set([
  '.cjs',
  '.css',
  '.html',
  '.js',
  '.json',
  '.log',
  '.md',
  '.mjs',
  '.ts',
  '.tsx',
  '.txt',
  '.yaml',
  '.yml',
]);

export interface ExperimentEvidenceSecretFailure {
  artifactId: string;
  reason: string;
}

export async function scanExperimentEvidenceSecrets(input: {
  artifacts: ExperimentArtifactIntegrityOutcome[];
  readFileBytes?: (filePath: string) => Promise<Uint8Array>;
}): Promise<ExperimentEvidenceSecretFailure[]> {
  const readFileBytes = input.readFileBytes ?? readFile;
  const failures: ExperimentEvidenceSecretFailure[] = [];

  for (const artifact of input.artifacts) {
    if (
      artifact.status !== 'verified'
      || !artifact.resolvedPath
      || !isTextEvidence(artifact)
    ) {
      continue;
    }

    const content = Buffer.from(await readFileBytes(artifact.resolvedPath)).toString('utf8');

    if (containsSecretLikeEvidence(content)) {
      failures.push({
        artifactId: artifact.artifactId,
        reason: `Secret-like evidence was detected in artifact ${artifact.artifactId}; remove or redact it before acceptance.`,
      });
    }
  }

  return failures;
}

function isTextEvidence(artifact: ExperimentArtifactIntegrityOutcome): boolean {
  return artifact.role === 'build-log'
    || artifact.role === 'runtime-log'
    || textEvidenceExtensions.has(path.extname(artifact.resolvedPath ?? '').toLowerCase());
}

export function containsSecretLikeEvidence(content: string): boolean {
  return /figd_[A-Za-z0-9_-]+/.test(content)
    || /bearer\s+[A-Za-z0-9._~+/-]+=*/i.test(content)
    || /"(?:accessToken|access_token|authorization|apiKey|api_key|secret|password)"\s*:\s*"[^"]+"/i.test(content);
}
