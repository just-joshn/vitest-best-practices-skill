# When to mock

Choose what to mock according to the behavior under test. A unit test can mock an owned API to cover a client error state. A separate integration or contract test must exercise that API for real. A third-party sandbox can provide a limited contract check when safe and available.

| Situation | Default | What remains unproven |
| --- | --- | --- |
| Pure rule | Real function, fixed data | Integration with its callers. |
| UI loading/error state | Stub boundary deterministically | Real service response and network behavior. |
| Owned API contract | Isolated real service | Full browser workflow. |
| Paid, flaky, rate-limited external service | Mock ordinary tests. Selectively verify the sandbox contract. | Production availability and provider behavior. |
| Time or randomness | Control the input or fake clock | Real timing/scheduling conditions. |

```ts example=node
import { expect, test, vi } from 'vitest'

test('reports an unavailable dependency', async () => {
  const load = vi.fn().mockRejectedValue(new Error('unavailable'))
  const message = await load().catch(() => 'Try again')
  expect(message).toBe('Try again')
  expect(load).toHaveBeenCalledOnce()
})
```

Reset or restore spies and fake timers after use. Avoid global mocks in concurrent tests. Verify important mocked response shapes against real contracts. A mock that returns the expected assertion can conceal a broken connection between components. Browser Mode module mocking has different constraints from Node. Consult [module mocking](https://vitest.dev/guide/mocking/modules) and the [mocking guide](https://vitest.dev/guide/mocking). Do not assume Playwright network routing or HAR replay is provided by Vitest's browser `page`.
