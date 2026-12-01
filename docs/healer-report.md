# Healer Report

The healer agent definition was initialized, but the live healer invocation was unavailable in this environment because the requested model returned HTTP 400. The failures were reproduced and corrected with the Playwright MCP/CLI diagnostics and direct code review.

| Breakage | Expected capability | Result | Verdict |
|---|---|---|---|
| Changed locator: `signup-nameq` instead of `signup-name` | Detect wrong locator and restore signup name input | MCP showed live `signup-name` data attribute; direct correction in `LoginPage.ts` restored it | **Correct fix** |
| Synchronization: live 503 queue-full page instead of login/signup | Wait/recover without deleting assertions | Added bounded reload checks and retained URL/heading/focus assertions | **Correct fix** |
| Genuine functional failure: mock product response with wrong/mismatched data | Discover defect rather than weaken assertion | Route mock test asserts requested mock name/brand and UI search behavior; incorrect mock data would remain visible and fail the response assertion | **Correctly exposed defect** |

No hard wait, removed assertion, skipped test, or pass-on-error policy was used. A superficial fix would hide the original 503 or wrong mock; none was accepted.
