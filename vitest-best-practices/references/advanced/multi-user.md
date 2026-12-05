# Multiple users and collaboration

Model separate users explicitly and give each independent state. Test role decisions, conflicting edits and ordering of updates at the application boundary; assert both participants' resulting states and clean all fixtures. For asynchronous work await the actual completion condition instead of a fixed delay.

```ts example=node
import { expect, test } from 'vitest'

test('rejects a stale edit', () => {
  const apply = (current: number, expected: number) => current === expected ? 'saved' : 'conflict'
  expect(apply(2, 1)).toBe('conflict')
  expect(apply(2, 2)).toBe('saved')
})
```

This checks an optimistic-lock decision, not real concurrency, transport, shared persistence or isolation between browser contexts. Cover those with a controlled multi-client integration environment.

## Collaboration matrix

| Scenario | Arrangement and action | Evidence |
| --- | --- | --- |
| Roles | Owner and viewer receive the same document | Owner can request an edit; viewer gets a denial and no changed state |
| Concurrent edit | Both start at version 1; one saves version 2 before the other submits | Second gets conflict, retains its unsaved input, and can reload or resolve |
| Live update | Deliver an update to two independent user stores | Both converge on the new version without duplicating the event |
| Presence | Join, disconnect, reconnect | Presence appears, disappears, and returns without duplicate entries |
| Messaging | Deliver, duplicate, or fail a message | Sender gets accurate pending/failure state; recipient sees one ordered message |

Give each participant separate state, synthetic identity and client; use an explicit barrier or controlled promises to choose the order of operations. Await acknowledgements or observable state, not a sleep. Close subscriptions and reset fixtures even when an assertion fails.

For integration, create independent accounts and clients against a disposable shared backend, verify authorization on the server, and exercise actual concurrent writes, transport reconnect and persistence. Record user IDs, document version and sanitized event sequence when diagnosing missing updates; check whether the event was emitted, transported, received and applied before blaming timing.

Sources: [concurrent tests](https://vitest.dev/api/test#test-concurrent), [fixtures](https://vitest.dev/guide/test-context#extend-test-context).
