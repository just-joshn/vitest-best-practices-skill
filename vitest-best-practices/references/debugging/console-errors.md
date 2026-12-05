# Console and runtime errors

Vitest displays test console output; an expected `console.error` can be asserted with a scoped spy. Restore it even if the assertion fails. Avoid shared console spies in concurrent tests. This only observes calls to that console method in the test's runtime: it is not a universal page-error or network-error listener.

```ts example=node
import { expect, test, vi } from 'vitest'

test('reports an expected warning', () => {
  const spy = vi.spyOn(console, 'error').mockImplementation(() => {})
  try {
    console.error('invalid input')
    expect(spy).toHaveBeenCalledWith('invalid input')
  } finally {
    spy.mockRestore()
  }
})
```

For unexpected errors, let thrown errors and unhandled rejections fail the run; inspect browser developer tools and provider-specific diagnostics separately. `onConsoleLog` can suppress output by returning `false`, but suppression is not an assertion or a failure policy. Do not hide actionable errors behind broad allowlists.

Sources: [spyOn](https://vitest.dev/api/vi#vi-spyon), [onConsoleLog](https://vitest.dev/config/onconsolelog), [unhandled rejections](https://vitest.dev/guide/common-errors#unhandled-promise-rejection).

## Choose the observation boundary

| What needs checking? | Approach | Limitation |
| --- | --- | --- |
| A known call from this runtime | Spy on the specific method, assert arguments and restore in `finally`. | Other methods and other runtimes are not covered. |
| Unexpected thrown error or rejected promise | Await the operation and let Vitest report the error. | Console output alone is not proof that an exception was handled. |
| Console noise in run output | Inspect `test.onConsoleLog` and filter only a documented, understood message. | Returning `false` hides output; it does not assert or fail on a message. |
| Browser page errors, network failures or provider logs | Use the actual provider/browser diagnostics and test the relevant application behavior. | Do not assume a Node console spy subscribes to every browser event. |

## Failure checklist

If the expected call is missing, verify that the code path completed and the spy was installed before it ran. If other tests fail, check that restoration runs after assertions throw and that concurrent tests do not share the spy. Assert `console.warn` separately from `console.error`; neither indicates an HTTP status by itself. Avoid a broad suppression rule that makes new errors invisible, and redact secrets from captured output.
