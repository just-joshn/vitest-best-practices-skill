# Defensive access-control tests

Verify ordinary access decisions for anonymous, authorized and unauthorized identities, and assert both the safe response status and absence of protected data. Use synthetic identities and isolated test data. Test actual enforcement at the server boundary as well as UI presentation. A hidden button or mocked response is not proof of server authorization.

```ts example=node
import { expect, test } from 'vitest'

test('rejects access for an ordinary non-owner', () => {
  const accessStatus = (viewer: string, owner: string) => viewer === owner ? 200 : 403
  expect(accessStatus('reader', 'owner')).toBe(403)
  expect(accessStatus('owner', 'owner')).toBe(200)
})
```

This illustrates a domain decision only. Real authentication, authorization, session handling and security assessment require an appropriately controlled integration environment and specialist review.

Sources: [writing tests](https://vitest.dev/guide/learn/writing-tests), [test fixtures](https://vitest.dev/guide/test-context#extend-test-context).
