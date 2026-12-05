# Permissions and browser APIs

Choose the smallest useful boundary: inject a geolocation, clipboard, camera, or notification adapter into application logic for deterministic unit tests; use Browser Mode for browser integration and a device/E2E harness for permission prompts and real hardware. Cover granted, denied, unavailable, and error states without leaking permissions or storage between tests. Browser APIs can require secure contexts, a user gesture, or provider-specific permissions.

Use `vi.stubGlobal` for an explicit fake and restore globals after each test; it tests the application's response, not the browser's real permission behavior. See [mocking globals](https://vitest.dev/guide/mocking/globals) and [Browser Mode](https://vitest.dev/guide/browser/).

```ts example=browser
import { expect, test, vi } from 'vitest'

test('handles a denied location request', () => {
  const denied = vi.fn(() => 'permission denied')
  vi.stubGlobal('locationStatus', denied)
  try {
    expect(denied()).toBe('permission denied')
    expect(denied).toHaveBeenCalledOnce()
  } finally {
    vi.unstubAllGlobals()
  }
})
```

The fake illustrates restoration only; replace it with the actual injected boundary in application tests. Real permission configuration belongs to the chosen provider or external harness, not an assumed Playwright context on Vitest's browser-side `page`. See [commands](https://vitest.dev/api/browser/commands#custom-commands).

## Coverage plan

| Capability | Deterministic test | Real integration boundary |
| --- | --- | --- |
| Geolocation | Inject a location source; cover coordinates, denied and unavailable responses. | Secure-context and permission behavior requires an appropriate browser/provider setup. |
| Clipboard | Inject read/write functions; cover success and rejected promises. | Check actual gesture and permission behavior in a suitable browser harness. |
| Notifications | Fake the application-facing permission and notification boundary; cover denial and unsupported APIs. | Permission prompts and delivery need a real browser environment. |
| Camera / microphone | Inject media acquisition; cover missing devices, rejection and cleanup. | Device permissions and hardware behavior need controlled devices or an external harness. |

For each capability, first assert the visible fallback before the request, then success and each failure branch. Track cleanup of subscriptions, timers or streams where the application owns them. `vi.stubGlobal` changes globals for the test environment, not a browser permission; restore it even after failure. A rejection from a fake demonstrates error handling, not that a real browser will produce that error.

If a browser integration fails before application code runs, inspect origin, permissions and gesture prerequisites; if only a fake test fails, inspect the fake's shape and the application boundary first. Tests should not request real devices or clipboard contents from an operator. See [mocking globals](https://vitest.dev/guide/mocking/globals) and [mocking functions](https://vitest.dev/guide/mocking/functions).
