## ADDED Requirements

### Requirement: Test Execution Service
The system SHALL execute Catch2 tests via Bazel with asynchronous processing.

#### Scenario: Run a single test
- **WHEN** the user selects a test and triggers execution
- **THEN** the system invokes `bazel test` for the specific test target with Catch2 filter
- **AND** the execution runs asynchronously without blocking the TUI
- **AND** the system monitors the execution progress

#### Scenario: Run all filtered tests
- **WHEN** the user triggers execution of all filtered tests
- **THEN** the system invokes Bazel to run all visible tests
- **AND** tests execute asynchronously
- **AND** progress is tracked for each test

#### Scenario: Handle test execution failures
- **WHEN** a test fails during execution
- **THEN** the system captures the failure status
- **AND** the system displays failure information in the execution panel

### Requirement: Execution Status Display
The system SHALL display test execution status in a dedicated panel.

#### Scenario: Show running test status
- **WHEN** a test is currently executing
- **THEN** the execution panel displays the test name
- **AND** the panel shows a running indicator
- **AND** the panel displays elapsed time

#### Scenario: Show test completion result
- **WHEN** a test completes
- **THEN** the execution panel displays the result (passed or failed)
- **AND** the panel shows the total runtime
- **AND** the status is visually distinguishable (color-coded)

#### Scenario: Update multiple test statuses
- **WHEN** multiple tests are running or completing
- **THEN** the panel updates in real-time for each test
- **AND** completed tests remain visible with their results
- **AND** running tests continue to update their status

### Requirement: Keyboard Controls
The system SHALL provide keyboard shortcuts for test execution.

#### Scenario: Run selected test via keyboard
- **WHEN** the user presses a designated key (e.g., Enter) while a test is selected
- **THEN** the system initiates execution of the selected test
- **AND** the execution panel becomes visible
- **AND** test status updates appear in the panel

#### Scenario: Run all filtered tests via keyboard
- **WHEN** the user presses a designated key combination (e.g., Ctrl+R)
- **THEN** the system initiates execution of all filtered tests
- **AND** the execution panel shows progress for multiple tests

### Requirement: Bazel Integration
The system SHALL integrate with Bazel's test execution with proper Catch2 filtering.

#### Scenario: Execute single test with Catch2 filter
- **WHEN** running a single Catch2 test
- **THEN** the system constructs a Bazel command with Catch2 test filter
- **AND** the filter targets only the selected test within its target binary
- **AND** the command executes in the workspace directory

#### Scenario: Parse Bazel test output
- **WHEN** Bazel completes test execution
- **THEN** the system parses the exit code to determine pass/fail status
- **AND** the system extracts test runtime information from Bazel output

### Requirement: Execution State Management
The system SHALL maintain execution state for active and completed tests.

#### Scenario: Track running tests
- **WHEN** tests are executing
- **THEN** the system maintains a collection of active test executions
- **AND** each execution stores test metadata and current status
- **AND** each execution tracks start time for runtime calculation

#### Scenario: Update execution on completion
- **WHEN** a test execution completes
- **THEN** the system updates the execution status to passed or failed
- **AND** the system calculates and stores the total runtime
- **AND** the system stores any error output for failed tests

#### Scenario: Clear execution history
- **WHEN** the user filters tests or performs certain UI actions
- **THEN** the system clears previous execution results
- **AND** the execution panel resets to show no active executions
