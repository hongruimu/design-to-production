import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

export interface PackageJsonLike {
  name?: string;
  scripts?: Record<string, string>;
  dependencies?: Record<string, string>;
  devDependencies?: Record<string, string>;
}

export interface CreateEnvironmentReportInput {
  projectPath: string;
  packageJson: PackageJsonLike;
  packageManager?: 'npm';
  generatedAt?: string;
  dockerImage?: string;
  browserEngine?: 'chromium' | 'firefox' | 'webkit';
  browserHeadless?: boolean;
}

export interface InspectGeneratedProjectEnvironmentInput {
  projectPath: string;
  generatedAt?: string;
}

export interface EnvironmentPlanningStageInput {
  projectPath: string;
  reportPath?: string;
  generatedAt?: string;
  previewUrl?: string;
}

export interface EnvironmentReport {
  schemaVersion: 'agent-environment.report.v0';
  generatedAt: string;
  project: {
    path: string;
    packageName: string;
  };
  packageManager: 'npm';
  commands: {
    install: string;
    build: string | null;
    dev: string | null;
    start: string | null;
  };
  runtime: {
    node: {
      minimumVersion: '>=24.0.0';
    };
  };
  isolation: {
    type: 'docker';
    image: string;
  };
  browser: {
    available: boolean;
    engine: 'chromium' | 'firefox' | 'webkit';
    headless: boolean;
  };
  availability: {
    install: boolean;
    build: boolean;
    run: boolean;
    browser: boolean;
  };
  issues: string[];
}

export interface EnvironmentCommandStage {
  available: boolean;
  command: string | null;
  cwd: string;
}

export interface EnvironmentRunStage extends EnvironmentCommandStage {
  url: string;
}

export interface EnvironmentBrowserStage {
  available: boolean;
  engine: 'chromium' | 'firefox' | 'webkit';
  headless: boolean;
}

export interface EnvironmentPlanningStages {
  install: EnvironmentCommandStage;
  build: EnvironmentCommandStage;
  run: EnvironmentRunStage;
  browser: EnvironmentBrowserStage;
}

export interface EnvironmentPlanningStageResult {
  status: 'passed' | 'needs-attention';
  report: EnvironmentReport;
  reportPath: string | null;
  stages: EnvironmentPlanningStages;
}

export function createEnvironmentReport(input: CreateEnvironmentReportInput): EnvironmentReport {
  const packageManager = input.packageManager ?? 'npm';
  const scripts = input.packageJson.scripts ?? {};
  const buildCommand = scripts.build ? `${packageManager} run build` : null;
  const devCommand = scripts.dev ? `${packageManager} run dev` : null;
  const startCommand = scripts.start ? `${packageManager} run start` : null;
  const issues: string[] = [];

  if (!buildCommand) {
    issues.push('Missing build script; build availability is false.');
  }

  if (!devCommand && !startCommand) {
    issues.push('Missing dev or start script; run availability is false.');
  }

  return {
    schemaVersion: 'agent-environment.report.v0',
    generatedAt: input.generatedAt ?? new Date().toISOString(),
    project: {
      path: path.resolve(input.projectPath),
      packageName: input.packageJson.name ?? path.basename(path.resolve(input.projectPath)),
    },
    packageManager,
    commands: {
      install: `${packageManager} install`,
      build: buildCommand,
      dev: devCommand,
      start: startCommand,
    },
    runtime: {
      node: {
        minimumVersion: '>=24.0.0',
      },
    },
    isolation: {
      type: 'docker',
      image: input.dockerImage ?? 'node:24-bookworm',
    },
    browser: {
      available: true,
      engine: input.browserEngine ?? 'chromium',
      headless: input.browserHeadless ?? true,
    },
    availability: {
      install: true,
      build: Boolean(buildCommand),
      run: Boolean(devCommand || startCommand),
      browser: true,
    },
    issues,
  };
}

export async function inspectGeneratedProjectEnvironment(
  input: InspectGeneratedProjectEnvironmentInput
): Promise<EnvironmentReport> {
  const packageJsonPath = path.join(input.projectPath, 'package.json');
  const packageJson = JSON.parse(await readFile(packageJsonPath, 'utf8')) as PackageJsonLike;

  return createEnvironmentReport({
    projectPath: input.projectPath,
    packageJson,
    generatedAt: input.generatedAt,
  });
}

export async function writeEnvironmentReport(report: EnvironmentReport, outputPath: string): Promise<void> {
  await mkdir(path.dirname(outputPath), { recursive: true });
  await writeFile(outputPath, `${JSON.stringify(report, null, 2)}\n`, 'utf8');
}

export async function runEnvironmentPlanningStage(
  input: EnvironmentPlanningStageInput
): Promise<EnvironmentPlanningStageResult> {
  const report = await inspectGeneratedProjectEnvironment({
    projectPath: input.projectPath,
    generatedAt: input.generatedAt,
  });

  if (input.reportPath) {
    await writeEnvironmentReport(report, input.reportPath);
  }

  return {
    status: report.issues.length === 0 ? 'passed' : 'needs-attention',
    report,
    reportPath: input.reportPath ?? null,
    stages: createEnvironmentPlanningStages(report, input.previewUrl ?? 'http://127.0.0.1:3000/'),
  };
}

function createEnvironmentPlanningStages(report: EnvironmentReport, previewUrl: string): EnvironmentPlanningStages {
  const runCommand = report.commands.dev ?? report.commands.start;

  return {
    install: {
      available: report.availability.install,
      command: report.commands.install,
      cwd: report.project.path,
    },
    build: {
      available: report.availability.build,
      command: report.commands.build,
      cwd: report.project.path,
    },
    run: {
      available: report.availability.run,
      command: runCommand,
      cwd: report.project.path,
      url: previewUrl,
    },
    browser: {
      available: report.availability.browser,
      engine: report.browser.engine,
      headless: report.browser.headless,
    },
  };
}
