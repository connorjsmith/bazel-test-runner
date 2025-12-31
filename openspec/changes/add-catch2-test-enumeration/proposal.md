# Change: Catch2 Test Enumeration and Filtering TUI

## Why
Users need an interactive way to discover, search, filter, and view Catch2 tests in Bazel projects to efficiently find and run specific tests.

## What Changes
- Implement Bazel+Catch2 test enumeration to discover all available tests
- Add search and filtering capabilities (test name and tag-based)
- Create opentui/react TUI interface for browsing tests
- Display test metadata (name, tags, source file location)

## Impact
- Affected specs: New capability `test-discovery`
- Affected code: Core test discovery and TUI rendering modules
