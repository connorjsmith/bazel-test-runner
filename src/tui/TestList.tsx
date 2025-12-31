import React from "react";
import { useKeyboard } from "@opentui/react";
import { Catch2Test } from "../types/test.js";

interface TestListProps {
  tests: Catch2Test[];
  focused?: boolean;
  selectedTest: Catch2Test | null;
  onSelectedChange: (test: Catch2Test | null) => void;
}

export function TestList({ tests, focused = false, selectedTest, onSelectedChange }: TestListProps) {
  const [selectedIndex, setSelectedIndex] = React.useState(0);
  
  useKeyboard((key) => {
    if (!focused) return;

    if (key.name === "up" || key.name === "k") {
      setSelectedIndex(prev => Math.max(0, prev - 1));
    } else if (key.name === "down" || key.name === "j") {
      setSelectedIndex(prev => Math.min(tests.length - 1, prev + 1));
    }
  }, [focused, tests.length]);

  React.useEffect(() => {
    if (tests.length > 0 && selectedIndex < tests.length) {
      onSelectedChange(tests[selectedIndex]);
    } else {
      onSelectedChange(null);
    }
  }, [selectedIndex, tests, onSelectedChange]);
  
  if (tests.length === 0) {
    return (
      <box>
        <text><span fg="yellow">No tests found. Try adjusting your filters.</span></text>
      </box>
    );
  }
  
  return (
    <box flexDirection="column">
      {tests.map((test, index) => (
        <TestCard
          key={`${test.bazelTarget}:${test.name}`}
          test={test}
          isSelected={index === selectedIndex}
        />
      ))}
    </box>
  );
}

interface TestCardProps {
  test: Catch2Test;
  isSelected: boolean;
}

function TestCard({ test, isSelected }: TestCardProps) {
  return (
    <box
      flexDirection="column"
      style={{ 
        marginBottom: 1,
        paddingLeft: 1,
        paddingRight: 1,
        border: true,
        borderStyle: isSelected ? "double" : "single",
        borderColor: isSelected ? "green" : "gray"
      }}
    >
      <box>
        <text>
          <span fg={isSelected ? "green" : "blue"}>
            <strong>{isSelected ? "> " : "  "}{test.name}</strong>
          </span>
        </text>
      </box>
      
      {test.tags.length > 0 && (
        <box>
          <text><span fg="gray">  Tags: </span></text>
          {test.tags.map((tag) => (
            <text key={tag}><span fg="yellow">[{tag}]</span></text>
          ))}
        </box>
      )}
      
      <box>
        <text><span fg="gray">  📄 {test.sourceFile}:{test.sourceLine}</span></text>
      </box>
      
      <box>
        <text><span fg="dim">  📦 {test.bazelTarget}</span></text>
      </box>
    </box>
  );
}
