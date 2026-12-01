# MCP vs Playwright CLI

## Scope

Both routes explored the Automation Exercise registration, login, search, cart, and checkout journeys. MCP used browser snapshots and semantic role names; CLI used named terminal sessions, snapshots, refs, storage state, and tracing commands.

## Observed workflow

| Dimension | Playwright MCP | Playwright CLI |
|---|---|---|
| Primary interaction | Agent calls browser tools and snapshots | Terminal commands with named sessions |
| Locator discovery | Accessible roles/names and page snapshots | Refs plus role/selector generation |
| State reuse | Browser session context | `state-save` / `state-load` and named persistent session |
| Diagnosis | Snapshot, console, network requests | `console`, `requests`, `request`, tracing |
| Setup/output | IDE MCP server | Local/global CLI, skill docs, terminal history |
| Relative cost | Better for iterative agent reasoning | Better for repeatable, visible command sequences |

## Command history

Representative CLI sequence used for the cart journey:

```text
playwright-cli -s=capstone open https://automationexercise.com/
playwright-cli -s=capstone goto https://automationexercise.com/login
playwright-cli -s=capstone snapshot
playwright-cli -s=capstone type "..."
playwright-cli -s=capstone click "getByRole('button', { name: 'Login' })"
playwright-cli -s=capstone goto https://automationexercise.com/products
playwright-cli -s=capstone tracing-start
playwright-cli -s=capstone snapshot
playwright-cli -s=capstone type "Jeans"
playwright-cli -s=capstone click "#submit_search"
playwright-cli -s=capstone click "getByRole('link', { name: 'View Cart' })"
playwright-cli -s=capstone screenshot --filename=reports/cart-journey.png
playwright-cli -s=capstone tracing-stop
playwright-cli -s=capstone state-save testdata/auth.json
playwright-cli -s=capstone close
```

Exact interactive timestamps and snapshot files are retained in `session-context.log` and Playwright CLI session data. Token/time measurements were not reported by this VS Code runtime.

## Recommendation

- Use MCP when a human or agent needs live semantic exploration, snapshot diagnosis, console/network inspection, or guided test generation.
- Use CLI for concise, repeatable operator-driven journeys, named-session state reuse, trace capture, screenshots, and evidence collection.
- Commit neither MCP refs nor CLI-generated scripts directly. Refactor both into POM locators, fixtures, external data, and framework assertions.
