# Test Cases: The Internet - Add/Remove Elements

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
| **TC-001** | Verify Initial Page State | Page loaded | 1. Navigate to URL.<br>2. Observe presence of "Delete" buttons. | "Add Element" button exists.<br>No "Delete" buttons visible. | High | Smoke | `add_remove.spec.ts` |
| **TC-002** | Add Single Element | Page loaded | 1. Click "Add Element" button once.<br>2. Observe page. | One "Delete" button appears. | High | Functional | `add_remove.spec.ts` |
| **TC-003** | Delete Single Element | One element added | 1. Click the "Delete" button. | The "Delete" button is removed. | High | Functional | `add_remove.spec.ts` |
| **TC-004** | Bulk Add Elements | Page loaded | 1. Click "Add Element" button 5 times.<br>2. Verify count of "Delete" buttons. | 5 "Delete" buttons are visible. | Medium | Functional | `add_remove.spec.ts` |
| **TC-005** | Bulk Remove Elements (Edge) | 5 elements added | 1. Click the last "Delete" button.<br>2. Click the remaining "Delete" buttons one by one. | Buttons are removed one by one until none remain. | Medium | Functional | `add_remove.spec.ts` |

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
