# Assertions and waiting

| Situation | Approach | Failure to avoid |
| --- | --- | --- |
| Immediate value | `expect(value).toBe(...)` or `toEqual(...)` | Assuming a normal matcher retries. |
| Promise or rejection | Await `.resolves` / `.rejects` | Forgetting `await` may finish the test too early. |
| Eventually consistent value | Await `expect.poll(() => value)` | Putting writes in the callback repeats side effects. |
| Browser element | Await `expect.element(locator)` | DOM snapshots and plain `expect` do not gain locator retries. |
| Observe a ready value to use in later steps | Await `vi.waitUntil` | A thrown error stops the wait. Falsy results keep it running. |
| Retry a check that may throw | Await `vi.waitFor` | Only errors and rejected promises cause retries. Returning `false` does not. |

```ts example=node
import { expect, test } from 'vitest'

test('waits for a promised state', async () => {
  let state = 'pending'
  const work = Promise.resolve().then(() => { state = 'ready' })
  await expect.poll(() => state, { timeout: 1000, interval: 10 }).toBe('ready')
  await work
})
```

## Investigate timeout failures

1. Check that the producer started and that every asynchronous assertion or action is awaited. Vitest 5 fails unawaited asynchronous assertions.
2. Prefer an explicit completion promise when available. In a poll callback, read the state without mutating it and keep the timeout local to that condition. If the callback makes an abortable request, pass the signal from `expect.poll` to that request.
3. If fake timers are enabled, confirm whether the API advances fake time on retries. Advance them deliberately for timer-dependent product logic, or restore real timers where fake time is irrelevant.
4. For concurrent tests use the context `expect`, so Vitest attributes soft assertions and snapshots to the correct test. Use `expect.assertions` or `expect.hasAssertions` if a callback could return without asserting.
5. Assert the result that matters, such as a rendered error or persisted value. A longer timeout cannot fix a producer that never runs. A fixed sleep cannot establish that state has changed.

In Browser Mode, use accessible [locators](locators.md) and `expect.element` for retryable UI assertions. Do not assume Playwright navigation, response-waiting, or `toPass` APIs exist in Vitest's browser context.

Sources: [expect.poll](https://vitest.dev/api/expect#poll), [soft assertions](https://vitest.dev/api/expect#soft), [waitFor](https://vitest.dev/api/vi#vi-waitfor), [waitUntil](https://vitest.dev/api/vi#vi-waituntil), [fake timer advancement](https://vitest.dev/guide/mocking/timers#automatic-advancing), [browser assertions](https://vitest.dev/api/browser/assertions), [concurrent context](https://vitest.dev/guide/test-context#expect).
