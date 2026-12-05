# Page and component objects

For repeated Browser Mode interactions, a small component object or factory can group locators and actions named for their purpose. Keep setup and cleanup in fixtures, not the object. Keep behavior assertions in tests when possible. Start inline, extract only repeated or complex interactions, and compose focused objects rather than building a giant base class. Expose locators when tests need different assertions.

In Vitest Browser Mode the `page` imported from `vitest/browser` exposes locator APIs, not Playwright Test's navigable `Page`. A component object groups interactions with a mounted component. It does not turn a component test into a cross-page end-to-end test. Choose a dedicated E2E tool when full navigation, multiple browser contexts, or deployed-app orchestration is required.

If a helper hides unrelated assertions or creates persistent test data, failures become hard to diagnose and teardown can leave data behind. Keep object instances per test. Use [fixtures](fixtures-hooks.md) to manage their lifetime and [locator strategy](locators.md) for selector choices. See [pattern comparison](../architecture/pom-vs-fixtures.md).

## Extract a repeated interaction

1. Identify the same semantic actions in several tests. Keep one-off selection inline.
2. Accept a locator for the mounted region so another instance can coexist on the same page. Use the region's `getByRole` or `getByLabelText` instead of global selectors.
3. Return actions that describe user intent and locators that let a test assert different outcomes. Await the actions. Leave setup and teardown in the fixture or render helper.
4. Before replacing existing tests, verify the helper preserves each assertion. A component hierarchy change should require a fix in the helper only if user-visible semantics are unchanged.

```ts example=browser
import { expect, test } from 'vitest'
import { page, type Locator } from 'vitest/browser'

function preferencesPanel(region: Locator) {
  const submit = region.getByRole('button', { name: 'Save preferences' })
  return {
    saved: region.getByRole('status'),
    save: () => submit.click(),
  }
}

test('saves preferences in the selected panel', async ({ onTestFinished }) => {
  const root = document.createElement('section')
  root.setAttribute('aria-label', 'Preferences')
  const button = document.createElement('button')
  button.textContent = 'Save preferences'
  const status = document.createElement('p')
  status.setAttribute('role', 'status')
  status.textContent = 'Unsaved'
  button.onclick = () => {
    status.textContent = 'Saved'
  }
  root.append(button, status)
  document.body.append(root)
  onTestFinished(() => root.remove())

  const panel = preferencesPanel(page.getByRole('region', { name: 'Preferences' }))
  await panel.save()
  await expect.element(panel.saved).toHaveTextContent('Saved')
})
```

Sources: [Browser Mode locators](https://vitest.dev/api/browser/locators), [test context and fixtures](https://vitest.dev/guide/test-context).
