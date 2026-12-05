# Mock classes

Use [`vi.fn(class …)`](https://vitest.dev/guide/mocking/classes) for a constructor dependency, or spy on a specific method when the test needs the real constructor behavior. Use a class or regular constructable function rather than an arrow function for a replacement invoked with `new`.

```ts example=node
import { expect, test, vi } from 'vitest'

class NotificationQueue {
  constructor(readonly topic: string) {}

  label() {
    return `queue:${this.topic}`
  }
}

test('creates a queue on the requested topic', () => {
  const Queue = vi.fn(NotificationQueue)
  const notifications = new Queue('notifications')

  expect(Queue).toHaveBeenCalledWith('notifications')
  expect(notifications.label()).toBe('queue:notifications')
})
```

Use `mock.instances` when the instance constructed is part of the assertion. For an imported class, check [module mocking](modules.md) and use a factory with the right export shape. Verify behavior that depends on prototype methods or `instanceof` during a v5 upgrade. Class mock prototype chaining [changed in Vitest 5](https://vitest.dev/guide/migration/#class-mocks-keep-prototype-methods).
