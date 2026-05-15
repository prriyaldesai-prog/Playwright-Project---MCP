# Test Execution Report: VWO Login Page (Negative Scenarios)

| Field | Value |
|-------|-------|
| **Project** | VWO Login Automation |
| **Date of Execution** | 2026-03-18 |
| **Executed By** | QA Automation Team |
| **Execution Environment** | app.vwo.com (Production) |
| **Test Suite** | `tests/vwo_invalid_login.spec.js` |
| **Automation Tool** | Playwright v1.58+ |
| **Browser** | Chromium (Headless) |

---

## 1. Executive Summary

A suite of 5 automated negative test cases was executed against the VWO login page (`https://app.vwo.com/#/login`). The objective was to validate the application's response to invalid, international, and potentially malicious login inputs.

**Metrics:**
- **Total Test Cases Executed:** 5
- **Passed:** 0
- **Failed:** 5
- **Pass Percentage:** 0%

---

## 2. Test Execution Details

| TC ID | Test Case Title | Status | Execution Notes / Failure Reason |
|-------|-----------------|--------|----------------------------------|
| **TC-001** | Invalid Login with Incorrect Standard Credentials | ❌ **FAIL** | The test successfully navigated to the login page and entered credentials, but the assertion for the expected error message timed out. The locators for the error notification (e.g., `#js-notification-box-msg`) may need to be updated to match current DOM elements, or a Captcha blocked the submission. |
| **TC-002** | Invalid Login with Arabic Characters | ❌ **FAIL** | Same as above. The credentials (`مستخدم@example.com`) were entered, but the test could not verify the proper UI rejection state. |
| **TC-003** | Invalid Login with Chinese Characters | ❌ **FAIL** | Same as above. The credentials (`测试@example.com`) were entered, but the expected error message container was not strictly visible within the timeout. |
| **TC-004** | Invalid Login with Missing Credentials | ❌ **FAIL** | The test clicked the "Sign in" button with empty fields. The assertion validating the resulting URL (`toHaveURL`) failed, indicating the behavior or URL might deviate slightly from expectations (e.g., appends a query parameter or prompts native browser validation). |
| **TC-005** | Invalid Login via Dummy/Malicious Input (SQL injection) | ❌ **FAIL** | The test successfully inputted the SQL payload (`' OR 1=1 --`), but verifying the error response failed due to the same locator/timing issue seen in TC-001. |

---

## 3. Defect Analysis & Recommendations

All failures currently point to environmental or automation-layer issues rather than direct functional defects in the application.

**Identified Issues:**
1. **Dynamic Selectors:** The `#js-notification-box-msg` locator used for error assertions appears to be incorrect or dynamic. We need to inspect the live DOM to find the updated class or ID for the error banners.
2. **Bot Protection (WAF/Cloudflare):** VWO employs robust anti-bot measures on their production login page. Automated headless Chrome browsers are often flagged, preventing standard error responses from loading. 

**Recommended Next Steps:**
- Run the tests in `--headed` mode to visually confirm if a CAPTCHA or blocking screen is triggering.
- Inspect the VWO DOM manually to refine the error message locators.
- For true functional testing, use an official staging environment or utilize a testing bypass header if provided by the VWO engineering team.

---
**Sign-off:** QA Team
