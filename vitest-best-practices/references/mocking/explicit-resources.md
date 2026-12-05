# Scope mock cleanup to a block

Use `using` if the runtime or transform [supports explicit resource management](https://vitest.dev/guide/recipes/explicit-resources). It restores a compatible spy as the block exits, even on assertion failure. For whole-test cleanup without that feature, use [`onTestFinished`](https://vitest.dev/api/hooks#ontestfinished) or `afterEach`. Use the test-context hook when tests run concurrently.

```ts example=node
import { expect, test, vi } from 'vitest'

test('temporarily substitutes a service method', () => {
  const pricing = { total: () => 28 }
  {
    using spy = vi.spyOn(pricing, 'total').mockReturnValue(12)
    expect(pricing.total()).toBe(12)
    expect(spy).toHaveBeenCalledOnce()
  }
  expect(pricing.total()).toBe(28)
})
```

`using` with `vi.doMock` queues unmocking for future imports when its scope ends. It does not change a module object already imported. See [module mocks](modules.md) for when the import cache also matters.
