# Structure a test suite

Organize by feature and test scope, either colocated with code or in a parallel test directory. Give tests behavior-oriented names, arrange setup/action/assertion visibly, and make each runnable alone. Use `describe` for a meaningful shared context, not a hierarchy that hides setup.

```ts example=node
import { describe, expect, test } from 'vitest'

describe('discount', () => {
  const priceAfterDiscount = (cents: number, percent: number) => cents * (100 - percent) / 100
  test.each([[1000, 0, 1000], [1000, 10, 900]])(
    'applies %i cents at %i percent',
    (price, percent, expected) => {
      expect(priceAfterDiscount(price, percent)).toBe(expected)
    },
  )
})
```

Use pure Node tests for rules, browser component tests for interactive UI, and real-service integration tests for contracts. Keep separate full-stack E2E tests for navigation and deployed service integration. Running a component in Browser Mode does not itself validate these. Give each external-data test its own namespace and cleanup. Do not test an error path only by mocking the behavior you intend to verify. See [test architecture](../architecture/test-architecture.md), [data](test-data.md), and [filtering](test-tags.md).

Sources: [writing tests](https://vitest.dev/guide/learn/writing-tests), [test.each](https://vitest.dev/api/test#test-each), [environments](https://vitest.dev/guide/environment).
