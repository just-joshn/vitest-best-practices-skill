# GraphQL

Test the client boundary with representative query variables, mutation results and error responses. A successful HTTP status can still carry GraphQL errors; check both the transport outcome and response body. Verify loading, partial-data and authorization behavior as applicable.

```ts example=node
import { expect, test, vi } from 'vitest'

test('handles a GraphQL error in a successful HTTP response', async () => {
  const request = vi.fn(async () => new Response(
    JSON.stringify({ data: null, errors: [{ message: 'Not authorized' }] }),
    { status: 200, headers: { 'content-type': 'application/json' } },
  ))
  const response = await request()
  expect(response.status).toBe(200)
  expect((await response.json()).errors[0].message).toBe('Not authorized')
})
```

Mocked results do not validate a server schema or resolver authorization; run those against a controlled integration service.

Sources: [mock functions](https://vitest.dev/api/vi#vi-fn), [mocking requests](https://vitest.dev/guide/mocking/requests).
