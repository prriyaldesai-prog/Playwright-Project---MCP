# Test Plan: VWO Login Page

| Field | Value |
|-------|-------|
| **Version** | 1.0 |
| **Author** | QA Team |
| **Date** | 2026-03-18 |
| **Environment** | Production (app.vwo.com) |
| **Browser** | Chromium, Firefox, WebKit |

---

## 1. Introduction

This test plan describes the testing approach for **VWO Login Page**. It outlines the scope, test strategy, resources, schedule, and deliverables for the testing effort.

## 2. Objectives

- Verify core functionality works as expected
- Identify defects before production release
- Ensure user flows are complete and error-free
- Validate UI elements and navigation

## 3. Scope

### In Scope
- Login via Email/Password authentication
- Remember me functionality
- Password visibility toggle
- "Forgot Password?" redirection
- Third-party SSO authentications (Google, generic SSO, Passkey placeholders/redirections)
- Informational Links (Privacy Policy, Terms, Free Trial)

### Out of Scope
- Backend performance and rate-limiting validation
- The complete end-to-end functionality post-login (inside the VWO dashboard)
- Account creation and backend database changes for Free Trial
- Advanced Passkey registration details

## 4. Test Strategy

### Test Approach
- **Automation Tool:** Playwright with @playwright/test
- **Test Type:** End-to-end functional testing
- **Browser:** Chromium, Firefox, WebKit
- **Environment:** Production (app.vwo.com)

### Test Levels
- Smoke Testing (critical paths)
- Functional Testing (all features)
- Negative Testing (invalid inputs, error handling)

## 5. Test Environment

| Component | Details |
|-----------|---------|
| Application URL | https://app.vwo.com/#/login |
| Browser | Chromium, Firefox, WebKit |
| OS | Cross-platform (Node.js) |
| Framework | Playwright v1.58+ |
| Reporter | HTML + JSON |

## 6. Entry Criteria

- Application is deployed and accessible
- Test environment is configured
- Test data is available
- Test cases are reviewed and approved

## 7. Exit Criteria

- All planned test cases executed
- All critical/high priority defects resolved
- Test report generated and reviewed
- No open blockers

## 8. Test Cases Summary

- **TC01**: Verify successful login with valid credentials (email and password).
- **TC02**: Verify failed login with invalid/incorrect credentials and error messages.
- **TC03**: Verify "Toggle password visibility" shows and hides the password.
- **TC04**: Verify functionality of "Remember me" option to persist user session.
- **TC05**: Verify "Forgot Password?" redirects to the correct password recovery page.
- **TC06**: Verify "Sign in with Google" flow initialization.
- **TC07**: Verify "Sign in using SSO" flow initialization.
- **TC08**: Verify "Sign in with Passkey" flow initialization.
- **TC09**: Verify "Start a FREE TRIAL", "Privacy policy", and "Terms" links accurately navigate users.
- **TC10**: Verify login attempt with empty credentials to ensure correct validation errors.

## 9. Risk Assessment

| Risk | Impact | Mitigation |
|------|--------|-----------|
| Application downtime | High | Use stable test environment |
| Flaky tests | Medium | Implement proper waits, no retries |
| Environment differences | Medium | Use consistent browser version |
| Web Application Firewalls (Bot blocking)| High | Utilize specific headers/credentials if required for test automation |

## 10. Schedule

| Phase | Duration |
|-------|----------|
| Test Planning | 1 day |
| Test Case Design | 1 day |
| Test Execution | 1 day |
| Defect Reporting | Ongoing |
| Test Closure | 1 day |

## 11. Deliverables

- [x] Test Plan (this document)
- [ ] Test Cases Document
- [ ] Test Execution Report (HTML)
- [ ] Defect Reports (Jira tickets)
- [ ] Test Summary Report
