# Browser interactivity

Use locator actions or `userEvent` from `vitest/browser`. Await them and assert the resulting user-visible state. Driver-backed providers perform real browser interactions; preview simulates them. Use `fill` to set a value and `type` for per-key behavior. Use `keyboard` and `tab` for focus and shortcuts. See [interactivity](https://vitest.dev/api/browser/interactivity).

```ts example=browser
import { expect, test } from 'vitest'
import { page } from 'vitest/browser'

test('clicking updates the status', async () => {
  const button = document.createElement('button')
  button.textContent = 'Save'
  const status = document.createElement('p')
  status.setAttribute('role', 'status')
  status.textContent = 'Idle'
  button.addEventListener('click', () => {
    status.textContent = 'Saved'
  })
  document.body.replaceChildren(button, status)
  try {
    await page.getByRole('button', { name: 'Save' }).click()
    await expect.element(page.getByRole('status')).toHaveTextContent('Saved')
  } finally {
    document.body.replaceChildren()
  }
})
```

## Provider differences

- `dragAndDrop` is unavailable in preview. WebdriverIO multiple selection is unsupported; its upload supports only string paths in Chrome and Edge.
- Experimental `pointer` is unsupported by WebdriverIO; Playwright does not support touch pointer keys; preview simulates. Coordinate rounding occurs with scaled Browser UI. `wheel` is for explicit wheel handlers, not scrolling into view.
- Hover points differ by provider; `unhover` may have no effect if the pointer is already at the body's chosen point. Keyboard keys and action options depend on the driver. The default `userEvent` instance is shared: Vitest resets unreleased keys between tests, but pointer position and hover can persist. Release held keys and account for hover state.
- `selectOptions` supports native selects, not ARIA listboxes, and a single-select uses only the first supplied option. Read [pointer](https://vitest.dev/api/browser/interactivity#userevent-pointer), [selectOptions](https://vitest.dev/api/browser/interactivity#userevent-selectoptions), and [upload](https://vitest.dev/api/browser/interactivity#userevent-upload).

## Select an action

| Scenario | Action | Evidence to assert |
| --- | --- | --- |
| Replace a field value | Locator `fill` | Field value and visible validation or submitted result. |
| Key-by-key logic or shortcuts | `type`, `userEvent.keyboard`, `userEvent.tab` | Input value, focus, or the resulting visible state. |
| Native select | `selectOptions` | Selected value and its effect; use normal clicks for a custom listbox. |
| Upload, drag or pointer | Provider-supported action | Resulting UI and cleanup; check the provider limitations before debugging application code. |

If an action times out, inspect whether the locator has one matching, actionable element, whether it is visible and whether an overlay or asynchronous render blocks it. Check [Trace View](traces.md) rather than inserting sleeps. Follow a click with a retrying assertion for the desired state. Check keyboard and pointer state when tests interact with hover or held modifiers. See the [official interactivity examples](https://vitest.dev/api/browser/interactivity) for supported options and provider-specific behavior.
