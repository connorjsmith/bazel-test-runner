import React from "react";
import { TestExecution, TestExecutionStatus } from "../types/test.js";

interface ExecutionPanelProps {
  executions: TestExecution[];
}

export function ExecutionPanel({ executions }: ExecutionPanelProps) {
  if (executions.length === 0) {
    return (
      <box flexDirection="column" style={{ padding: 1 }}>
        <text><span fg="gray">No tests running</span></text>
      </box>
    );
  }

  const getRuntime = (execution: TestExecution): string => {
    const endTime = execution.endTime || Date.now();
    const runtime = endTime - execution.startTime;
    return `${runtime}ms`;
  };

  const getStatusColor = (status: TestExecutionStatus): string => {
    switch (status) {
      case TestExecutionStatus.Running:
        return "yellow";
      case TestExecutionStatus.Passed:
        return "green";
      case TestExecutionStatus.Failed:
        return "red";
    }
  };

  const getStatusText = (status: TestExecutionStatus): string => {
    switch (status) {
      case TestExecutionStatus.Running:
        return "Running...";
      case TestExecutionStatus.Passed:
        return "Passed";
      case TestExecutionStatus.Failed:
        return "Failed";
    }
  };

  return (
    <box flexDirection="column" style={{ padding: 1 }}>
      <box style={{ marginBottom: 1 }}>
        <text><strong>Test Executions</strong></text>
      </box>
      {executions.map((execution, index) => (
        <box key={index} flexDirection="column" style={{ marginBottom: 1 }}>
          <box>
            <text>
              <span fg="blue">{execution.test.name}</span>
            </text>
          </box>
          <box>
            <text>
              <span fg={getStatusColor(execution.status)}>
                [{getStatusText(execution.status)}]
              </span>
              <span fg="gray"> - Runtime: {getRuntime(execution)}</span>
            </text>
          </box>
        </box>
      ))}
    </box>
  );
}
