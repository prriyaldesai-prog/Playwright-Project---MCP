# [VWO-001] Bug: SQL Injection payload bypassed front-end validation / caused unexpected error state

**Issue Type:** 🐞 Bug  
**Priority:** 🔴 High (Security/Validation)  
**Status:** To Do  
**Assignee:** Unassigned  
**Reporter:** QA Automation Team  
**Labels:** `Security`, `Login`, `Negative-Testing`  
**Environment:** Production (`https://app.vwo.com/#/login`)

---

## 📝 Description

During negative testing (TC-005), inserting a common SQL injection payload into the Email Address field led to a test failure during our automation execution. The system must properly sanitize input and gracefully return a generic "invalid credentials" error message rather than failing abruptly or allowing the injection to alter the authentication query.

### 🔄 Steps to Reproduce
1. Navigate to the login page: `https://app.vwo.com/#/login`
2. Locate the "Email address" field.
3. Enter the following SQL injection payload: `' OR 1=1 --`
4. Enter any dummy password: `pass`
5. Click the "Sign in" button.

### ✅ Expected Result
The input is sanitized on the front-end or backend, and the system actively rejects the login attempt. A generic user-facing validation message such as `"Your email, password, IP address or location did not match"` is displayed immediately.

### ❌ Actual Result
*(Based on Playwright Automated Execution Failure)*
The expected standard error message was not successfully verified within the timeout window. The system may have triggered a WAF block (e.g., Cloudflare 403), experienced an unhandled backend exception, or the DOM altered unpredictably and bypassed the standard error notification flow.

---

## 📎 Attachments
- `tc005_execution_trace.json` (Playwright Trace - to be attached)
- `tests/vwo_invalid_login.spec.js` (Test script reference)

---

## 💡 Comments
**QA Team:** Needs developer investigation to ensure whether the injected characters are causing a 500 Internal Server error or if it's purely triggering an anti-bot WAF response. Please review backend telemetry for the timestamp `2026-03-18` for this payload.
