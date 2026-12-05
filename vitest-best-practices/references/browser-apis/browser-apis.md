# Permissions and browser APIs

Inject a geolocation, clipboard, camera, or notification adapter into application logic for deterministic unit tests. Use Browser Mode for browser integration and device or E2E tests for permission prompts and real hardware. Cover granted, denied, unavailable, and error states without leaking permissions or storage between tests. Browser APIs can require secure contexts, a user gesture, or provider-specific permissions.

Use `vi.stubGlobal` for an explicit fake and restore globals after each test. The fake tests the application's response; real permission behavior requires a browser integration test. See [mocking globals](https://vitest.dev/guide/mocking/globals) and [Browser Mode](https://vitest.dev/guide/browser/).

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

The fake illustrates restoration only. Replace it with the application's injected adapter in application tests. Configure real permissions through the chosen provider or external test tool. Vitest's browser-side `page` does not expose a Playwright context. See [commands](https://vitest.dev/api/browser/commands#custom-commands).

## Coverage plan

| Capability | Deterministic test | Real integration boundary |
| --- | --- | --- |
| Geolocation | Inject a location source. Cover returned coordinates, denial, and unavailability. | Configure the browser origin and permissions to match the scenario. |
| Clipboard | Inject read and write functions. Cover success and rejection. | Test gesture and permission rules in a real browser. |
| Notifications | Fake the application-facing permission and notification boundary; cover denial and unsupported APIs. | Permission prompts and delivery need a real browser environment. |
| Camera / microphone | Inject media access. Cover missing devices, rejection, and cleanup. | Test permissions and hardware behavior with controlled devices or a device test tool. |

For each capability, first assert the visible fallback before the request, then success and each failure branch. Track cleanup of subscriptions, timers or streams where the application owns them. `vi.stubGlobal` changes globals for the test environment, not a browser permission; restore it even after failure. A rejection from a fake demonstrates error handling, not that a real browser will produce that error.

If a browser integration fails before application code runs, inspect origin, permissions and gesture prerequisites. If only a fake test fails, inspect the fake's shape and the application's adapter first. Tests should not request real devices or clipboard contents from an operator. See [mocking globals](https://vitest.dev/guide/mocking/globals) and [mocking functions](https://vitest.dev/guide/mocking/functions).
