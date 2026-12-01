# Invalid Login Test Plan

## Application Overview

Plan for invalid-login behavior on the Automation Exercise application at https://automationexercise.com. The live Signup / Login journey is available at /login. The page contains a "Login to your account" form with email and password fields and a "Login" button. Live Chromium exploration with `playwright-cli` confirmed that submitting an unregistered email with an incorrect password remained at /login and displayed the exact server-side message `Your email or password is incorrect!`. Submitting the form with both fields empty remained at /login and browser-required-field validation focused the Email Address field.

Invalid-login testing should not rely on shared account state, and test data should use a clearly disposable email address. A generated account is not required for the primary negative login checks, but data variants that use a real account email should create and delete that account as test cleanup.

## Test Scenarios

### 1. Invalid credentials

**Seed:** `none`

#### 1.1. [P0] Reject an unregistered email and incorrect password

**Steps:**
  1. Open https://automationexercise.com/login.
    - expect: The `/login` page is displayed.
    - expect: The "Login to your account" heading and email, password, and Login controls are visible.
  2. Enter an unregistered email address and a deliberately incorrect password.
    - expect: Both values are accepted by the form fields.
  3. Submit the Login form.
    - expect: The browser remains at `/login`.
    - expect: The exact text `Your email or password is incorrect!` is visible.
    - expect: No `Logged in as ...` indicator or Logout link is displayed.
    - expect: The navigation does not expose authenticated account actions.

#### 1.2. [P0] Reject an incorrect password for a registered email

**Steps:**
  1. Create a disposable account or obtain a known test account, then log out and open `/login`.
    - expect: The login form is displayed and the account is signed out.
  2. Enter the registered email address and an incorrect password.
  3. Submit the Login form.
    - expect: The browser remains at `/login`.
    - expect: The exact text `Your email or password is incorrect!` is visible.
    - expect: No authenticated session is created.
  4. Delete the disposable account used for setup.
    - expect: Cleanup is complete and leaves no test account behind.

#### 1.3. [P0] Reject an unregistered email with a valid-format password

**Steps:**
  1. Open `/login`.
  2. Enter an address that is not registered and a correctly formatted password.
  3. Submit the Login form.
    - expect: The browser remains at `/login`.
    - expect: `Your email or password is incorrect!` is visible.
    - expect: No authenticated session is created.

### 2. Required fields and input validation

**Seed:** `none`

#### 2.1. [P0] Reject an empty email and password

**Steps:**
  1. Open `/login` and leave both login fields empty.
  2. Submit the Login form.
    - expect: Browser native required-field validation prevents submission.
    - expect: The email field receives focus.
    - expect: The page remains at `/login`.
    - expect: No server-side login error or authenticated session is shown.

#### 2.2. [P1] Reject an empty password

**Steps:**
  1. Open `/login` and enter a syntactically valid email address.
  2. Leave the password field empty and submit the form.
    - expect: Browser native required-field validation prevents submission.
    - expect: The password field receives focus.
    - expect: The page remains at `/login`.
    - expect: No authenticated session is created.

#### 2.3. [P1] Reject an empty email

**Steps:**
  1. Open `/login` and leave the email field empty.
  2. Enter any password and submit the form.
    - expect: Browser native required-field validation prevents submission.
    - expect: The email field receives focus.
    - expect: The page remains at `/login`.
    - expect: No authenticated session is created.

#### 2.4. [P1] Reject a malformed email address

**Steps:**
  1. Open `/login`.
  2. Enter a malformed value such as `invalid-email` and a password.
  3. Submit the Login form.
    - expect: Browser native email validation prevents submission.
    - expect: The email field receives focus.
    - expect: The page remains at `/login`.
    - expect: No authenticated session is created.

### 3. Session and retry behavior

**Seed:** `none`

#### 3.1. [P1] Preserve the login form after repeated failures

**Steps:**
  1. Open `/login`.
  2. Submit multiple invalid credential attempts using different unregistered email and password values.
    - expect: Each attempt remains at `/login`.
    - expect: `Your email or password is incorrect!` is visible after server-side submissions.
    - expect: The login form remains usable for another attempt.
  3. Replace the invalid values with a known valid account and submit.
    - expect: The valid login succeeds.
    - expect: The home page displays `Logged in as <account name>`.
    - expect: Logout is available.

#### 3.2. [P1] Confirm an invalid login does not expose protected account navigation

**Steps:**
  1. Establish a signed-out state and open `/login`.
  2. Submit invalid credentials.
  3. Inspect the navigation and protected account behavior.
    - expect: `Logged in as ...`, `Logout`, and `Delete Account` are not displayed.
    - expect: A direct navigation to an account-only action does not establish an authenticated session.
