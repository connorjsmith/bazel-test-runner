# Test Workspace for bazel-test-runner

This is a sample Bazel workspace with Catch2 v3 tests for testing the bazel-test-runner tool's test discovery and filtering capabilities.

## Requirements

- Bazel 8.5.0 or later
- C++20 compatible compiler

## Building

Build all tests:
```bash
bazel build //...
```

Build specific test:
```bash
bazel build //src:basic_test
```

## Running Tests

Run all tests:
```bash
bazel test //...
```

Run specific test:
```bash
bazel test //src:basic_test
```

Run tests with verbose output:
```bash
bazel test //src:basic_test --test_output=all
```

## Discovering Test Targets

List all test targets (what bazel-test-runner discovers):
```bash
bazel query 'kind(.*_test, //...)'
```

## Test Structure

This workspace contains 3 test files demonstrating different Catch2 features:

- **basic_test.cpp**: Basic test cases without tags (3 test cases)
- **math_test.cpp**: Test cases with single tags (math, arithmetic, geometry) (3 test cases)
- **integration_test.cpp**: Test cases with multiple tags and nested sections (5 test cases)

**Total test cases: 11**

### Test Cases Overview

**basic_test.cpp** (no tags):
- Basic string operations
- Basic arithmetic
- Boolean operations

**math_test.cpp** (single tags):
- Factorial calculations `[math]`
- Basic arithmetic operations `[arithmetic]`
- Geometry area calculations `[geometry]`

**integration_test.cpp** (multiple tags):
- String vector operations `[unit][string]`
- Integer vector sorting `[unit][algorithm]`
- API response parsing `[integration][api]`
- Database connection simulation `[integration][database]`
- Slow operation simulation `[integration][slow]`

## Using with bazel-test-runner

From the parent directory (bazel-test-runner root), run:
```bash
cd test/test-workspace
bazel build //...
```

Then use bazel-test-runner to discover and filter tests:
```bash
bun run src/index.tsx
```
