# Test data and factories

Use small deterministic factories with meaningful defaults and explicit overrides. Use fresh values per test to avoid shared mutation. Use `test.each` for distinct input and output cases and name each case clearly. Use fixed examples when they express a boundary. Use randomness only when its seed and failing input can be reproduced.

```ts example=node
import { expect, test } from 'vitest'

type Item = { name: string; price: number; quantity: number }
const item = (overrides: Partial<Item> = {}): Item => ({
  name: 'book', price: 500, quantity: 1, ...overrides,
})

test('computes a line total from overrides', () => {
  const order = item({ quantity: 3 })
  expect(order.price * order.quantity).toBe(1500)
})
```

For persistent data, combine a run identifier with a per-test identifier. Timestamps or worker IDs alone can collide across parallel CI jobs. Record created IDs and delete only those in teardown. Validate that rollback reaches the application's database connection. Seeded generators must not use one shared mutable random stream across concurrent tests. Never use real customer records or check in credentials. See [fixtures](fixtures-hooks.md) and [global setup](global-setup.md).

## Choose a data source

| Data need | Pattern | Failure to avoid |
| --- | --- | --- |
| One edge case | Inline the smallest input that exposes it. | A factory accidentally supplies the field the test means to omit. |
| Many cases with the same shape | Use a factory with explicit overrides, and name each parameterized case. Use `test.for` when the case needs test context access. | Copying an entire production object makes changes hard to review. |
| Several related records | Build a small fixture that creates independent records and returns the IDs. | Reusing globals allows tests to depend on prior state. |
| Larger or randomized coverage | Record an explicit seed and report the failing case. Keep a regression test for the minimized input. | Time-based seeds and shared generator state make failures difficult to reproduce. |
| Persistent database state | Create only what the case needs, preferably within an owned transaction or namespace. | Cleanup removes another test's data or succeeds only when run in order. |

Verify that a case works alone, with related cases, and with the normal level of parallelism. When it fails only with shared execution, check fixture lifetimes and external storage first.

Sources: [parameterized tests](https://vitest.dev/api/test#test-each), [parameterized tests with context](https://vitest.dev/api/test#test-for), [test context](https://vitest.dev/guide/test-context).
