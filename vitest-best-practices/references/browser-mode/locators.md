# Locators

Start with role and accessible name, then try the label, visible text, or a stable test ID. Scope duplicate controls to their dialog, region, or list item. A locator finds the current element after a re-render. Use `getByLabelText` in Vitest and `getByLabel` in Playwright. See [locators](https://vitest.dev/api/browser/locators).

```ts example=browser
import { expect, test } from 'vitest'
import { page } from 'vitest/browser'

test('finds a labeled input', async () => {
  document.body.innerHTML = '<label>Email <input type="email"></label>'
  try {
    const email = page.getByLabelText('Email')
    await email.fill('person@example.test')
    await expect.element(email).toHaveValue('person@example.test')
  } finally {
    document.body.replaceChildren()
  }
})
```

Use `filter`, `and`, `or`, and `first` only when the intended match is unambiguous. `element()` resolves immediately; `findElement()` retries. Prefer `expect.element` for assertions. `selector` is provider-specific and intended for command forwarding, not a portable CSS selector; `asLocator()` is diagnostic only. See [methods](https://vitest.dev/api/browser/locators#methods).
