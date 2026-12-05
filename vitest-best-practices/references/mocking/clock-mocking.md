# Test dates and timers

Set the time before the application reads it. Use an ISO timestamp with `Z` or an explicit offset. [Mocking Dates](https://vitest.dev/guide/mocking/dates) covers date reads. [Timers](https://vitest.dev/guide/mocking/timers) covers scheduled work.

| Behavior | Control |
| --- | --- |
| Expiry date or calendar boundary | Use `vi.setSystemTime` for wall-clock reads. It does not fire scheduled timers. Vitest 5 also controls `Temporal` when present. |
| Debounce, polling, or delayed notifications | Install `vi.useFakeTimers` before scheduling. Advance only as far as the next assertion needs. Use the async timer API if callbacks schedule promise work. |
| An interval or a recurring timer | Advance by a fixed duration or to the next timer and assert the call count. Avoid draining an interval that never stops. |
| Frame-driven work | When `requestAnimationFrame` is available and faked, use [`vi.advanceTimersToNextFrame`](https://vitest.dev/api/vi#vi-advancetimerstonextframe). Test actual rendering in Browser Mode if required. |
| Locale or time zone behavior | Pass the locale and `timeZone` explicitly to the formatter, or configure a separate browser instance if you need a browser-level setting. Changing the clock does not change the time zone. |

```ts example=node
import { afterEach, expect, test, vi } from 'vitest'

afterEach(() => vi.useRealTimers())

test('expires after the last second of the month', () => {
  vi.useFakeTimers({ now: new Date('2026-01-31T23:59:59Z') })
  const expired = vi.fn()
  setTimeout(expired, 1000)

  vi.advanceTimersByTime(999)
  expect(expired).not.toHaveBeenCalled()
  vi.advanceTimersByTime(1)
  expect(expired).toHaveBeenCalledTimes(1)
  expect(new Date().toISOString()).toBe('2026-02-01T00:00:00.000Z')
})
```

Know which APIs [advance fake time while waiting](https://vitest.dev/guide/mocking/timers#automatic-advancing). Browser actions can advance it by a real-time-dependent amount. For exact boundaries, assert them without relying on an auto-retrying action to advance the clock. Restore real timers even when an assertion fails.
