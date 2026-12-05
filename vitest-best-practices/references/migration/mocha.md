# Migrating from Mocha, Chai and Sinon

Import Vitest APIs explicitly or enable globals. Replace Mocha `before`/`after` with `beforeAll`/`afterAll`; retain per-test setup and cleanup. Vitest supports both Chai and Jest-style assertions. Replace Sinon spies/stubs with `vi.fn` and `vi.spyOn`, and restore spies and real timers after use.

```ts example=node
import { expect, test, vi } from 'vitest'

test('records a call', () => {
  const save = vi.fn((value: string) => value.toUpperCase())
  expect(save('hello')).toBe('HELLO')
  expect(save).toHaveBeenCalledWith('hello')
})
```

Check hook ordering and concurrency instead of assuming Mocha's execution model. Migrate one suite, compare assertions and side effects, then run the complete suite in the intended runtime.

Sources: [Mocha migration](https://vitest.dev/guide/migration/mocha), [hooks](https://vitest.dev/api/hooks), [parallelism](https://vitest.dev/guide/parallelism).

## Staged conversion

Inventory test files, hooks, custom assertions, Sinon stubs, runtime setup and CI reporting. Choose a representative suite with async work and teardown; run it under the old runner as a baseline. Translate its imports and hooks, configure the intended Vitest environment, then run `npx vitest run path/to/file.test.ts`. Compare assertions, side effects and failures before migrating more files.

| Existing pattern | Migration question | Verification |
| --- | --- | --- |
| `before` and `after` | Should setup be suite-wide or per test? | Use the corresponding Vitest hooks and ensure cleanup runs on failure. |
| Chai assertions | Does the assertion depend on a plugin or custom matcher? | Verify it is supported or port the extension; do not assume all plugins transfer. |
| Sinon stub or spy | Is behavior or only call history required? | Use the appropriate `vi` mock or spy and restore it. |
| Callback-style async test | Can completion be represented as a promise? | Return or await the promise, including rejection assertions. |
| Shared fixture | Can simultaneous files mutate the same data? | Use independent resources; compare normal and `--no-file-parallelism` runs. |

Review snapshot changes, timers and environment assumptions. After conversion, run `npx vitest run`, verify test counts and exercise the actual CI report and coverage collection. A passing representative suite does not establish parity for unmigrated tests.
