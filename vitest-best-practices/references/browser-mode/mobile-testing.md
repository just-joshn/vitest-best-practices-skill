# Mobile and responsive behavior

Test widths immediately below, at, and above important breakpoints, including portrait and landscape; verify navigation, dialogs, overflow and visible controls. Use [page.viewport](https://vitest.dev/api/browser/context#page) to resize the **test iframe**, and configure stable defaults per project or instance. It is not a full device profile: viewport alone does not emulate touch hardware, user agent, pixel ratio, or browser chrome.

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

The example checks a control at one size, not a complete responsive design. Test your own CSS at each boundary and compare screenshots only in a pinned environment. [Experimental pointer](https://vitest.dev/api/browser/interactivity#userevent-pointer) does not provide portable native touch: Playwright provider rejects touch pointer keys and WebdriverIO does not implement it. Synthetic touch events can exercise an app handler but are untrusted and do not prove native scroll, pinch, long press, or pull-to-refresh. Hand off those scenarios and device-specific behavior to an appropriate E2E/device harness.
