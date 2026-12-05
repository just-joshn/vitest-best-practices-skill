# Cancellable resources

Pass the test context's `signal` to operations that support cancellation, so work can stop when the test is cancelled or times out. Cancellation does not replace cleanup: release resources in `finally` or a test cleanup hook, and wait for started work to settle. Do not share a cancelled signal between independent tests.

```ts example=node
import { expect, test } from 'vitest'

test('passes its cancellation signal to the operation', async ({ signal }) => {
  const operation = async (received: AbortSignal) => received.aborted
  expect(await operation(signal)).toBe(false)
})
```

Source: [test context signal](https://vitest.dev/guide/test-context#signal), [onTestFinished](https://vitest.dev/guide/test-context#ontestfinished).
