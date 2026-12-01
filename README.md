# Automation Exercise — Playwright TypeScript Framework

**Track:** Track B — VS Code + Portkey

Enterprise e-commerce automation framework for [automationexercise.com](https://automationexercise.com/), built for the Perficient Playwright Capstone.

## Goals

- Validate critical customer journeys across Chromium, Firefox, and WebKit
- Keep tests readable with Page Object Model + custom fixtures
- Separate config and test data from test logic
- Produce HTML/JUnit reports, screenshots, videos, and traces
- Demonstrate accessibility scanning, visual regression, and network mocking

## Framework structure

```text
automation-exercise-pw/
├── config/                 # Environment & runtime settings
├── fixtures/               # Custom Playwright fixtures (POM injection)
├── pages/                  # Page Object Model classes
├── testdata/               # Static JSON / upload fixtures
├── tests/                  # Spec files (business workflows)
├── utils/                  # Factories, waits, a11y, network helpers
├── reports/                # HTML / JSON / JUnit output
├── playwright.config.ts
└── README.md
```

## Design decisions

| Area | Approach |
|------|----------|
| Locator strategy | Prefer `data-qa`, then role/label, then stable CSS |
| Synchronization | Rely on Playwright auto-wait; helpers only for consent/common patterns |
| Fixtures | Inject page objects so specs stay assertion-focused |
| Test data | Factory for unique users; JSON for shared static inputs |
| Isolation | Disposable accounts created/deleted per journey where needed |
| Reporting | HTML + JSON + JUnit; trace on first retry; screenshot/video on failure |
| Noise control | Optional blocking of analytics/ad requests for stability |

## Prerequisites

- Node.js 18+
- npm

```bash
npm install
npx playwright install
```

If corporate TLS interception blocks browser downloads:

```powershell
$env:NODE_TLS_REJECT_UNAUTHORIZED='0'
npx playwright install
```

## Configuration

Copy `.env.example` to `.env` (already included for local runs):

```env
BASE_URL=https://automationexercise.com/
HEADLESS=true
DEFAULT_TIMEOUT=30000
SLOW_MO=0
```

## Test coverage (10 cases)

| ID | Spec | Coverage |
|----|------|----------|
| TC01 | `auth.spec.ts` | Register → session → logout |
| TC02 | `products-cart.spec.ts` | Data-driven product search |
| TC03 | `products-cart.spec.ts` | Add / remove cart items |
| TC04 | `checkout.spec.ts` | Checkout + order placement |
| TC05 | `contact.spec.ts` | Contact Us + file upload |
| TC06 | `advanced.spec.ts` | axe-core accessibility scan |
| TC07 | `advanced.spec.ts` | Visual regression snapshot |
| TC18 | `advanced.spec.ts` | Network interception / API mock |

## Commands

```bash
# Full suite (all configured browsers)
npm test

# Single browser
npm run test:chromium

# Tags
npm run test:smoke
npm run test:regression
npm run test:a11y
npm run test:visual

# Headed / report / codegen
npm run test:headed
npm run report
npm run codegen

# Create or refresh visual baselines
npx playwright test --grep @visual --update-snapshots
```

## Debugging failures

1. Open the HTML report: `npm run report`
2. Inspect failure screenshot / video under `test-results/`
3. Re-run with trace: failures retry with `trace: on-first-retry`
4. View a trace: `npx playwright show-trace test-results/.../trace.zip`
5. Use headed mode or Playwright Inspector: `npx playwright test --debug`

## Accessibility & visual notes

- **axe-core** attaches JSON + summary artifacts to the report. Third-party ads/consent widgets on the AUT often introduce WCAG noise; owned application regions should be gated more strictly in real client apps.
- **Visual baselines** are browser/OS sensitive. Generate them once with `--update-snapshots` on the intended CI image, then commit `*-snapshots/` folders.

## AI-assisted development note
AI tooling was used for MCP exploration, CLI journeys, agent planning/generation/healing assistance, and framework scaffolding. All generated code was reviewed and refactored into POM, fixtures, external data, and stable assertions.

- Track setup: [.vscode/mcp.json](.vscode/mcp.json)
- Agent definitions: [.github/agents/](.github/agents/)
- CLI skill: [.github/skills/playwright-cli/](.github/skills/playwright-cli/)
- AI log: [docs/ai-log.md](docs/ai-log.md)
- MCP vs CLI: [docs/mcp-vs-cli.md](docs/mcp-vs-cli.md)
- Healer report: [docs/healer-report.md](docs/healer-report.md)
- Failure analysis: [docs/failure-analysis.md](docs/failure-analysis.md)
- Cart/checkout plan: [specs/testing/cart-and-checkout.md](specs/testing/cart-and-checkout.md)

## Playwright MCP setup

The Track B VS Code MCP configuration registers `@playwright/mcp` in [.vscode/mcp.json](.vscode/mcp.json). Restart the MCP server or VS Code after changing it.

Recommended MCP prompts:

1. Explore the registration journey and list accessible names, roles, required fields, and validation behavior.
2. Explore the cart and checkout journey, including snapshots and network requests.
3. Reproduce a failing test and inspect its page snapshot, console messages, and requests.

MCP snapshot refs are exploratory only. Committed code uses POM locators and custom fixtures.

## Playwright CLI setup

Install the package and skills:

```powershell
npm install --save-dev @playwright/cli
npx playwright cli install-skills
# or, if installed globally:
playwright-cli install --skills
```

Use a named session for the cart journey:

```powershell
playwright-cli -s=capstone open https://automationexercise.com/
playwright-cli -s=capstone goto https://automationexercise.com/login
playwright-cli -s=capstone snapshot
playwright-cli -s=capstone tracing-start
playwright-cli -s=capstone goto https://automationexercise.com/products
playwright-cli -s=capstone tracing-stop
playwright-cli -s=capstone state-save testdata/auth.json
playwright-cli -s=capstone close
```

## Test Agents

The initialized planner, generator, and healer definitions are in `.github/agents/`. `tests/seed.spec.ts` is the seed for agent setup and uses the project fixture.

The reviewed cart/checkout plan is in `specs/testing/cart-and-checkout.md`. Generated tests are brought into `tests/` with POM, fixture, and JSON/factory patterns before commit.

## Suggested presentation talking points

1. Why POM + fixtures beat raw scripts for multi-engineer teams
2. Locator priority and why `data-qa` reduces flake
3. How unique test-data factories avoid shared-account collisions
4. Trace/screenshot workflow for production triage
5. Where network mocks, a11y, and visual checks fit in a CI quality gate
