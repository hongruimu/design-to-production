import { inspectGeneratedProjectEnvironment } from './environment-inspection.ts';
import { writeEnvironmentReport } from './report-io.ts';
import type {
  EnvironmentPlanningStageInput,
  EnvironmentPlanningStageResult,
  EnvironmentPlanningStages,
  EnvironmentReport,
} from './types.ts';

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
