# Mock modules

Read [Mocking Modules](https://vitest.dev/guide/mocking/modules) before designing a mock around import order.

| Situation | Recommended mechanism |
| --- | --- |
| Replace an import throughout one test file | Put `vi.mock(import('./module'), factory)` at module top level. The module promise syntax gives TypeScript enough information to check the factory. |
| Refer to mock state from a hoisted factory | Create the state with [`vi.hoisted`](https://vitest.dev/api/vi#vi-hoisted). A factory cannot read ordinary variables before they initialize. |
| Replace a module in one test | Register `vi.doMock` before a dynamic `import()`, and call `vi.doUnmock` in cleanup or use supported scoped disposal. Static imports have already resolved. |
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
