# Mock functions and spy on calls

Use a typed [`vi.fn`](https://vitest.dev/api/vi#vi-fn) where the caller accepts a dependency. Use [`vi.spyOn`](https://vitest.dev/api/vi#vi-spyon) to wrap a method on an existing object, including an accessor when you supply `'get'` or `'set'`. Install the spy before the call you need to observe.

## Test an external contract

Assert the result the caller receives as well as any required boundary call. Use `.mockResolvedValueOnce` or `.mockRejectedValueOnce` for a single operation. Use `.mockResolvedValue` for subsequent calls that should all return the same value.

```ts example=node
import { expect, test, vi } from 'vitest'

async function readWithRetry(read: () => Promise<string>) {
  try {
    return await read()
  }
  catch {
    return read()
  }
}

test('retries one transient read failure', async () => {
  const read = vi.fn<() => Promise<string>>()
    .mockRejectedValueOnce(new Error('temporary failure'))
    .mockResolvedValueOnce('ready')

  await expect(readWithRetry(read)).resolves.toBe('ready')
  expect(read).toHaveBeenCalledTimes(2)
})
```

If a call count is unexpectedly zero, check that the spy wraps the reference the code actually calls. If arguments have changed since the call, check object mutation. The [mock state API](https://vitest.dev/api/mock#mock-calls) stores arguments by reference. See [mock cleanup](mocking.md) before changing configuration.
