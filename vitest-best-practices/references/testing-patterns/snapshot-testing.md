# Snapshot testing

Snapshot a small, stable value when reviewing its complete representation adds value. Keep focused assertions for important behavior. Inspect the diff before updating snapshots. A snapshot update is not proof of correctness. Use inline snapshots for short output and file snapshots for larger representations.

```ts example=node
import { expect, test } from 'vitest'

test('formats a stable summary', () => {
  expect({ name: 'Ada', active: true }).toMatchInlineSnapshot(`
    {
      "active": true,
      "name": "Ada",
    }
  `)
})
```

Visual snapshots are distinct browser screenshot comparisons: see [visual regression](visual-regression.md).

Source: [snapshot guide](https://vitest.dev/guide/snapshot).
