# Vary mock behavior by arguments

Use `.mockResolvedValueOnce` when the order of calls is the contract. When the result depends on the arguments, use [the `vi.when` recipe](https://vitest.dev/guide/recipes/conditional-mocking) in Vitest 5, or an explicit mock implementation for earlier versions. Register specific argument matches before broad matchers, since the first matching behavior wins and new registrations can merge into an existing match.

```ts example=node
import { expect, test, vi } from 'vitest'

test('returns a separate result for each requested record', async () => {
  const find = vi.fn<(id: string) => Promise<string>>()
  const behavior = vi.when(find, { onUnmatched: 'throw' })
    .calledWith('primary').thenResolveOnce('ready')
    .calledWith('backup').thenResolveOnce('standby')

  await expect(find('backup')).resolves.toBe('standby')
  await expect(find('primary')).resolves.toBe('ready')
  expect(behavior).toHaveBeenExhausted()
})
```

Actions attached to the same behavior are applied in reverse registration order. Register an indefinite fallback before finite actions, so the finite override is consumed first. [`toHaveBeenExhausted`](https://vitest.dev/api/expect#tohavebeenexhausted) checks the configured actions, not whether the application handled their results correctly. Assert the application result too.
