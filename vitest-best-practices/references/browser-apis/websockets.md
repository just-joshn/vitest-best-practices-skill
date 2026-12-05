# WebSockets and server-sent events

Separate message parsing and reconnect policy from transport. Unit-test state transitions, malformed data, close and error handling, retry limits, and cleanup using a fake transport. Use fake timers for backoff and restore real timers afterward. Test real ordering and connection lifecycle against a controlled local service in integration or E2E tests. Do not rely on arbitrary sleeps or a public service.

```ts example=node
import { expect, test, vi } from 'vitest'

test('delays a reconnect', async () => {
  vi.useFakeTimers()
  try {
    const reconnect = vi.fn()
    setTimeout(reconnect, 1000)
    expect(reconnect).not.toHaveBeenCalled()
    await vi.advanceTimersByTimeAsync(1000)
    expect(reconnect).toHaveBeenCalledOnce()
  } finally {
    vi.useRealTimers()
  }
})
```

The example shows how to advance the reconnect timer. Inject the transport your app uses to test how it handles connection events. Use a browser provider command or a separate E2E suite for browser network interception or multiple live clients. Vitest's `page` does not expose Playwright's network APIs. See [timers](https://vitest.dev/guide/mocking/timers) and [commands](https://vitest.dev/api/browser/commands).

## Scenarios and boundaries

| Scenario | Deterministic test | Integration evidence |
| --- | --- | --- |
| WebSocket messages | Inject transport events; assert parsed state and malformed-message handling. | Controlled local peer demonstrates the real connection and message exchange. |
| SSE updates | Feed controlled event data into the application-facing handler. | A controlled streaming server is needed to exercise the actual connection. |
| Disconnect and retry | Fake timers; test delay, retry limit and cancellation. | Observe a controlled disconnect/reconnect rather than depending on a public endpoint. |
| Multiple clients and ordering | Feed the state reducer a sequence of messages. | Connect multiple clients and check when each receives the message. |

Start by asserting the initial disconnected or loading state. Deliver one valid and one invalid message through the injected transport. Verify the UI or state and check that invalid data does not break subsequent processing. Simulate a close or error and advance the clock to the retry time. Unmount or dispose and verify no additional work is scheduled. Restore timers and detach handlers in cleanup. If an integration test hangs, collect connection and server-side evidence. Check whether the connection or a message is missing instead of adding longer sleeps.
