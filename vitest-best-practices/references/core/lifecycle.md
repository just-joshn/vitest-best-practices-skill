# Test lifecycle and isolation

During collection Vitest imports test files and registers suites and tests. Suite callbacks define tests rather than running per-test setup. Hooks and test bodies execute afterward. Do not create shared external resources or depend on test order during collection. See [lifecycle](https://vitest.dev/guide/lifecycle) and [hooks](https://vitest.dev/api/hooks).

```ts example=node
import { afterEach, beforeEach, describe, expect, test } from 'vitest'

describe('cart', () => {
  let items: string[]
  beforeEach(() => { items = [] })
  afterEach(() => { items.length = 0 })
  test('starts empty', () => { expect(items).toEqual([]) })
  test('accepts an item', () => {
    items.push('book')
    expect(items).toEqual(['book'])
  })
})
```

This example assumes sequential tests in the file. For `test.concurrent`, use per-test fixture values instead of shared `items`. File isolation does not isolate external services, persistent files, or all browser storage. Clean up timers, spies, listeners, DOM and test-owned resources at the appropriate scope. Use `try/finally` if acquisition can fail partway. Worker recycling or disabling isolation can change isolation behavior. See [parallelism](https://vitest.dev/guide/parallelism) and [fixtures](fixtures-hooks.md).
