# Browser Mode setup and boundaries

Use Browser Mode for component behavior depending on real DOM, layout, CSS or browser APIs. Node environments such as jsdom are simulations; browser tests run in an actual browser, inside a test iframe served by Vite. Browser Mode is not an E2E page-navigation runner. See [Browser Mode](https://vitest.dev/guide/browser/) and [why Browser Mode](https://vitest.dev/guide/browser/why).

## Setup

Run `npx vitest init browser` or follow [manual installation and configuration](https://vitest.dev/guide/browser/#manual-installation): install `vitest` and the chosen provider, enable `test.browser.enabled`, set `provider` to the imported provider factory, and declare browser `instances` with names. Install the corresponding browsers and OS dependencies in CI; enable `headless` for unattended runs. For TypeScript configuration see [browser assertions](https://vitest.dev/api/browser/assertions): `vitest/browser` must be referenced for matcher types.

| Provider | Browser names | Important tradeoff |
| --- | --- | --- |
| Playwright | `chromium`, `firefox`, `webkit` | Driver-backed interaction; Playwright traces and `frameLocator` available. |
| WebdriverIO | `chrome`, `firefox`, `edge`, `safari` | Driver-backed interaction; some actions differ or are unavailable. |
| Preview | Open in your browser | Simulated interactions; no headless CI. |

See [provider setup and browser names](https://vitest.dev/guide/browser/#browser-option-types) and [headless mode](https://vitest.dev/guide/browser/#headless). Prefer a driver provider even locally. Tests run in the browser, not Node; importing Node-only modules into the test is not a substitute for a server-side command. Browser APIs may require secure contexts or permissions. Avoid blocking `alert`, `confirm`, and `prompt`: see [limitations](https://vitest.dev/guide/browser/#limitations).

The pinned v5 migration guide says WebdriverIO moved to the community and users should update to the new package; the [provider page](https://vitest.dev/config/browser/webdriverio) still names `@vitest/browser-webdriverio`. Check the linked [community repository](https://github.com/vitest-community/vitest-webdriverio) for the package/version compatible with your installed Vitest; do not assume the older installation snippet settles the transition. Report provider-specific issues there.

## Diagnose setup failures

| Evidence | Check next |
| --- | --- |
| No provider or instance configured | Set `browser.enabled`, a provider factory, and at least one instance; compare the [configuration example](https://vitest.dev/guide/browser/#configuration). |
| Browser cannot launch in CI | Check the selected provider, browser installation, OS dependencies and headless setting before changing test assertions. |
| Framework component cannot be transformed | Verify the framework Vite plugin and its configuration; see the [framework configuration examples](https://vitest.dev/guide/browser/#configuration). |
| Node module unavailable in a browser test | Move necessary server work to a narrowly scoped [command](https://vitest.dev/api/browser/commands), rather than treating the iframe as Node. |
| Types missing for browser matchers | Check the [assertion type setup](https://vitest.dev/api/browser/assertions); ensure the test is included by the project's TypeScript configuration. |

For whole-app navigation, multiple independent users, native mobile behavior or untrusted external origins, use a dedicated E2E/device harness. Do not assume Vitest's `page` is Playwright's.
