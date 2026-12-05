# Network boundaries

Use injected clients or documented request mocking to test request headers and bodies, response transformations, error handling and conditional responses. Assert exactly which request was made and restore mock state after each case. For GraphQL, check both transport status and the response's error field; see [GraphQL](../testing-patterns/graphql-testing.md).

Mocks cannot prove actual server compatibility, offline browser behavior, throttling or recorded-traffic replay. Exercise those in a controlled integration environment with an appropriate network-capable harness. See [network mocking](../mocking/network-mocking.md) for the Vitest approach.

## Failure and transformation cases

| Case | Controlled boundary | Expected evidence |
| --- | --- | --- |
| Request mapping | Capture method, path, headers and body | Required fields are present; secrets are not logged |
| Success | Return representative response including optional fields | Mapped state and user-visible result are correct |
| Failure | Reject transport, return an error status, or malformed data | Distinct recoverable error; no false success |
| Retry | Fail first request, succeed second; also exhaust retries | Correct call count and final state; no duplicate mutation |
| Cancellation | Hold a response until cancellation | Loading stops and a late response does not overwrite newer state |
| GraphQL | Return data, errors, or partial data with errors | Application follows its policy for each, independent of HTTP status |

Use fresh handlers and input data per test, await the request and resulting state, and restore handlers even on failure. When testing retry, control the response sequence and time rather than depending on actual network latency. Distinguish an intentional server response from a transport rejection in assertions.

This small example tests an application retry decision, not actual HTTP behavior:

```ts example=node
import { expect, test, vi } from 'vitest'

test('retries a failed read once', async () => {
  const read = vi.fn<() => Promise<string>>()
    .mockRejectedValueOnce(new Error('unavailable'))
    .mockResolvedValueOnce('ready')
  const load = async () => {
    try {
      return await read()
    } catch {
      return await read()
    }
  }

  await expect(load()).resolves.toBe('ready')
  expect(read).toHaveBeenCalledTimes(2)
})
```

The integration lane must verify actual wire format, authorization, compatibility with the server, browser offline transitions and recovery. For throttling or recorded traffic use a suitable external harness and sanitize recordings; a replay can conceal stale server behavior, so retain live contract checks. Diagnose failures with sanitized method, status, request ID and attempt count, never authorization headers.

Sources: [mocking requests](https://vitest.dev/guide/mocking/requests), [mock functions](https://vitest.dev/guide/mocking/functions).
