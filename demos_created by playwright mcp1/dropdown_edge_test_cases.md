# Test Cases: The Internet - Dropdown Feature Edges

| Field | Value |
|-------|-------|
| **Version** | 1.0.0 |
| **Author** | Antigravity AI |
| **Date** | 2026-03-19 |
| **Total Test Cases** | 5 |

---

## Test Cases

### TC-EDGE-001: Keyboard Navigation Selection
| Field | Description |
|-------|-------------|
| **TC ID** | TC-EDGE-001 |
| **Title** | Verify selection using keyboard navigation only |
| **Preconditions** | Browser is open and at the Dropdown page |
| **Steps** | 1. Press `Tab` key until the dropdown is focused.<br>2. Press `ArrowDown` key.<br>3. Press `Enter` key. |
| **Expected Result** | "Option 1" should be selected and visible. |
| **Priority** | High |
| **Category** | Functional / Accessibility |
| **Spec File** | `dropdown_keyboard.spec.js` |

---

### TC-EDGE-002: Reset on Page Reload
| Field | Description |
|-------|-------------|
| **TC ID** | TC-EDGE-002 |
| **Title** | Verify dropdown resets to default state on page reload |
| **Preconditions** | "Option 1" is currently selected |
| **Steps** | 1. Reload the page using `page.reload()` or the browser reload button. |
| **Expected Result** | The dropdown should reset to "Please select an option" as the selected value. |
| **Priority** | Medium |
| **Category** | Functional |
| **Spec File** | `dropdown_reload.spec.js` |

---

### TC-EDGE-003: Selection Persistence on Browser History Navigation
| Field | Description |
|-------|-------------|
| **TC ID** | TC-EDGE-003 |
| **Title** | Verify selection state when navigating back to the page |
| **Preconditions** | Page is open |
| **Steps** | 1. Select "Option 2".<br>2. Navigate to another URL (e.g., `https://the-internet.herokuapp.com/`).<br>3. Use the browser's "Back" button to return. |
| **Expected Result** | The dropdown should ideally reflect the previous selection or the default state (standard behavior is reset for static pages). |
| **Priority** | Low |
| **Category** | Functional |
| **Spec File** | `dropdown_nav.spec.js` |

---

### TC-EDGE-004: Disabled Option Interaction (Negative)
| Field | Description |
|-------|-------------|
| **TC ID** | TC-EDGE-004 |
| **Title** | Verify the placeholder option cannot be re-selected once disabled |
| **Preconditions** | "Option 1" is selected |
| **Steps** | 1. Attempt to select "Please select an option" programmatically via value "" or via UI interaction. |
| **Expected Result** | The selection should not change, and the option should remain disabled/unclickable. |
| **Priority** | High |
| **Category** | Negative |
| **Spec File** | `dropdown_negative.spec.js` |

---

### TC-EDGE-005: Rapid Selection Change (Stress)
| Field | Description |
|-------|-------------|
| **TC ID** | TC-EDGE-005 |
| **Title** | Verify stability during rapid selection changes |
| **Preconditions** | Page is open |
| **Steps** | 1. Programmatically switch between "Option 1" and "Option 2" 20 times with 10ms intervals. |
| **Expected Result** | UI remains stable and final selection matches the last triggered choice. |
| **Priority** | Medium |
| **Category** | Functional / Stress |
| **Spec File** | `dropdown_stress.spec.js` |

---

## Summary

| Priority | Count |
|----------|-------|
| High | 2 |
| Medium | 2 |
| Low | 1 |
| **Total** | **5** |

| Category | Count |
|----------|-------|
| Smoke | 0 |
| Functional | 4 |
| Negative | 1 |
