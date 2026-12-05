# Third-party boundaries

Isolate payment, identity, email, SMS and analytics clients behind application-owned interfaces. Use synthetic results to test success, rejection, timeout and duplicate-event handling; assert the request data and observable application outcome. Restore mocks and avoid real credentials or personal data in fixtures.

A fake client does not prove vendor availability, signatures, redirects or delivery. When authorized, run separately controlled integration tests using the provider's supported test environment; avoid relying on external services in every unit test.

## Boundary contract matrix

| Service | Exercise | Evidence |
| --- | --- | --- |
| Identity | accepted, rejected, cancelled, unavailable | App maps the result to the correct session or error state |
| Payment | approved, declined, timeout, repeated notification | Order changes only for the intended outcome; repeated events do not duplicate effects |
| Email/SMS | accepted for delivery, rejected, unavailable | Correct synthetic recipient/template request and honest feedback, without claiming delivery |
| Analytics | enabled, disabled, client failure | Intended event and attributes only when permitted; failure does not block the main action |

Inject an application-owned adapter and capture calls. Use distinct synthetic identifiers for each operation, drive the returned result, and assert both call count and durable application state. Test a timeout whose eventual response arrives after the app has abandoned the request. Reset the fake and local state after each case; do not use real payment details or credentials.

In the provider's authorized sandbox, independently verify redirect/callback wiring, event authenticity checks, actual delivery, payment lifecycle and reconciliation. A sandbox acceptance is not proof of production availability. For discrepancies retain sanitized operation IDs and timestamps, then distinguish request submission, provider acknowledgement, callback receipt and application processing.

Sources: [mock functions](https://vitest.dev/guide/mocking/functions), [mocking requests](https://vitest.dev/guide/mocking/requests).
