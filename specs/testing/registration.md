# Registration End-to-End Test Plan

## Application Overview

Plan for the Automation Exercise registration journey at https://automationexercise.com. Live behavior was explored with Playwright MCP using the Chromium project and tests/seed.spec.ts setup. Signup/Login is at /login; successful initial signup opens /signup with Enter Account Information, then Create Account goes to /account_created. Continue returns home with an authenticated session and Delete Account permanently deletes the account. The email in the account-information form is prefilled and disabled. Required address/profile fields are marked with *; title, date of birth, newsletter, partner offers, company, and address 2 were observed as optional (a registration with these omitted succeeded). Duplicate signup displays the exact message 'Email Address already exist!'. A blank Create Account submission remained on /signup due browser-required fields. Use generated unique email addresses and delete every account created by a test; run tests independently across configured browsers without relying on a shared user. The planner seed leaves a logged-in session, so each registration scenario must establish a signed-out state before starting.

## Test Scenarios

### 1. Registration flow

**Seed:** `tests/seed.spec.ts`

#### 1.1. [P0] Register a new user and verify the authenticated account lifecycle

**File:** `tests/Signup/registration-account-lifecycle.spec.ts`

**Steps:**
  1. Establish a signed-out state, open Signup / Login, and verify the Login to your account and New User Signup! sections are visible.
    - expect: The Signup / Login page is displayed at /login.
  2. Enter a unique name and email in New User Signup! and submit Signup.
    - expect: The account-information form is displayed at /signup with the Enter Account Information heading.
    - expect: The name and email are carried forward; email is prefilled and disabled.
  3. Complete the profile with a valid password, title, birth date, required first/last name and address fields, country, state, city, zipcode, and mobile number; optionally set company, address 2, newsletter, and partner-offer preferences. Submit Create Account.
    - expect: The browser navigates to /account_created.
    - expect: The Account Created! heading and success copy are visible.
  4. Click Continue.
    - expect: The home page is displayed.
    - expect: The account is authenticated and the navigation exposes Logout, Delete Account, and the logged-in user name.
  5. Delete the account and verify the confirmation.
    - expect: The Account Deleted! heading and permanent-deletion confirmation are visible.
    - expect: The test leaves no created account behind.

#### 1.2. [P1] Register with only required profile fields

**File:** `tests/registration.spec.ts`

**Steps:**
  1. Start a new signup using a unique email and proceed to the account-information form.
    - expect: The Enter Account Information form is visible.
  2. Fill only starred required profile fields, leaving title, date of birth, newsletter, partner offers, company, and address 2 unset; submit Create Account.
    - expect: Registration succeeds and /account_created displays Account Created!.
    - expect: The observed non-starred fields are not required to create the account.
  3. Continue, confirm the signed-in state, and delete the test account.
    - expect: The home page shows the authenticated session before cleanup.
    - expect: The Account Deleted! confirmation is visible after cleanup.

#### 1.3. [P1] Reject an email address already used by an account

**File:** `tests/registration.spec.ts`

**Steps:**
  1. Create a disposable account through the normal registration flow using a unique email and complete required profile fields.
    - expect: The account is created successfully and can be continued to the authenticated home page.
  2. Open Signup / Login and submit the same email in New User Signup! with a name.
    - expect: The signup form reports exactly 'Email Address already exist!'.
    - expect: The duplicate attempt does not advance to the account-information form or create another account.
  3. Return to the authenticated account and delete the disposable account.
    - expect: The Account Deleted! confirmation is visible.

#### 1.4. [P2] Prevent account creation when required profile fields are missing

**File:** `tests/registration.spec.ts`

**Steps:**
  1. Start signup with a unique email and proceed to the account-information form.
    - expect: The Enter Account Information form is visible.
  2. Leave required profile fields empty and submit Create Account.
    - expect: Browser required-field validation prevents submission; the browser remains on /signup.
    - expect: The Account Created! page is not displayed.
