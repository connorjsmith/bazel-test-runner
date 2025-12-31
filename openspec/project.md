# Project Context

## Purpose
opentui-based CLI program for integrating with Bazel and Catch2 C++ unit tests. The program runs on projects that use Catch2 and Bazel (the tests themselves are not part of this project).

Core features:
- Enumerate all tests with search/filter capabilities (test names and tags)
- Run selected tests
- Open the source files that define tests in preferred/system editor

## Tech Stack
- Bun (package manager)
- @opencode-ai/plugin (AI development assistant integration)
- OpenSpec (spec-driven development workflow)
- opentui/react (React-based TUI framework for CLI interfaces)
- Bazel (build system - target integration)
- Catch2 (C++ test framework - parsing and integration)

## Project Conventions

### Code Style
- TypeScript/JavaScript (for CLI and TUI)
- Modern async/await patterns
- Clear command-line interfaces with helpful error messages
- Modular design for test discovery, filtering, and execution

### Architecture Patterns
OpenSpec-driven development:
- Specs define what IS built (specs/)
- Changes define what SHOULD change (changes/)
- Archive stores completed work (changes/archive/)

### Testing Strategy
- Unit tests for CLI components and TUI rendering
- Integration tests with Bazel test discovery
- Manual testing with actual Catch2 projects

### Git Workflow
- Feature development starts with change proposals
- Specs are truth, changes are proposals
- Archive changes after deployment

## Domain Context
- Bazel targets: tests are defined as Bazel targets with specific rules
- Catch2 tests: C++ tests with TEST_CASE macros, can have tags
- Test enumeration: Parse Bazel query output or use Bazel test discovery
- Test filtering: Search by test name (string match) and tags (metadata)
- Test execution: Invoke Bazel to run specific targets
- Source file location: Need to map test names back to their source files

## Important Constraints
- All changes require proposals (except simple bug fixes, typos, formatting)
- Validate proposals with `openspec validate <id> --strict` before implementation
- Archive changes after deployment with `openspec archive <change-id>`

## External Dependencies
- OpenSpec CLI (for spec management)
- OpenCode AI (for AI-assisted development)
- opentui (TUI library)
- Bazel (must be installed and available in PATH on user's system)
- Catch2 (used by target projects, not direct dependency)
