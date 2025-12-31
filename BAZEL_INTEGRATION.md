# Bazel Integration Requirements

This document describes the Bazel integration requirements and expectations for bazel-test-runner.

## Prerequisites

### Bazel Installation

bazel-test-runner requires Bazel to be installed and available in your system `PATH`. Verify installation:

```bash
bazel version
```

### Workspace Requirements

bazel-test-runner must be run from within a valid Bazel workspace directory. A workspace directory contains:
- A `WORKSPACE` file (or `MODULE.bazel` for Bzlmod)
- Build files (`BUILD` or `BUILD.bazel`) defining targets

## Test Target Structure

### Target Naming Convention

bazel-test-runner discovers test targets using the Bazel query pattern:
```
kind(.*_test, //...)
```

This matches any target ending with `_test`, such as:
- `//test:unit_test`
- `//src/integration:integration_test`
- `//tests:performance_test`

### Catch2 Test Definition

Tests must be defined using Catch2 macros in C++ source files:

```cpp
#include <catch2/catch.hpp>

// Simple test case
TEST_CASE("basic functionality") {
    // Test code
}

// Test with tags
TEST_CASE("advanced features", "[integration][slow]") {
    // Test code
}

// Test with description
TEST_CASE("edge cases", "[unit]", "handles special input") {
    // Test code
}
```

### Build File Structure

Bazel build files should define Catch2 tests with cc_test rules:

```python
cc_test(
    name = "example_test",
    srcs = ["example.cc"],
    deps = [
        "@catch2//:catch2",
        "//src:library",
    ],
    tags = ["integration"],
)
```

## Discovery Process

### Step 1: Query Test Targets

bazel-test-runner runs:
```bash
bazel query 'kind(.*_test, //...)'
```

This returns a list of all test targets in the workspace.

### Step 2: Filter Catch2 Tests

For each test target, bazel-test-runner checks the `srcs` attribute to find C++ source files (`.cc`, `.cpp`).

### Step 3: Parse Test Metadata

For each C++ source file, bazel-test-runner:
1. Reads the file content
2. Searches for `TEST_CASE` macros
3. Extracts:
   - Test name (first argument)
   - Tags (from `[tag1, tag2]` syntax)
   - Source file path
   - Line number

## Limitations

### File Location

bazel-test-runner discovers source files from the Bazel target's `srcs` attribute. Ensure:
- Source files are listed in `srcs`
- Files have `.cc` or `.cpp` extensions
- Files are readable by the current user

### Header-Only Tests

Tests defined in header files (`.h`, `.hpp`) are not currently discovered. Define tests in `.cc` or `.cpp` files.

### Generated Sources

Generated source files may not be discovered if they're not listed in the target's `srcs` attribute.

## Common Issues

### "Failed to query Bazel test targets"

**Cause**: Bazel not installed or not in PATH

**Solution**:
```bash
# Install Bazel (example for macOS with Homebrew)
brew install bazel

# Verify installation
bazel version
```

### "No Catch2 tests found"

**Cause**: No test targets matching the pattern or no C++ sources

**Solution**:
- Verify you have `*_test` targets in your workspace
- Run `bazel query 'kind(.*_test, //...)'` manually
- Check that test targets have `.cc` or `.cpp` sources

### "Failed to parse Catch2 tests"

**Cause**: Test files are not readable or have syntax errors

**Solution**:
- Check file permissions
- Verify Catch2 macro syntax
- Ensure files compile with `bazel build //...`

## Performance Considerations

- Large workspaces may take time to discover all tests
- Consider using `bazel query --keep_going` for better error handling
- Workspace caching can speed up subsequent runs

## Example Workspace

```
my_project/
├── WORKSPACE
├── src/
│   ├── library.cc
│   ├── library.h
│   └── BUILD
├── test/
│   ├── unit_test.cc
│   ├── integration_test.cc
│   └── BUILD
└── BUILD
```

**test/BUILD**:
```python
cc_test(
    name = "unit_test",
    srcs = ["unit_test.cc"],
    deps = [
        "@catch2//:catch2",
        "//src:library",
    ],
)

cc_test(
    name = "integration_test",
    srcs = ["integration_test.cc"],
    deps = [
        "@catch2//:catch2",
        "//src:library",
    ],
    tags = ["slow", "integration"],
)
```

**test/unit_test.cc**:
```cpp
#include <catch2/catch.hpp>
#include "library.h"

TEST_CASE("library works") {
    assert(true);
}

TEST_CASE("library with tags", "[unit]") {
    assert(true);
}
```

Running bazel-test-runner from `my_project/` will discover both tests with their tags and metadata.
