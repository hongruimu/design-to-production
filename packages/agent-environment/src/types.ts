export interface PackageJsonLike {
  name?: string;
  scripts?: Record<string, string>;
  dependencies?: Record<string, string>;
  devDependencies?: Record<string, string>;
}

export interface EnvironmentRuntimeFingerprint {
  nodeVersion: string;
  npmVersion?: string;
  playwrightVersion?: string;
  chromiumVersion?: string;
  chromiumRevision?: string;
  lockfileSha256?: string;
  projectManifestSha256?: string;
}

export interface EnvironmentEvidenceIdentity {
  runId: string;
  sourceId: string;
  sourceArtifactHash?: string;
  baselineHash?: string;
}

export interface CreateEnvironmentReportInput {
  projectPath: string;
  packageJson: PackageJsonLike;
  packageManager?: 'npm';
  generatedAt?: string;
  dockerImage?: string;
  browserEngine?: 'chromium' | 'firefox' | 'webkit';
  browserHeadless?: boolean;
  runtimeFingerprint?: EnvironmentRuntimeFingerprint;
  evidenceIdentity?: EnvironmentEvidenceIdentity;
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
  evidenceIdentity?: EnvironmentEvidenceIdentity;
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
  runtimeFingerprint: EnvironmentRuntimeFingerprint;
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
