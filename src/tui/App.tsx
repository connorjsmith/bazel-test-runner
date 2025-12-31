import React, { useMemo } from "react";
import { useKeyboard } from "@opentui/react";
import { Catch2Test, TestFilter, TestExecution } from "../types/test.js";
import { filterTests, getAllUniqueTags } from "../bazel/filter.js";
import { runBazelTest, runAllBazelTests } from "../bazel/execution.js";
import { TestList } from "./TestList.js";
import { ExecutionPanel } from "./ExecutionPanel.js";

interface AppProps {
  tests: Catch2Test[];
}

export function App({ tests }: AppProps) {
  const [filter, setFilter] = React.useState<TestFilter>({ nameQuery: "", tags: [] });
  const [focusedSection, setFocusedSection] = React.useState<"search" | "list">("search");
  const [selectedTest, setSelectedTest] = React.useState<Catch2Test | null>(null);
  const [executions, setExecutions] = React.useState<TestExecution[]>([]);
  
  const allTags = useMemo(() => getAllUniqueTags(tests), [tests]);
  const filteredTests = useMemo(() => filterTests(tests, filter), [tests, filter]);
  
  const toggleTag = (tag: string) => {
    setFilter((prev) => {
      const tags = prev.tags.includes(tag) 
        ? prev.tags.filter((t) => t !== tag)
        : [...prev.tags, tag];
      return { ...prev, tags };
    });
  };
  
  const clearAllFilters = () => {
    setFilter({ nameQuery: "", tags: [] });
  };

  const handleExecutionUpdate = (updatedExecution: TestExecution) => {
    setExecutions((prev) => {
      const existingIndex = prev.findIndex(
        (e) => e.test.name === updatedExecution.test.name
      );
      if (existingIndex >= 0) {
        const newExecutions = [...prev];
        newExecutions[existingIndex] = updatedExecution;
        return newExecutions;
      }
      return [...prev, updatedExecution];
    });
  };

  const runSelectedTest = () => {
    if (selectedTest) {
      runBazelTest(selectedTest, handleExecutionUpdate);
    }
  };

  const runAllFilteredTests = () => {
    runAllBazelTests(filteredTests, handleExecutionUpdate);
  };

  useKeyboard((key) => {
    if (key.name === "escape") {
      process.exit(0);
    }
  });

  useKeyboard((key) => {
    if (key.name === "tab") {
      setFocusedSection((prev) => (prev === "search" ? "list" : "search"));
    }
  });

  useKeyboard((key) => {
    if (key.name === "return" && focusedSection === "list") {
      runSelectedTest();
    }
  });

  useKeyboard((key) => {
    if (key.ctrl && key.name === "r") {
      runAllFilteredTests();
    }
  });
  
  return (
    <box flexDirection="column" style={{ padding: 1 }}>
      <box style={{ marginBottom: 1 }}>
        <text><strong>bazel-test-runner - Catch2 Test Browser</strong></text>
      </box>
      
      <box style={{ marginBottom: 1 }}>
        <text>
          Searching: <span fg="yellow">{filteredTests.length}</span> of <span fg="green">{tests.length}</span> tests
        </text>
      </box>
      
      <box style={{ marginBottom: 1 }}>
        <box>
          <text>Search by name: </text>
        </box>
        <box>
          <input
            placeholder="Type to filter..."
            focused={focusedSection === "search"}
            onInput={(value) => setFilter((prev) => ({ ...prev, nameQuery: value }))}
          />
        </box>
      </box>
      
      {allTags.length > 0 && (
        <box style={{ marginBottom: 1 }}>
          <text>Tags: </text>
          {allTags.map((tag) => (
            <text key={tag}>
              <span fg={filter.tags.includes(tag) ? "yellow" : "gray"}>
                {filter.tags.includes(tag) ? `[${tag}] ` : `${tag} `}
              </span>
            </text>
          ))}
          {filter.tags.length > 0 && (
            <text><span fg="red">[Clear all]</span></text>
          )}
        </box>
      )}
      
      <TestList
        tests={filteredTests}
        focused={focusedSection === "list"}
        selectedTest={selectedTest}
        onSelectedChange={setSelectedTest}
      />

      <ExecutionPanel executions={executions} />
      
      <box style={{ marginTop: 1 }}>
        <text><span fg="gray">Tab: Switch focus | Arrow keys/j/k: Navigate | Enter: Run test | Ctrl+R: Run all | ESC: Quit</span></text>
      </box>
    </box>
  );
}
