# Skips, expected failures, and annotations

| Intent | Vitest mechanism | Caution |
| --- | --- | --- |
| Not applicable | `test.skip`, `test.skipIf`, `test.runIf` | Record why and remove the condition when obsolete. |
| Planned test | `test.todo` | Does not exercise behavior. |
| Known reproducible defect | `test.fails` | Runs and expects failure. An unexpected pass fails. Track and remove it when fixed. |
| Slow operation | Per-test `timeout` option | Diagnose the wait first. There is no Playwright `test.slow()` multiplier. |
| Diagnostic note or attachment | Context `annotate` | Reporter output varies. Do not attach secrets. |

```ts example=node
import { expect, test } from 'vitest'

test('annotates an observable result', async ({ annotate }) => {
  const result = 2 + 2
  await annotate('Arithmetic result was calculated')
  expect(result).toBe(4)
})

test.fails('known incorrect result is detected', () => {
  expect(2 + 2).toBe(5)
})
```

For runtime conditions, use the test context's `skip`. Use `skipIf` for conditions known during collection. Avoid committed `test.only` and configure `allowOnly: false` in CI. Vitest annotations are reporter metadata, not Playwright test steps. For readable phases, use well-named local helpers rather than inventing a step API.

Sources: [test API](https://vitest.dev/api/test#test-skip), [test context](https://vitest.dev/guide/test-context#annotate), [annotations and reporters](https://vitest.dev/guide/test-annotations), [allowOnly](https://vitest.dev/config/allowonly).
