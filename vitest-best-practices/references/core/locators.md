# Browser Mode locator strategy

Vitest's Browser Mode locators are described in [browser-mode/locators.md](../browser-mode/locators.md) and the [official locator API](https://vitest.dev/api/browser/locators). Prefer role and accessible name for controls, labels for fields, visible text for content, then a stable test ID when semantics are insufficient. Scope repeated controls to their component; avoid dynamic CSS classes, structural selectors, and arbitrary index selection.

A locator resolves against the current DOM, unlike a captured element that can become stale on rerender. Use retryable `expect.element(locator)` for eventual UI state; a regular `expect` is immediate. If a locator matches multiple elements, inspect rendered structure and give the control a meaningful accessible name or narrow its scope. If it finds nothing, verify the component has rendered, its label is associated correctly, and the test is running in Browser Mode.

The browser `page` from `vitest/browser` is not Playwright Test's page fixture: do not assume navigation, iframe, network interception, or full E2E APIs are interchangeable. For shadow DOM, provider-specific behavior and iframe limitations consult the official guide rather than assuming Playwright selector semantics. A role locator helps expose missing semantics but does not constitute a complete accessibility audit.

Sources: [locators](https://vitest.dev/api/browser/locators), [browser assertions](https://vitest.dev/api/browser/assertions).
