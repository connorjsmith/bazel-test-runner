import { execSync } from "child_process";
import { createCliRenderer } from "@opentui/core";
import { createRoot } from "@opentui/react";
import { App } from "./tui/App";
import { discoverAllCatch2Tests } from "./bazel/service";

interface CliOptions {
  help?: boolean;
  version?: boolean;
}

function parseArgs(): CliOptions {
  const args = process.argv.slice(2);
  const options: CliOptions = {};

  for (const arg of args) {
    if (arg === "-h" || arg === "--help") {
      options.help = true;
    } else if (arg === "-v" || arg === "--version") {
      options.version = true;
    }
  }

  return options;
}

function showHelp() {
  console.log(`
 bazel-test-runner - Catch2 Test Browser

USAGE:
  bazel-test-runner [OPTIONS]

OPTIONS:
  -h, --help    Show this help message
  -v, --version Show version information

DESCRIPTION:
  An interactive TUI for browsing, searching, and filtering Catch2 tests
  in Bazel projects.

EXAMPLES:
  bazel-test-runner              # Start the interactive TUI
  bazel-test-runner --help       # Show help
  bazel-test-runner --version    # Show version
`);
}

function showVersion() {
  console.log("bazel-test-runner 0.1.0");
}

async function main() {
  const options = parseArgs();

  if (options.help) {
    showHelp();
    return;
  }

  if (options.version) {
    showVersion();
    return;
  }

  try {
    console.log("Discovering Catch2 tests...");
    const tests = await discoverAllCatch2Tests();

    if (tests.length === 0) {
      console.log("\nNo Catch2 tests found in the current project.");
      console.log("Make sure you're in a Bazel workspace with Catch2 tests.\n");
      return;
    }

    console.log(`Found ${tests.length} tests. Starting TUI...\n`);

    const renderer = await createCliRenderer({
      exitOnCtrlC: false,
    });
    createRoot(renderer).render(<App tests={tests} />);
  } catch (error) {
    console.error("\nError:", error);
    console.error(
      "\nMake sure you're in a Bazel workspace and Bazel is installed.",
    );
    console.error("Run 'bazel version' to verify your Bazel installation.\n");
    process.exit(1);
  }
}

main().catch((error) => {
  console.error("Fatal error:", error);
  process.exit(1);
});
