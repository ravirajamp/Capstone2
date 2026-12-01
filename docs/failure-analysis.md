# Trace Failure Analysis

## Failure

During MCP-driven registration exploration, setup ran `seed.spec.ts` and did not find the login heading. The live site intermittently returned:

`This website is under heavy load (queue full)`

instead of the `/login` page.

## Diagnosis

- HTML report: screenshot and video retained on failure.
- Trace: inspect the failing navigation, final DOM snapshot, and network requests.
- Page snapshot: confirmed no login/signup heading existed during overload.
- Network: `/login` navigation returned an overload response; the application was unavailable, not a test assertion failure.
- Code review: a later registration run also revealed `signup-nameq` while the live field was `signup-name`.

## Correction

1. Added bounded, explicit checks for the queue-full heading before login/signup interaction.
2. Reloaded `/login` a limited number of times until the actual login page appeared.
3. Replaced the wrong locator with the stable `data-qa="signup-name"` locator.
4. Preserved assertions for `/signup`, focused Password field, and absence of Account Created.

The corrected Chromium target run passed. This analysis distinguishes an environment overload from a real locator defect.
