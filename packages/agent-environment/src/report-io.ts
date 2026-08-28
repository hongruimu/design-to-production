import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';

import type { EnvironmentReport } from './types.ts';

export async function writeEnvironmentReport(report: EnvironmentReport, outputPath: string): Promise<void> {
  await mkdir(path.dirname(outputPath), { recursive: true });
  await writeFile(outputPath, `${JSON.stringify(report, null, 2)}\n`, 'utf8');
}
