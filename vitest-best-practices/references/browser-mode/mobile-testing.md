# Mobile and responsive behavior

Test widths immediately below, at, and above important breakpoints, including portrait and landscape. Verify navigation, dialogs, overflow and visible controls. Use [page.viewport](https://vitest.dev/api/browser/context#page) to resize the **test iframe**, and configure stable defaults per project or instance. The viewport does not emulate touch hardware, user agent, pixel ratio, or browser chrome.

```ts example=browser
import { expect, test } from 'vitest'
import { page } from 'vitest/browser'

test('a narrow layout shows its menu button', async () => {
  const { innerWidth: width, innerHeight: height } = window
  await page.viewport(375, 667)
  document.body.innerHTML = '<button>Menu</button>'
  try {
    await expect.element(page.getByRole('button', { name: 'Menu' })).toBeVisible()
  } finally {
    document.body.replaceChildren()
    await page.viewport(width, height)
  }
})
```

The example checks a control at one size. Test each breakpoint in your CSS and pin the environment for screenshot comparisons. The Playwright provider rejects touch pointer keys in the [experimental pointer API](https://vitest.dev/api/browser/interactivity#userevent-pointer). WebdriverIO does not implement that API. Synthetic touch events can test an app handler, but browsers treat them as untrusted. Use E2E or device tests for native scrolling, pinching, long presses, and pull-to-refresh.
