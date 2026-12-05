# Vary mock behavior by arguments

Use `.mockResolvedValueOnce` when the order of calls is part of the contract. Use [`vi.when`](https://vitest.dev/guide/recipes/conditional-mocking) in Vitest 5 when the result depends on the arguments. On earlier versions, use an explicit mock implementation.

Use [`onUnmatched`](https://vitest.dev/guide/recipes/conditional-mocking#onunmatched-fn) for fallback behavior. In Vitest 5.1.2, a broad matcher registered after a specific value can merge into that value's behavior. Putting a catch-all last does not guarantee that it handles only unmatched calls. For a mock that returns a promise, use an async callback to reject unmatched calls.

```ts example=node
import { expect, test, vi } from 'vitest'

test('returns configured records and rejects unknown keys', async () => {
  const find = vi.fn<(id: string) => Promise<string>>()
  const behavior = vi.when(find, {
    onUnmatched: async id => { throw new Error(`Unknown record: ${id}`) },
  })
    .calledWith('primary').thenResolveOnce('ready')
    .calledWith('backup').thenResolveOnce('standby')

  await expect(find('backup')).resolves.toBe('standby')
  await expect(find('primary')).resolves.toBe('ready')
  await expect(find('missing')).rejects.toThrow('Unknown record: missing')
  expect(behavior).toHaveBeenExhausted()
})
```

Actions on the same argument match run in reverse registration order. Register an indefinite action before a finite override so Vitest consumes the override first. Use [`toHaveBeenExhausted`](https://vitest.dev/api/expect#tohavebeenexhausted) to check the configured actions, then assert how the application handles their results.
