import { readFile } from 'node:fs/promises';
import path from 'node:path';

import { createEnvironmentReport } from './environment-report.ts';
import { collectRuntimeFingerprint } from './runtime-fingerprint.ts';
import type {
  EnvironmentReport,
  InspectGeneratedProjectEnvironmentInput,
  PackageJsonLike,
} from './types.ts';

export async function inspectGeneratedProjectEnvironment(
  input: InspectGeneratedProjectEnvironmentInput
): Promise<EnvironmentReport> {
  const packageJsonPath = path.join(input.projectPath, 'package.json');
  const [packageJson, runtimeFingerprint] = await Promise.all([
    readFile(packageJsonPath, 'utf8').then((contents) => JSON.parse(contents) as PackageJsonLike),
    collectRuntimeFingerprint({ projectPath: input.projectPath }),
  ]);

  return createEnvironmentReport({
    projectPath: input.projectPath,
    packageJson,
    generatedAt: input.generatedAt,
    runtimeFingerprint,
  });
}
