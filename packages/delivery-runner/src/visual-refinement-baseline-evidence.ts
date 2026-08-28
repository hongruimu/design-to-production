import { lstat, readFile } from 'node:fs/promises';
import path from 'node:path';

const textEvidenceExtensions = new Set(['.json', '.md', '.txt', '.log']);

export interface VisualRefinementBaselineEvidenceReference {
  path: string;
  kind: 'file' | 'directory';
  classification: 'required' | 'optional';
}

export interface VisualRefinementBaselineEvidenceFile {
  path: string;
  content: string;
}

export interface VisualRefinementBaselineEvidenceIssue {
  path: string;
  reason: string;
}

export async function readVisualRefinementBaselineEvidence(
  references: VisualRefinementBaselineEvidenceReference[]
): Promise<{
  files: VisualRefinementBaselineEvidenceFile[];
  issues: VisualRefinementBaselineEvidenceIssue[];
}> {
  const files: VisualRefinementBaselineEvidenceFile[] = [];
  const issues: VisualRefinementBaselineEvidenceIssue[] = [];

  for (const reference of uniqueReferences(references)) {
    let evidenceStat;

    try {
      evidenceStat = await lstat(reference.path);
    } catch (error) {
      if (reference.classification === 'required') {
        issues.push({
          path: reference.path,
          reason: isMissingFileError(error)
            ? `Required evidence file ${reference.path} is missing.`
            : `Required evidence file ${reference.path} is unreadable.`,
        });
      }
      continue;
    }

    const actualKind = evidenceStat.isFile()
      ? 'file'
      : evidenceStat.isDirectory()
        ? 'directory'
        : 'other';

    if (actualKind !== reference.kind) {
      issues.push({
        path: reference.path,
        reason: `Evidence path ${reference.path} expected ${reference.kind} but found ${actualKind}.`,
      });
      continue;
    }

    if (reference.kind !== 'file' || !textEvidenceExtensions.has(path.extname(reference.path))) {
      continue;
    }

    try {
      files.push({
        path: reference.path,
        content: await readFile(reference.path, 'utf8'),
      });
    } catch {
      issues.push({
        path: reference.path,
        reason: `Evidence file ${reference.path} is unreadable.`,
      });
    }
  }

  return { files, issues };
}

function uniqueReferences(
  references: VisualRefinementBaselineEvidenceReference[]
): VisualRefinementBaselineEvidenceReference[] {
  const seen = new Set<string>();

  return references.filter((reference) => {
    if (seen.has(reference.path)) {
      return false;
    }

    seen.add(reference.path);
    return true;
  });
}

function isMissingFileError(error: unknown): boolean {
  return (error as NodeJS.ErrnoException).code === 'ENOENT';
}
