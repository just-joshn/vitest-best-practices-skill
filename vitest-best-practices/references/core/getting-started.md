# Getting started with Vitest

Use Vitest for fast unit and integration tests in a Vite-compatible project. Follow the [installation guide](https://vitest.dev/guide/) for current Node and Vite requirements and install `vitest` as a development dependency. Use a `.test.ts` or `.spec.ts` file and explicit imports.

```ts example=node
import { expect, test } from 'vitest'

test('calculates a total', () => {
  const total = [100, 250].reduce((sum, price) => sum + price, 0)
  expect(total).toBe(350)
})
```

Run `npx vitest` for watch mode or `npx vitest run` for a single CI run. Narrow a failure with `npx vitest run path/to/file.test.ts` and `-t 'calculates a total'`; then rerun the whole relevant suite. If no tests are found, check the working directory, file suffix, and [include configuration](https://vitest.dev/config/include).

Choose Node for pure logic, a DOM emulator only when appropriate, or [Browser Mode](https://vitest.dev/guide/browser/) for real-browser behavior. Browser Mode runs test modules in the browser; it is not automatically a full deployed-application E2E runner. See [test architecture](../architecture/test-architecture.md) and [configuration](configuration.md).
