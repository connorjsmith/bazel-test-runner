import path from "path";
import { spawn } from "child_process";
import { Catch2Test, TestExecution, TestExecutionStatus } from "../types/test.js";

const workspaceDir = path.join(process.cwd(), "test/test-workspace");

export async function runBazelTest(
  test: Catch2Test,
  onUpdate: (execution: TestExecution) => void
): Promise<TestExecution> {
  const execution: TestExecution = {
    test,
    status: TestExecutionStatus.Running,
    startTime: Date.now(),
  };

  onUpdate(execution);

  const catch2Filter = test.name;
  const args = [
    "test",
    test.bazelTarget,
    `--test_arg=${catch2Filter}`,
    "--test_output=errors",
  ];

  const childProcess = spawn("bazel", args, {
    cwd: workspaceDir,
    stdio: ["ignore", "pipe", "pipe"],
  });

  let errorOutput = "";

  childProcess.stderr?.on("data", (data) => {
    errorOutput += data.toString();
  });

  childProcess.on("close", (code) => {
    execution.endTime = Date.now();
    execution.status = code === 0 ? TestExecutionStatus.Passed : TestExecutionStatus.Failed;
    execution.errorOutput = code !== 0 ? errorOutput : undefined;
    onUpdate(execution);
  });

  return execution;
}

export async function runAllBazelTests(
  tests: Catch2Test[],
  onUpdate: (execution: TestExecution) => void
): Promise<TestExecution[]> {
  const executions: TestExecution[] = [];

  for (const test of tests) {
    const execution = await runBazelTest(test, onUpdate);
    executions.push(execution);
  }

  return executions;
}
