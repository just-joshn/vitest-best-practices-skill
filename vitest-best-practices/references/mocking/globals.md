# Stub globals and environment variables

Use [`vi.stubGlobal`](https://vitest.dev/api/vi#vi-stubglobal) when code reads a browser capability or a runtime global that the environment does not implement. Use [`vi.stubEnv`](https://vitest.dev/api/vi#vi-stubenv) for a value read through `process.env` or `import.meta.env`. Restore stubs with `vi.unstubAllGlobals` and `vi.unstubAllEnvs`, or use the documented configuration options when appropriate.

```ts example=node
import { afterEach, expect, test, vi } from 'vitest'

afterEach(() => {
  vi.unstubAllEnvs()
})

function chooseStorage() {
  return process.env.VITEST_EXAMPLE_STORAGE === 'remote' ? 'remote' : 'memory'
}

test('chooses remote storage when requested', () => {
  vi.stubEnv('VITEST_EXAMPLE_STORAGE', 'remote')
  expect(chooseStorage()).toBe('remote')
})
```

If the application captures the value during module evaluation, stub before importing the application and use a fresh dynamic import when required. Stubbing a value does not validate the underlying browser capability. Use [Browser Mode](../browser-mode/browser-mode.md) when the real API is what you are testing.
