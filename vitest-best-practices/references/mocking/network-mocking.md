# Mock requests at the protocol boundary

[Vitest's Mocking Requests guide](https://vitest.dev/guide/mocking/requests) recommends Mock Service Worker (MSW) for HTTP, GraphQL, and WebSocket interception. Use the real client when testing its request construction, response parsing, or error handling. Use a typed `vi.fn` dependency when the transport is irrelevant to the test. Use a test server if you need to verify the real server contract. A simulated response cannot prove it.

## Set up and isolate handlers

1. In Node, define default handlers and create the interceptor with `setupServer` from `msw/node`. Use the official guide's separate HTTP, GraphQL, and WebSocket setups.
2. Start before tests with `onUnhandledRequest: 'error'`. This exposes unexpected requests instead of silently depending on an endpoint. Use synthetic records and test hosts.
3. Add per-test handlers for that case's response. Reset handlers after each test and close the interceptor when the module finishes. Do not let concurrent tests mutate the same interceptor's handlers.
4. In a real browser, use the service worker strategy described in the guide and check worker setup and scope. A Node interceptor started by a browser command does not intercept network calls from the browser.
5. Check both the success response and the app behavior after an unsuccessful response, a rejected connection, or an abort. Distinguish transport rejection from a fulfilled HTTP error response.

## Test only the application branch when transport is irrelevant

```ts example=node
import { expect, test, vi } from 'vitest'

async function loadStatus(request: typeof fetch) {
  const response = await request('https://status.example.test/health')
  return response.ok ? 'available' : 'degraded'
}

test('maps an unsuccessful response to degraded status', async () => {
  const request = vi.fn<typeof fetch>()
    .mockResolvedValue(new Response(null, { status: 503 }))

  await expect(loadStatus(request)).resolves.toBe('degraded')
  expect(request).toHaveBeenCalledWith('https://status.example.test/health')
})
```

Use [advanced network scenarios](../advanced/network-advanced.md) for request variants, and [WebSockets](../browser-apis/websockets.md) for streaming and reconnect cases. Check what the browser provider supports before porting a Playwright route, HAR, or browser-offline test.
