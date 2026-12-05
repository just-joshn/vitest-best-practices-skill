# Mock modules

Read [Mocking Modules](https://vitest.dev/guide/mocking/modules) before designing a mock around import order.

| Situation | Recommended mechanism |
| --- | --- |
| Replace an import throughout one test file | Put `vi.mock(import('./module'), factory)` at module top level. The module promise syntax gives TypeScript enough information to check the factory. |
| Refer to mock state from a hoisted factory | Create the state with [`vi.hoisted`](https://vitest.dev/api/vi#vi-hoisted). A factory cannot read ordinary variables before they initialize. |
| Replace a module in one test | Register `vi.doMock` before a dynamic `import()`. Remove the mock in cleanup and reset cached consumers before another test imports them. |
| Keep other real exports | Use the factory's `importOriginal` and spread the returned exports. Include a `default` key if the module has a mocked default export. |
| Observe exports in Browser Mode | Use `vi.mock(import('./module'), { spy: true })`. Native browser ESM namespace objects are sealed, so `vi.spyOn` cannot reconfigure them. |

```ts example=node
import { expect, test, vi } from 'vitest'
import { availableParallelism, platform } from 'node:os'

vi.mock(import('node:os'), async (importOriginal) => ({
  ...await importOriginal(),
  availableParallelism: vi.fn(() => 2),
}))

test('replaces the CPU estimate and preserves the platform export', () => {
  expect(availableParallelism()).toBe(2)
  expect(platform()).toBe(process.platform)
})
```

## Fix a mock that never takes effect

1. Verify the mock resolves the same module as the production import. Directly import `vi` from `vitest`, or use configured globals, so the transform recognizes hoisted calls.
2. Check whether a setup file imported the module too early. Use [`vi.resetModules`](https://vitest.dev/api/vi#vi-resetmodules) only when you need to invalidate module cache before importing again. Resetting the cache does not clear the mock registry or reevaluate an existing static import.
3. Check the call site. A function in a module calling another function through a local binding still calls that binding when you replace the export. Inject the dependency or keep a real-behavior test. See [module mocking pitfalls](https://vitest.dev/guide/mocking/modules#mocking-modules-pitfalls).

## Keep a mock local to one test

If `client.ts` imports `./dependency`, register `vi.doMock('./dependency', factory)` before importing `client.ts` dynamically. If the client is already cached, call [`vi.resetModules`](https://vitest.dev/api/vi#vi-resetmodules) before importing it so it reads the mock.

In cleanup, call [`vi.doUnmock('./dependency')`](https://vitest.dev/api/vi#vi-dounmock) or let the mock's disposal scope end. Then call `vi.resetModules()` if a later test needs to import the real client. Unmocking removes the registered replacement, but a cached client still holds its original imports. A later test can import the real dependency directly and still get a mocked result through that cached client.

Keep these tests sequential within the file. Verify isolation by dynamically importing the client in the following test and asserting its real behavior.
