export interface Catch2Test {
  name: string;
  tags: string[];
  sourceFile: string;
  sourceLine: number;
  bazelTarget: string;
}

export interface TestFilter {
  nameQuery?: string;
  tags: string[];
}

export enum TestExecutionStatus {
  Running = "running",
  Passed = "passed",
  Failed = "failed",
}

export interface TestExecution {
  test: Catch2Test;
  status: TestExecutionStatus;
  startTime: number;
  endTime?: number;
  errorOutput?: string;
}
