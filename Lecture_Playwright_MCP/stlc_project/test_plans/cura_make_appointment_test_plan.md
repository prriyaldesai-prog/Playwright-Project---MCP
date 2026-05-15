# Test Plan: CURA Healthcare - Make Appointment

| Field | Value |
|-------|-------|
| **Version** | 1.0 |
| **Author** | QA Automation Team |
| **Date** | 2026-03-25 |
| **Environment** | Production (katalon-demo-cura.herokuapp.com) |
| **Browser** | Chromium, Firefox, WebKit |

---

## 1. Introduction

This test plan describes the testing approach for the **CURA Healthcare - Make Appointment** feature. It outlines the scope, test strategy, resources, schedule, and deliverables for verifying the end-to-end appointment booking flow.

## 2. Objectives

- Verify the complete appointment booking flow works as expected (homepage → login → form → confirmation)
- Ensure all form elements (Facility dropdown, Readmission checkbox, Healthcare Program radio buttons, Visit Date picker, Comment field) function correctly
- Validate the confirmation page displays accurate appointment details
- Verify navigation links (Home, History, Profile, Logout) work post-login

## 3. Scope

### In Scope
- Homepage navigation and "Make Appointment" CTA
- Login authentication with valid credentials (John Doe / ThisIsNotAPassword)
- Appointment form: Facility selection, Hospital readmission checkbox, Healthcare Program radio buttons, Visit Date datepicker, Comment text area
- Form submission via "Book Appointment" button
- Appointment Confirmation page validation (Facility, Readmission, Program, Date, Comment)
- "Go to Homepage" link on confirmation page

### Out of Scope
- User registration / account creation
- Backend database verification of appointment records
- Payment processing
- Performance/load testing
- Mobile-specific responsive testing

## 4. Test Strategy

### Test Approach
- **Automation Tool:** Playwright with @playwright/test
- **Test Type:** End-to-end functional testing
- **Browser:** Chromium, Firefox, WebKit
- **Environment:** Production (katalon-demo-cura.herokuapp.com)

### Test Levels
- Smoke Testing (critical happy path)
- Functional Testing (all form elements and combinations)
- Negative Testing (invalid inputs, empty required fields)

## 5. Test Environment

| Component | Details |
|-----------|---------|
| Application URL | https://katalon-demo-cura.herokuapp.com/ |
| Login URL | https://katalon-demo-cura.herokuapp.com/profile.php#login |
| Appointment URL | https://katalon-demo-cura.herokuapp.com/#appointment |
| Confirmation URL | https://katalon-demo-cura.herokuapp.com/appointment.php#summary |
| Browser | Chromium, Firefox, WebKit |
| OS | Cross-platform (Node.js) |
| Framework | Playwright v1.58+ |
| Reporter | HTML + JSON |

## 6. Entry Criteria

- Application is deployed and accessible at the production URL
- Test credentials are valid (John Doe / ThisIsNotAPassword)
- Test environment (Playwright) is configured
- Test cases are reviewed and approved

## 7. Exit Criteria

- All planned test cases executed
- All critical/high priority defects resolved
- Test report generated and reviewed
- No open blockers

## 8. Test Cases Summary

### TC-001: Successful Appointment Booking (Happy Path - Smoke)
| Field | Details |
|-------|---------|
| **TC ID** | TC-001 |
| **Title** | Verify successful appointment booking end-to-end |
| **Priority** | High |
| **Category** | Smoke |
| **Preconditions** | User is on the CURA Healthcare homepage |
| **Steps** | 1. Navigate to `https://katalon-demo-cura.herokuapp.com/` <br> 2. Click "Make Appointment" button <br> 3. Enter Username: `John Doe` <br> 4. Enter Password: `ThisIsNotAPassword` <br> 5. Click "Login" button <br> 6. Select Facility: `Tokyo CURA Healthcare Center` <br> 7. Leave "Apply for hospital readmission" unchecked <br> 8. Select Healthcare Program: `Medicare` <br> 9. Enter Visit Date: `25/03/2026` <br> 10. Enter Comment: `Regular checkup appointment` <br> 11. Click "Book Appointment" button |
| **Expected Result** | Appointment Confirmation page displays with: <br> - Facility: `Tokyo CURA Healthcare Center` <br> - Apply for hospital readmission: `No` <br> - Healthcare Program: `Medicare` <br> - Visit Date: `25/03/2026` <br> - Comment: `Regular checkup appointment` |

### TC-002: Appointment Booking with Hongkong Facility
| Field | Details |
|-------|---------|
| **TC ID** | TC-002 |
| **Title** | Verify appointment booking with Hongkong CURA Healthcare Center |
| **Priority** | Medium |
| **Category** | Functional |
| **Preconditions** | User is logged in and on the Make Appointment page |
| **Steps** | 1. Select Facility: `Hongkong CURA Healthcare Center` <br> 2. Check "Apply for hospital readmission" <br> 3. Select Healthcare Program: `Medicaid` <br> 4. Enter Visit Date: `30/03/2026` <br> 5. Enter Comment: `Follow-up visit` <br> 6. Click "Book Appointment" |
| **Expected Result** | Confirmation page displays: <br> - Facility: `Hongkong CURA Healthcare Center` <br> - Apply for hospital readmission: `Yes` <br> - Healthcare Program: `Medicaid` <br> - Visit Date: `30/03/2026` |

### TC-003: Appointment Booking with Seoul Facility and None Program
| Field | Details |
|-------|---------|
| **TC ID** | TC-003 |
| **Title** | Verify appointment booking with Seoul facility and "None" healthcare program |
| **Priority** | Medium |
| **Category** | Functional |
| **Preconditions** | User is logged in and on the Make Appointment page |
| **Steps** | 1. Select Facility: `Seoul CURA Healthcare Center` <br> 2. Leave "Apply for hospital readmission" unchecked <br> 3. Select Healthcare Program: `None` <br> 4. Enter Visit Date: `01/04/2026` <br> 5. Leave Comment empty <br> 6. Click "Book Appointment" |
| **Expected Result** | Confirmation page displays: <br> - Facility: `Seoul CURA Healthcare Center` <br> - Apply for hospital readmission: `No` <br> - Healthcare Program: `None` <br> - Visit Date: `01/04/2026` <br> - Comment: (empty) |

### TC-004: Appointment Booking with Hospital Readmission Checked
| Field | Details |
|-------|---------|
| **TC ID** | TC-004 |
| **Title** | Verify "Apply for hospital readmission" checkbox reflects correctly |
| **Priority** | High |
| **Category** | Functional |
| **Preconditions** | User is logged in and on the Make Appointment page |
| **Steps** | 1. Select any Facility <br> 2. Check "Apply for hospital readmission" checkbox <br> 3. Select any Healthcare Program <br> 4. Enter a valid Visit Date <br> 5. Click "Book Appointment" |
| **Expected Result** | Confirmation page shows `Apply for hospital readmission: Yes` |

### TC-005: Verify Confirmation Page "Go to Homepage" Link
| Field | Details |
|-------|---------|
| **TC ID** | TC-005 |
| **Title** | Verify "Go to Homepage" link on the confirmation page redirects correctly |
| **Priority** | Medium |
| **Category** | Functional |
| **Preconditions** | User has successfully booked an appointment and is on the confirmation page |
| **Steps** | 1. Click "Go to Homepage" link on the confirmation page |
| **Expected Result** | User is redirected to the CURA Healthcare homepage (`https://katalon-demo-cura.herokuapp.com/`) |

## 9. Risk Assessment

| Risk | Impact | Mitigation |
|------|--------|-----------|
| Application downtime (Heroku free tier) | High | Retry after delay, use stable test windows |
| Datepicker calendar blocking form submit | Medium | Dismiss via Escape key or JS before clicking Book Appointment |
| Flaky tests due to network latency | Medium | Implement proper waits, use `waitForURL` assertions |
| Environment differences across browsers | Medium | Use consistent Playwright browser versions |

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
