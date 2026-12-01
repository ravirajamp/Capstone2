# AI Usage Log

Track: **Track B — VS Code + Portkey**

No credentials or personal data were included in prompts. Every AI result below was reviewed by a human before adoption.

| # | Tool / prompt | Produced | Accepted / changed / rejected | Reason |
|---|---|---|---|---|
| 1 | VS Code agent: build a Playwright POM framework for Automation Exercise | Initial POM and fixture skeleton | Refactored locators and waits; adopted structure | Initial selectors were too generic and needed stable `data-qa`/role locators. |
| 2 | VS Code agent: scaffold authentication tests | Registration and login specs | Accepted journey structure; added unique users and cleanup | Prevented shared-account collisions. |
| 3 | Playwright MCP: explore `/signup` and `/checkout` | Accessible names and snapshot elements | Accepted role names; rejected snapshot-only CSS locators | Role/label locators are more resilient and self-documenting. |
| 4 | Generator: generate registration missing-profile test | `tests/autoexercise/registration-missing-profile-fields.spec.ts` | Accepted flow; refactored it into fixtures/POM and explicit assertions | Removed direct locators and kept assertions scoped to the framework. |
| 5 | Healer: inspect seed login failure | Suggested rerun/setup changes | Rejected generic rerun advice; corrected `signup-nameq` to `signup-name` and bounded 503 handling | A selector typo was a real defect, not a synchronization issue. |
| 6 | Playwright CLI: logged-in search/cart exploration | Command sequence for login, search, add-to-cart, and view-cart | Accepted cart flow evidence; did not commit CLI-generated scripts verbatim | CLI refs are session-generated and must become POM tests. |
| 7 | Planner: plan cart and checkout | Draft markdown scenarios | Added independent setup, expected URL assertions, and cleanup; removed duplicate happy paths | Improved determinism and avoided over-testing implementation details. |
| 8 | Generator: create cart test | Raw spec with CSS and direct navigation | Refactored to `productsPage`/`cartPage` fixtures and external product data | Centralized locators and test data for maintenance. |
| 9 | VS Code agent: add accessibility checks | AxeBuilder setup | Changed to scan home, login, and products; retained third-party exclusions | Three owned page states satisfy coverage without falsely asserting a public site has no third-party violations. |
| 10 | VS Code agent: add visual checks | Login screenshot | Added home-footer baseline and masked carousel/consent/iframe regions | Dynamic ad and carousel content must not cause visual noise. |
| 11 | VS Code agent: add network mocking | Product route mock | Accepted route helper; added response-data assertion | Mocking only a route would not prove request and UI data both work. |
| 12 | Playwright CLI/agent: package MCP/CLI setup | MCP and CLI installation/configuration suggestions | MCP package config is explicit; CLI package was added to `package.json`; raw skill output remains in `.github/skills/` | Setup is auditable and avoids depending on chat state. |

## MCP raw-to-refactored evidence

An MCP session observed the live signup heading and fields and its raw locator proposal used generated element refs. The reviewed test [registration-missing-profile-fields.spec.ts](../tests/autoexercise/registration-missing-profile-fields.spec.ts) now uses `LoginPage`/`SignupPage` locators, fixture injection, a unique email, and assertions on URL/focus/account-created state. This removes session-only refs and hard-codes no generated CSS.

## Recorded corrections

- The MCP setup command initially ran `seed.spec.ts` and failed on a live login heading; that setup problem was separated from the registration scenario.
- A generated locator containing `signup-nameq` was rejected and corrected to `signup-name`.
- Live 503 queue-full responses were handled with bounded page reload/polling, not by removing assertions or skipping tests.
- CLI refs were used only during exploratory sessions and were not copied into committed specs.
