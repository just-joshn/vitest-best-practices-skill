# Browser assertions

Use `await expect.element(locator)` for DOM conditions that can settle asynchronously; it retries until success or timeout. A plain `expect` is immediate. Prefer observable text, accessible names, enabled state and focus over implementation details; check negative states explicitly. Configure retry timing only to match a real asynchronous boundary, not as a substitute for fixing races. See [assertions](https://vitest.dev/api/browser/assertions) and [expect.poll](https://vitest.dev/api/expect#poll).

```ts example=browser
import { expect, test } from 'vitest'
import { page } from 'vitest/browser'

test('announces a saved state', async () => {
  document.body.innerHTML = '<p role="status">Saved</p>'
  try {
    await expect.element(page.getByRole('status')).toHaveTextContent('Saved')
  } finally {
    document.body.replaceChildren()
  }
})
```

For screenshot comparisons use [toMatchScreenshot](https://vitest.dev/api/browser/assertions#tomatchscreenshot), pin the browser, fonts, viewport and environment, and review updates as changes rather than blindly accepting them. `toBeVisible` requires a nonempty bounding box and visible CSS; opacity zero is still considered visible.
