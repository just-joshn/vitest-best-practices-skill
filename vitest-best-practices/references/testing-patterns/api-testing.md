# API testing

Test request construction and response handling at an injected client boundary. Assert status, relevant headers and decoded body separately, including invalid input and authorization failures. Seed and clean isolated data for real integration tests. Use unique records when tests run concurrently. A mocked response proves client behavior, not that a deployed server implements the contract.

```ts example=node
import { expect, test, vi } from 'vitest'

test('handles an unsuccessful response', async () => {
  const request = vi.fn(async () => new Response('not found', { status: 404 }))
  const response = await request()
  expect(response.status).toBe(404)
  expect(await response.text()).toBe('not found')
  expect(request).toHaveBeenCalledOnce()
})
```

For real HTTP calls, arrange a controlled server and base URL outside the test, then tear it down. Vitest is a runner, not a replacement for an API server or schema validator.

Sources: [mock functions](https://vitest.dev/api/vi#vi-fn), [test fixtures](https://vitest.dev/guide/test-context#extend-test-context).
