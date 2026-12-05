# Forms and validation

Test valid submission, missing required values, boundary values and actionable error messages. Cover conditional fields, multi-step state, reset and asynchronous failures where relevant. Browser component tests should interact through labeled controls and verify visible feedback; avoid asserting private component state alone.

```ts example=node
import { expect, test } from 'vitest'

test('requires a nonblank display name', () => {
  const validate = (name: string) => name.trim() ? null : 'Name is required'
  expect(validate('  ')).toBe('Name is required')
  expect(validate('Ada')).toBeNull()
})
```

This domain test does not establish native form behavior or keyboard interaction; cover those in Browser Mode.

Sources: [component testing](https://vitest.dev/guide/browser/component-testing), [browser locators](https://vitest.dev/api/browser/locators).
