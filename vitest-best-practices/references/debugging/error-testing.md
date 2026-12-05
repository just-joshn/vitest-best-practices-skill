# Error and edge-case tests

Test thrown errors and rejected promises explicitly; await rejection assertions. Cover failure and recovery, validation, empty and loading states at the boundary your application actually exposes. Inject a failing dependency rather than relying on a live network service. An HTTP error response and a rejected network request are distinct cases.

```ts example=node
import { expect, test } from 'vitest'

async function load(read: () => Promise<string>) {
  try {
    return await read()
  } catch {
    return 'unavailable'
  }
}

test('recovers from a rejected dependency', async () => {
  await expect(load(() => Promise.reject(new Error('offline')))).resolves.toBe('unavailable')
  await expect(load(() => Promise.resolve('ready'))).resolves.toBe('ready')
})
```

In Browser Mode assert rendered fallback, loading, and recovery with browser locators and awaited `expect.element`. Framework error boundaries require the actual framework's component setup. Browser provider capabilities differ; simulated dependency rejection does not prove real offline or service-worker behavior. Use an appropriate integration test for those cases.

Sources: [rejections](https://vitest.dev/api/expect#rejects), [browser assertions](https://vitest.dev/api/browser/assertions), [mocking](https://vitest.dev/guide/mocking).

## Design a failure matrix

| Case | Control | Assert |
| --- | --- | --- |
| Synchronous validation | Supply invalid and boundary inputs. | Error type/message or returned validation result; no unintended side effect. |
| Rejected dependency | Inject a rejection and await the operation. | Expected rejection or fallback, followed by successful recovery. |
| HTTP error | Return a response with a failing status from the dependency boundary. | Status handling and user-visible result; distinguish this from a rejected request. |
| Loading and empty states | Hold the dependency pending, then resolve with empty data. | Loading disappears and the appropriate empty state is rendered. |
| Rendering failure | Trigger the application's actual boundary using its framework setup. | Fallback and any retry behavior, not an assumed generic boundary API. |

For Browser Mode use a real configured browser and awaited locator assertions. Simulated failure verifies application handling, not actual offline connectivity, caching or service-worker behavior. Exercise those separately with infrastructure that supports them. Avoid fixed sleeps, catch blocks that swallow assertion failures, and tests that only check that an error was logged.
