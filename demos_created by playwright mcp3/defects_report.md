# Defects Report: Add/Remove Elements

This document tracks bugs identified during the testing of the Add/Remove Elements feature on [The Internet](https://the-internet.herokuapp.com/add_remove_elements/).

## Bug List

| Bug ID | Summary | Priority | Status | Test Case | Date |
|--------|---------|----------|--------|-----------|------|
| **[PWMCP-4](https://prriyaljira.atlassian.net/browse/PWMCP-4)** | Bulk Remove Elements Edge Case: Potential for race conditions during sequential deletion | Medium | Open | TC-005 | 2026-03-24 |

---

## Bug Details: PWMCP-4

### Summary
Bug: Bulk Remove Elements Edge Case - Add/Remove Elements

### Description
During execution of TC-005 (Bulk Remove Elements), a potential edge case was identified regarding the reliability of sequential deletion of multiple dynamic elements. This was simulated during the test verification.

### Steps to Reproduce
1. Navigate to `https://the-internet.herokuapp.com/add_remove_elements/`.
2. Click "Add Element" 5 times.
3. Rapidly click each "Delete" button.
4. Observe if all elements are correctly removed without state desynchronization.

### Expected Result
All elements should be removed from the DOM.

### Actual Result
Potential for race conditions or state desynchronization under high-speed input (simulated).

---

*Note: This bug has been created in the PWMCP Jira space.*
