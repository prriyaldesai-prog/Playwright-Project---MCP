# Test Cases: VWO Login Page (Negative Testing)

| Field | Value |
|-------|-------|
| **Version** | 1.0 |
| **Author** | QA Team |
| **Date** | 2026-03-18 |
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

### TC-001: Invalid Login with Incorrect Standard Credentials
| Field | Details |
|-------|---------|
| **TC ID** | TC-001 |
| **Title** | Verify login fails with unregistered or incorrect email and password |
| **Preconditions** | User is on the VWO login page (`https://app.vwo.com/#/login`) |
| **Steps** | 1. Enter an unregistered email (e.g., `invalid_user@dummy.com`) <br> 2. Enter an incorrect password (e.g., `WrongPass123!`) <br> 3. Click on the "Sign in" button |
| **Expected Result** | An error message stating "That email address and password doesn't match" (or similar inline validation) should be displayed, and login is blocked. |
| **Priority** | High |
| **Category** | Negative |
| **Spec File** | `login.spec.js` |

### TC-002: Invalid Login with Arabic Characters
| Field | Details |
|-------|---------|
| **TC ID** | TC-002 |
| **Title** | Verify login handles Arabic characters in the input fields |
| **Preconditions** | User is on the VWO login page (`https://app.vwo.com/#/login`) |
| **Steps** | 1. Enter an email containing Arabic text (e.g., `مستخدم@example.com`) <br> 2. Enter a password with Arabic text (e.g., `كلمةمرور١٢٣`) <br> 3. Click on the "Sign in" button |
| **Expected Result** | The application should gracefully reject the input, display a clear error message (either invalid format or incorrect credentials depending on validation), and not crash. |
| **Priority** | High |
| **Category** | Negative |
| **Spec File** | `login_i18n.spec.js` |

### TC-003: Invalid Login with Chinese Characters
| Field | Details |
|-------|---------|
| **TC ID** | TC-003 |
| **Title** | Verify login handles Chinese (Mandarin) characters in the input fields |
| **Preconditions** | User is on the VWO login page (`https://app.vwo.com/#/login`) |
| **Steps** | 1. Enter an email containing Chinese text (e.g., `测试@example.com`) <br> 2. Enter a password with Chinese text (e.g., `密码一二三`) <br> 3. Click on the "Sign in" button |
| **Expected Result** | The application should gracefully reject the input, display a valid error message, and ensure backend systems correctly process the unicode characters without errors. |
| **Priority** | High |
| **Category** | Negative |
| **Spec File** | `login_i18n.spec.js` |

### TC-004: Invalid Login with Missing Credentials
| Field | Details |
|-------|---------|
| **TC ID** | TC-004 |
| **Title** | Verify login validation triggers when email and password fields are left blank |
| **Preconditions** | User is on the VWO login page (`https://app.vwo.com/#/login`) |
| **Steps** | 1. Leave the email field empty <br> 2. Leave the password field empty <br> 3. Click on the "Sign in" button |
| **Expected Result** | Focus should shift to the required fields, and front-end validation error messages (e.g., "Please enter a valid email address", "Please enter password") should appear. |
| **Priority** | High |
| **Category** | Negative |
| **Spec File** | `login.spec.js` |

### TC-005: Invalid Login via Dummy/Malicious Input (SQL injection simulation)
| Field | Details |
|-------|---------|
| **TC ID** | TC-005 |
| **Title** | Verify login prevents basic SQL/Script injection attempts in input |
| **Preconditions** | User is on the VWO login page (`https://app.vwo.com/#/login`) |
| **Steps** | 1. Enter a dummy SQL injection payload in the email field (e.g., `' OR 1=1 --`) <br> 2. Enter a random dummy password (e.g., `pass`) <br> 3. Click on the "Sign in" button |
| **Expected Result** | The input must be sanitized; login must fail, returning standard incorrect credential errors rather than database errors or bypassing authentication. |
| **Priority** | High |
| **Category** | Negative (Security) |
| **Spec File** | `login_security.spec.js` |

---

## Summary

| Priority | Count |
|----------|-------|
| High | 5 |
| Medium | 0 |
| Low | 0 |
| **Total** | **5** |

| Category | Count |
|----------|-------|
| Smoke | 0 |
| Functional | 0 |
| Negative | 5 |
