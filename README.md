# bazel-test-runner

An opentui/react-based CLI program for browsing and filtering Catch2 C++ unit tests in Bazel projects.

## Features

- **Test Discovery**: Automatically discover all Catch2 tests in your Bazel project
- **Interactive Search**: Filter tests by name with real-time search
- **Tag Filtering**: Filter tests by Catch2 tags
- **Keyboard Navigation**: Navigate through tests with arrow keys or j/k
- **Test Execution**: Run tests directly from the TUI with Enter or Ctrl+R
- **Source Location**: View source file and line number for each test

## Installation

```bash
# Install dependencies
bun install

# Build the project
bun run build
```

## Usage

### Starting the TUI

Navigate to your Bazel workspace and run:

```bash
bun run dev
```

### CLI Options

```bash
bun run dev --help          # Show help
bun run dev --version       # Show version
```

### TUI Controls

- **Arrow keys / j/k**: Navigate through tests
- **Type**: Search by test name (case-insensitive, partial matching)
- **Enter**: Run the selected test
- **Ctrl+R**: Run all filtered tests
- **Click on tags**: Toggle tag filtering
- **Click on [Clear all]**: Reset all filters

### Example Output

```
bazel-test-runner - Catch2 Test Browser

Searching: 5 of 12 tests

Search by name: [Type to filter...]
Tags: [integration] [unit] [performance] [Clear all]

  TestNameOne
    Tags: [integration] [unit]
    📄 test/example.cc:15
    📦 //test:example_test

> TestNameTwo
    Tags: [performance]
    📄 test/performance.cc:42
   📦 //test:performance_test

**Test Executions**
  TestNameOne
    [Passed] - Runtime: 250ms
  TestNameTwo
    [Running...] - Runtime: 120ms
  ```

## Requirements

- **Bazel**: Must be installed and available in `PATH`
- **Catch2**: Your project must use Catch2 for C++ testing
- **Bazel Workspace**: Must run from a Bazel workspace directory

## How it Works

1. **Discovery**: Queries Bazel for all test targets (`kind(.*_test, //...)`)
2. **Filtering**: Identifies Catch2 tests by checking for `.cc`/`.cpp` source files
3. **Parsing**: Extracts test names, tags, and source locations from Catch2 `TEST_CASE` macros
4. **Display**: Renders an interactive TUI using opentui/react
5. **Execution**: Runs tests via Bazel with Catch2 filters and displays results in real-time

## Troubleshooting

### No tests found

- Ensure you're in a Bazel workspace (check for `WORKSPACE` file)
- Verify Bazel is installed: `bazel version`
- Check that your project has Catch2 tests with `TEST_CASE` macros

### Bazel command failed

- Ensure Bazel is in your `PATH`
- Verify workspace configuration is valid
- Run `bazel query ...` manually to debug

## Development

```bash
# Run in development mode
bun run dev

# Build for production
bun run build
```

## License

MIT
