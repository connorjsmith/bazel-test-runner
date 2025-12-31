# Change: Add Bazel Test Execution via TUI

## Why
Users need to run Catch2 tests directly from the TUI interface to iterate faster without leaving the application. Currently, users can only browse and filter tests but must manually run Bazel commands in a separate terminal.

## What Changes
- Implement Bazel test execution functionality to run selected tests
- Add asynchronous test execution with progress indicators
- Create a separate panel to display test status (running, passed, failed) and runtime
- Support running both individual tests (selected) and all filtered tests
- Integrate execution controls into the existing TUI navigation

## Impact
- Affected specs: New capability `test-execution`
- Affected code: TUI components (App.tsx, TestList.tsx), new execution service module, types
- UI changes: Add execution panel, keyboard shortcuts for running tests
