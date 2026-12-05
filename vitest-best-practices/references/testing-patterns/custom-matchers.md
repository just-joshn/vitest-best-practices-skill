# Custom matchers

Prefer existing assertions; extract a custom matcher only when it makes repeated domain checks clearer. Register it with `expect.extend`, return a `pass` boolean and a useful lazy `message`, and handle negation and async behavior as documented. TypeScript matcher declarations belong in a separately included declaration file; keep their types consistent with the implementation.

```ts example=node
import { expect, test } from 'vitest'

declare module 'vitest' {
  interface Matchers<R, T> {
    toBeEven: () => R
  }
}

expect.extend({
  toBeEven(received: number) {
    return {
      pass: received % 2 === 0,
      message: () => `expected ${received} ${this.isNot ? 'not ' : ''}to be even`,
    }
  },
})

test('custom matcher', () => {
  expect(4).toBeEven()
})
```

For shared matchers, move the type augmentation to an included declaration file and register the implementation in the project's setup.

Source: [extending matchers](https://vitest.dev/guide/extending-matchers).
