# Drag and drop

Test reorder and move logic independently with examples for same-list, cross-list, invalid target and unchanged position. In a browser component test, verify the resulting visible order and keyboard-accessible alternative. Clean up rendered state after each test.

Native drag events, file drops, touch gestures, cross-frame dragging and pointer fidelity need tests in the actual browser/device environment. A direct state update proves domain behavior, not an end-to-end drag.

```ts example=node
import { expect, test } from 'vitest'

test('reorders without changing the original list', () => {
  const items = ['a', 'b', 'c']
  const moved = [...items]
  moved.splice(2, 0, moved.splice(0, 1)[0])
  expect(moved).toEqual(['b', 'c', 'a'])
  expect(items).toEqual(['a', 'b', 'c'])
})
```

Sources: [component testing](https://vitest.dev/guide/browser/component-testing), [browser interactivity](https://vitest.dev/api/browser/interactivity).
