## ADDED Requirements

### Requirement: Test Enumeration
The system SHALL discover all Catch2 tests from Bazel targets in the current project.

#### Scenario: Discover tests successfully
- **WHEN** the user runs the enumeration command
- **THEN** the system queries Bazel for Catch2 test targets
- **AND** the system extracts test names, tags, and source locations
- **AND** all discovered tests are displayed in the TUI

#### Scenario: Handle no tests found
- **WHEN** no Catch2 tests are found in the project
- **THEN** the system displays a helpful message indicating no tests were found
- **AND** the system suggests checking Bazel configuration

### Requirement: Test Filtering
The system SHALL allow users to filter tests by name and tags.

#### Scenario: Search by test name
- **WHEN** the user enters a search query in the name filter
- **THEN** the TUI displays only tests whose names match the query
- **AND** matching is case-insensitive
- **AND** matching supports partial string matching

#### Scenario: Filter by tags
- **WHEN** the user selects one or more tags from available tags
- **THEN** the TUI displays only tests that have all selected tags
- **AND** the available tags list is populated from discovered tests

#### Scenario: Combine filters
- **WHEN** the user applies both name and tag filters
- **THEN** the TUI displays tests matching both criteria
- **AND** clear indicators show which filters are active

### Requirement: TUI Display
The system SHALL provide an interactive terminal UI for browsing tests.

#### Scenario: Display test list
- **WHEN** tests are discovered and filtered
- **THEN** the TUI displays a scrollable list of test cards
- **AND** each test card shows the test name, tags, and source file location
- **AND** the test list updates in real-time as filters change

#### Scenario: Navigate test list
- **WHEN** the user uses keyboard navigation (arrow keys, j/k)
- **THEN** the TUI highlights the currently selected test
- **AND** users can scroll through large test lists

#### Scenario: Clear filters
- **WHEN** the user clears all filters
- **THEN** the TUI displays all discovered tests
- **AND** filter controls return to their default state

### Requirement: Test Metadata
The system SHALL extract and display relevant metadata for each Catch2 test.

#### Scenario: Extract test metadata
- **WHEN** discovering tests
- **THEN** the system extracts the test name from the TEST_CASE macro
- **AND** the system extracts all tags defined in the TEST_CASE
- **AND** the system determines the source file and line number

#### Scenario: Display metadata in TUI
- **WHEN** a test is displayed in the TUI
- **THEN** the test name is prominently shown
- **AND** tags are displayed as badges/chips
- **AND** source file location is shown as a clickable or copyable reference
