# Test Cases: CURA Healthcare - Make Appointment

| Field | Value |
|-------|-------|
| **Version** | 1.0 |
| **Author** | QA Automation Team |
| **Date** | 2026-03-25 |
| **Total Test Cases** | 10 |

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

### TC-001: Successful Appointment Booking (End-to-End Happy Path)
| Field | Details |
|-------|---------|
| **TC ID** | TC-001 |
| **Title** | Verify successful appointment booking from homepage through confirmation |
| **Preconditions** | Browser is open; no user is logged in |
| **Steps** | 1. Navigate to `https://katalon-demo-cura.herokuapp.com/` <br> 2. Verify homepage loads with heading "CURA Healthcare Service" <br> 3. Click on the "Make Appointment" button <br> 4. Verify the Login page loads with heading "Login" <br> 5. Enter Username: `John Doe` <br> 6. Enter Password: `ThisIsNotAPassword` <br> 7. Click the "Login" button <br> 8. Verify the Make Appointment form page loads <br> 9. Select Facility: `Tokyo CURA Healthcare Center` <br> 10. Leave "Apply for hospital readmission" unchecked <br> 11. Select Healthcare Program: `Medicare` (radio button) <br> 12. Enter Visit Date: `25/03/2026` using the datepicker <br> 13. Enter Comment: `Regular checkup appointment` <br> 14. Click "Book Appointment" button |
| **Expected Result** | Appointment Confirmation page displays with: <br> - Heading: "Appointment Confirmation" <br> - Message: "Please be informed that your appointment has been booked as following:" <br> - Facility: `Tokyo CURA Healthcare Center` <br> - Apply for hospital readmission: `No` <br> - Healthcare Program: `Medicare` <br> - Visit Date: `25/03/2026` <br> - Comment: `Regular checkup appointment` <br> - "Go to Homepage" link is visible |
| **Priority** | High |
| **Category** | Smoke |
| **Spec File** | `cura_appointment.spec.js` |

---

### TC-002: Appointment with Hongkong Facility and Medicaid Program
| Field | Details |
|-------|---------|
| **TC ID** | TC-002 |
| **Title** | Verify appointment booking with Hongkong CURA Healthcare Center and Medicaid |
| **Preconditions** | User is logged in and on the Make Appointment page |
| **Steps** | 1. Select Facility: `Hongkong CURA Healthcare Center` from dropdown <br> 2. Check the "Apply for hospital readmission" checkbox <br> 3. Select Healthcare Program: `Medicaid` (radio button) <br> 4. Enter Visit Date: `30/03/2026` <br> 5. Enter Comment: `Follow-up visit after surgery` <br> 6. Click "Book Appointment" button |
| **Expected Result** | Confirmation page displays: <br> - Facility: `Hongkong CURA Healthcare Center` <br> - Apply for hospital readmission: `Yes` <br> - Healthcare Program: `Medicaid` <br> - Visit Date: `30/03/2026` <br> - Comment: `Follow-up visit after surgery` |
| **Priority** | Medium |
| **Category** | Functional |
| **Spec File** | `cura_appointment.spec.js` |

---

### TC-003: Appointment with Seoul Facility and None Program
| Field | Details |
|-------|---------|
| **TC ID** | TC-003 |
| **Title** | Verify appointment booking with Seoul facility and "None" healthcare program |
| **Preconditions** | User is logged in and on the Make Appointment page |
| **Steps** | 1. Select Facility: `Seoul CURA Healthcare Center` from dropdown <br> 2. Leave "Apply for hospital readmission" unchecked <br> 3. Select Healthcare Program: `None` (radio button) <br> 4. Enter Visit Date: `01/04/2026` <br> 5. Leave Comment field empty <br> 6. Click "Book Appointment" button |
| **Expected Result** | Confirmation page displays: <br> - Facility: `Seoul CURA Healthcare Center` <br> - Apply for hospital readmission: `No` <br> - Healthcare Program: `None` <br> - Visit Date: `01/04/2026` <br> - Comment: (empty/blank) |
| **Priority** | Medium |
| **Category** | Functional |
| **Spec File** | `cura_appointment.spec.js` |

---

### TC-004: Hospital Readmission Checkbox Reflects "Yes" on Confirmation
| Field | Details |
|-------|---------|
| **TC ID** | TC-004 |
| **Title** | Verify "Apply for hospital readmission" checkbox value is correctly displayed on confirmation |
| **Preconditions** | User is logged in and on the Make Appointment page |
| **Steps** | 1. Select any Facility <br> 2. Check the "Apply for hospital readmission" checkbox <br> 3. Select any Healthcare Program <br> 4. Enter a valid Visit Date <br> 5. Click "Book Appointment" button |
| **Expected Result** | Confirmation page shows: <br> - Apply for hospital readmission: `Yes` |
| **Priority** | High |
| **Category** | Functional |
| **Spec File** | `cura_appointment.spec.js` |

---

### TC-005: Verify "Go to Homepage" Link on Confirmation Page
| Field | Details |
|-------|---------|
| **TC ID** | TC-005 |
| **Title** | Verify "Go to Homepage" link on confirmation page redirects to the homepage |
| **Preconditions** | User has successfully booked an appointment and is on the Appointment Confirmation page |
| **Steps** | 1. Verify the "Go to Homepage" link is present on the confirmation page <br> 2. Click the "Go to Homepage" link |
| **Expected Result** | User is redirected to `https://katalon-demo-cura.herokuapp.com/` <br> The homepage heading "CURA Healthcare Service" is visible |
| **Priority** | Medium |
| **Category** | Functional |
| **Spec File** | `cura_appointment.spec.js` |

---

### TC-006: Verify Facility Dropdown Contains All Three Options
| Field | Details |
|-------|---------|
| **TC ID** | TC-006 |
| **Title** | Verify the Facility dropdown lists all three healthcare centers |
| **Preconditions** | User is logged in and on the Make Appointment page |
| **Steps** | 1. Click on the Facility dropdown <br> 2. Verify the available options |
| **Expected Result** | Dropdown contains exactly three options: <br> - `Tokyo CURA Healthcare Center` <br> - `Hongkong CURA Healthcare Center` <br> - `Seoul CURA Healthcare Center` <br> Default selected option is `Tokyo CURA Healthcare Center` |
| **Priority** | Medium |
| **Category** | Functional |
| **Spec File** | `cura_appointment_form.spec.js` |

---

### TC-007: Verify Healthcare Program Radio Buttons Are Mutually Exclusive
| Field | Details |
|-------|---------|
| **TC ID** | TC-007 |
| **Title** | Verify only one Healthcare Program radio button can be selected at a time |
| **Preconditions** | User is logged in and on the Make Appointment page |
| **Steps** | 1. Verify "Medicare" radio button is selected by default <br> 2. Select "Medicaid" radio button <br> 3. Verify "Medicare" is no longer selected <br> 4. Select "None" radio button <br> 5. Verify "Medicaid" is no longer selected |
| **Expected Result** | Only one radio button is selected at any given time. Selecting a new option deselects the previous one. Default is `Medicare`. |
| **Priority** | Medium |
| **Category** | Functional |
| **Spec File** | `cura_appointment_form.spec.js` |

---

### TC-008: Booking Appointment Without Visit Date (Negative)
| Field | Details |
|-------|---------|
| **TC ID** | TC-008 |
| **Title** | Verify form behavior when Visit Date is left empty |
| **Preconditions** | User is logged in and on the Make Appointment page |
| **Steps** | 1. Select any Facility <br> 2. Select any Healthcare Program <br> 3. Leave the Visit Date field empty <br> 4. Click "Book Appointment" button |
| **Expected Result** | Either: <br> - A validation error is displayed requiring the Visit Date field <br> - Or the form does not submit and the user remains on the Make Appointment page |
| **Priority** | High |
| **Category** | Negative |
| **Spec File** | `cura_appointment_negative.spec.js` |

---

### TC-009: Verify Login with Invalid Credentials (Negative)
| Field | Details |
|-------|---------|
| **TC ID** | TC-009 |
| **Title** | Verify login fails with incorrect username and password |
| **Preconditions** | User is on the Login page (`profile.php#login`) |
| **Steps** | 1. Enter Username: `invalid_user` <br> 2. Enter Password: `wrongpassword` <br> 3. Click the "Login" button |
| **Expected Result** | Login fails. An error message is displayed (e.g., "Login failed! Please ensure the username and password are valid."). User remains on the login page. |
| **Priority** | High |
| **Category** | Negative |
| **Spec File** | `cura_login_negative.spec.js` |

---

### TC-010: Verify Appointment Appears in History After Booking
| Field | Details |
|-------|---------|
| **TC ID** | TC-010 |
| **Title** | Verify the booked appointment is recorded in the appointment history |
| **Preconditions** | User has successfully booked at least one appointment |
| **Steps** | 1. After booking an appointment, click "Go to Homepage" <br> 2. Open the navigation menu (hamburger icon) <br> 3. Click on "History" link <br> 4. Verify the history page displays the booked appointment details |
| **Expected Result** | The History page (`history.php#history`) loads and shows the appointment with correct Facility, Visit Date, and other details matching the most recent booking. |
| **Priority** | High |
| **Category** | Functional |
| **Spec File** | `cura_appointment_history.spec.js` |

---

## Summary

| Priority | Count |
|----------|-------|
| High | 5 |
| Medium | 5 |
| Low | 0 |
| **Total** | **10** |

| Category | Count |
|----------|-------|
| Smoke | 1 |
| Functional | 7 |
| Negative | 2 |
