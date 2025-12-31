## 1. Test Execution Service
- [x] 1.1 Create `runBazelTest()` function to execute individual tests with Catch2 filter
- [x] 1.2 Create `runAllBazelTests()` function to execute multiple tests
- [x] 1.3 Implement async execution wrapper with process spawning
- [x] 1.4 Parse Bazel output to extract pass/fail status and runtime
- [x] 1.5 Handle Bazel command errors and process failures

## 2. Execution State Management
- [x] 2.1 Define `TestExecution` interface for tracking test runs (status, runtime, output)
- [x] 2.2 Create execution state store/hook for managing active and completed executions
- [x] 2.3 Implement status updates (running → passed/failed)
- [x] 2.4 Add runtime calculation (start time to end time)

## 3. TUI Execution Panel
- [x] 3.1 Create `ExecutionPanel` component to display test statuses
- [x] 3.2 Display running test with progress indicator and elapsed time
- [x] 3.3 Display completed tests with pass/fail status and color coding
- [x] 3.4 Support multiple concurrent test displays
- [x] 3.5 Add panel to App.tsx layout (separate panel alongside test list)

## 4. Keyboard Integration
- [x] 4.1 Add keyboard handler for running selected test (Enter key)
- [x] 4.2 Add keyboard handler for running all filtered tests (Ctrl+R)
- [x] 4.3 Wire keyboard events to execution service calls
- [x] 4.4 Update TUI help text to include execution shortcuts

## 5. Type Definitions
- [x] 5.1 Define `TestExecutionStatus` enum (running, passed, failed)
- [x] 5.2 Define `TestExecution` interface with all required fields
- [x] 5.3 Export new types from types/test.ts

## 6. Integration Testing
- [x] 6.1 Verify single test execution completes correctly
- [x] 6.2 Verify multiple test execution works asynchronously
- [x] 6.3 Verify failed tests display proper error status
- [x] 6.4 Verify runtime calculation is accurate
- [x] 6.5 Test with real Catch2 test workspace

## 7. Documentation
- [x] 7.1 Update README.md with test execution usage
- [x] 7.2 Document keyboard shortcuts for running tests
- [x] 7.3 Update help text in TUI with execution controls
