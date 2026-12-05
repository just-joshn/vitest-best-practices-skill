# Type testing

Use `expectTypeOf` or `assertType` to check compile-time contracts. Runtime execution alone does not establish that a type test passed. Configure and run Vitest's typechecking as documented, and check the file naming/include conventions for the installed version. Include negative cases where an unwanted type must be rejected.

```ts example=node
import { expectTypeOf, test } from 'vitest'

test('type contract', () => {
  expectTypeOf({ id: 1 }).toEqualTypeOf<{ id: number }>()
})
```

Source: [testing types and running typechecking](https://vitest.dev/guide/testing-types).
