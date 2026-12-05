# WebSockets and server-sent events

Separate message parsing and reconnect policy from transport. Unit-test state transitions, malformed data, close/error handling, retry limits, and cleanup using a fake transport; use fake timers for backoff and restore real timers afterward. Test real ordering and connection lifecycle against a controlled local service in an integration or E2E harness. Do not rely on arbitrary sleeps or a public service.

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

This demonstrates timer control, not a WebSocket mock. Inject the actual transport when testing your app. For real browser network interception or multiple clients, use an explicit provider command where suitable or hand off to a dedicated E2E harness; Vitest's `page` is not Playwright's page. See [timers](https://vitest.dev/guide/mocking/timers) and [commands](https://vitest.dev/api/browser/commands).

## Scenarios and boundaries

| Scenario | Deterministic test | Integration evidence |
| --- | --- | --- |
| WebSocket messages | Inject transport events; assert parsed state and malformed-message handling. | Controlled local peer demonstrates the real connection and message exchange. |
| SSE updates | Feed controlled event data into the application-facing handler. | A controlled streaming server is needed to exercise the actual connection. |
| Disconnect and retry | Fake timers; test delay, retry limit and cancellation. | Observe a controlled disconnect/reconnect rather than depending on a public endpoint. |
| Multiple clients and ordering | Test state reducer with sequences first. | Use a multi-client integration/E2E harness to establish real delivery behavior. |

Start by asserting the initial disconnected/loading state. Deliver one valid and one invalid message through the injected boundary; verify observable UI or state and that invalid data does not break subsequent processing. Simulate close/error, advance the clock to the retry boundary, then unmount or dispose and verify no additional work is scheduled. Restore timers and detach handlers in cleanup. If an integration test hangs, collect connection and server-side evidence and distinguish a missing connection from a missing message; do not hide either with longer sleeps.
