# Browser context and commands

The `page`, `userEvent`, `commands`, `server`, and `cdp` exports come from `vitest/browser`. `page` operates in the test iframe and is **not** Playwright's server-side Page; use DOM APIs directly in the browser rather than `page.evaluate`. `page.viewport(width, height)` resizes the test iframe. See [context API](https://vitest.dev/api/browser/context).

Built-in commands handle test-file access; custom commands run on the server, are registered in browser configuration and called from tests with serializable arguments. Validate inputs and limit exposed filesystem operations: commands are a security boundary. A Playwright custom command can access provider page, frame, iframe and browser context; WebdriverIO commands have their own context and frame-switching semantics. Do not assume a command works across providers without a provider check. See [custom commands and security](https://vitest.dev/api/browser/commands#custom-commands).

CDP is only available with Playwright and Chromium; don't make it a cross-browser abstraction. `page.frameLocator` is Playwright-only and cross-origin assertion restrictions apply; see [frames](../browser-apis/iframes.md).

## Choose the boundary

| Need | Mechanism | Preconditions and failure evidence |
| --- | --- | --- |
| Inspect or interact with rendered DOM | Browser DOM, `page`, locators | Run in Browser Mode; a locator timeout points to absent, ambiguous or not-yet-ready UI. |
| Read a test fixture | `server.commands.readFile` | Paths resolve from project root and obey Vite `server.fs` restrictions; an access denial is not a missing browser API. |
| Write or remove a fixture | `server.commands.writeFile` / `removeFile` | Requires filesystem access and `api.allowWrite`; use a dedicated disposable test path and clean it up. |
| Application-specific server operation | `browser.commands` custom command | Register it in config, validate inputs and return serializable results; augment `BrowserCommands` for TypeScript. Unsupported providers should fail explicitly. |
| Chromium protocol operation | `cdp()` | Playwright + Chromium only; both `api.allowWrite` and `api.allowExec` must be enabled. |

For a complete registration, invocation and declaration example, use the [official custom-command example](https://vitest.dev/api/browser/commands#custom-commands). Built-ins follow Vite's filesystem restrictions; custom commands do **not** inherit those protections automatically. Keep commands narrow and do not expose arbitrary paths or process execution. Custom names override built-ins, so avoid collisions. Provider contexts and frame switching differ; inspect the [provider-specific command contexts](https://vitest.dev/api/browser/commands) rather than assuming Playwright APIs.

For the full file-handling test, including creation and removal of its fixture, see the [official built-in commands example](https://vitest.dev/api/browser/commands#files-handling).
