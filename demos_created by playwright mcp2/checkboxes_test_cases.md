# Test Cases: The Internet - Checkboxes

| Field | Value |
|-------|-------|
| **Version** | 1.0.0 |
| **Author** | Antigravity AI |
| **Date** | 2026-03-24 |
| **Total Test Cases** | 5 |

---

## Test Case Format

Each test case follows this structure:

| Field | Description |
|-------|-------------|
| **TC ID** | Unique identifier (TC-001, TC-002, ...) |
| **Title** | Brief description of what is tested |
| **Preconditions** | What must be true before the test |
| **Steps** | Step-by-step instructions |
| **Expected Result** | What should happen |
| **Priority** | High / Medium / Low |
| **Category** | Smoke / Functional / Negative |
| **Spec File** | Corresponding Playwright spec file |

---

## Test Cases

| TC ID | Title | Preconditions | Steps | Expected Result | Priority | Category | Spec File |
|-------|-------|---------------|-------|-----------------|----------|----------|-----------|
| **TC-001** | Verify Default Selection State | Navigate to https://the-internet.herokuapp.com/checkboxes | 1. Observe Checkbox 1.<br>2. Observe Checkbox 2. | Checkbox 1 is unchecked.<br>Checkbox 2 is checked. | High | Smoke | `checkboxes.spec.ts` |
| **TC-002** | Check an Unchecked Checkbox | Navigate to https://the-internet.herokuapp.com/checkboxes | 1. Click on Checkbox 1.<br>2. Verify state. | Checkbox 1 becomes checked. | High | Functional | `checkboxes.spec.ts` |
| **TC-003** | Uncheck a Checked Checkbox | Navigate to https://the-internet.herokuapp.com/checkboxes | 1. Click on Checkbox 2.<br>2. Verify state. | Checkbox 2 becomes unchecked. | High | Functional | `checkboxes.spec.ts` |
| **TC-004** | Simultaneous Selection | Navigate to https://the-internet.herokuapp.com/checkboxes | 1. Check Checkbox 1.<br>2. Verify both checkboxes are checked. | Both Checkbox 1 and Checkbox 2 are checked. | Medium | Functional | `checkboxes.spec.ts` |
| **TC-005** | Edge Case: Rapid Toggle | Navigate to https://the-internet.herokuapp.com/checkboxes | 1. Click Checkbox 1 twice rapidly.<br>2. Verify state. | Checkbox 1 remains/returns to its initial unchecked state. | Medium | Functional | `checkboxes.spec.ts` |

---

## Summary

| Priority | Count |
|----------|-------|
| High | 3 |
| Medium | 2 |
| Low | 0 |
| **Total** | **5** |

| Category | Count |
|----------|-------|
| Smoke | 1 |
| Functional | 4 |
| Negative | 0 |
