import type { CreatePlaywrightCheckPlanInput, PlaywrightCheckPlan } from './types.ts';

export function createPlaywrightCheckPlan(input: CreatePlaywrightCheckPlanInput): PlaywrightCheckPlan {
  return {
    projectPath: input.environmentReport.project.path,
    routePath: input.routePath,
    screenshotPath: input.screenshotPath,
    commands: {
      build: input.environmentReport.commands.build,
      run: input.environmentReport.commands.dev ?? input.environmentReport.commands.start,
    },
    browser: {
      engine: input.environmentReport.browser.engine,
      headless: input.environmentReport.browser.headless,
    },
  };
}
