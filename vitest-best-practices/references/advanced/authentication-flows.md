# Authentication flows

Exercise session expiry, renewal, logout, verification and reset as application state transitions, including invalid or expired tokens and failure feedback. Mock external delivery boundaries with synthetic data, and verify the application sends the intended request without exposing credentials in logs or snapshots. Clean session state between tests.

Use [clock mocking](../mocking/clock-mocking.md) for deterministic expiry. Actual email delivery, identity-provider redirects, MFA and persistent cookie behavior require separate controlled integration coverage.

## Flow cases and evidence

| Flow | Cases | Assert |
| --- | --- | --- |
| Verification | Valid, expired, already used, delivery failure | Status changes only on valid confirmation. Failure gives actionable feedback. |
| Password reset | Unknown account, valid or expired token, invalid new password, successful reset | Generic request feedback where required, validation and completion state, and no token in logs. |
| Session | Expiry, warning, successful renewal, failed renewal | The warning and resulting state match the controlled clock and response. |
| Persistence | Remember selected or unselected, restart | The app requests the intended persistence policy. Check actual persistence in integration. |
| Logout | Current session and all-session request, network failure | Local state and request are correct. A failure is not reported as remote success. |

Start each case with a fresh synthetic user and controlled delivery or session client. Capture the request at that boundary, drive the response, and assert visible state and the absence of unintended extra calls. For time-dependent transitions, advance a controlled clock and restore it afterward. Keep reset links and credentials out of snapshots.

In a controlled integration environment, verify delivery to a test inbox, expiry and authorized one-time use of tokens, browser restart behavior, and server-side session termination. If logout appears successful but the session remains active, distinguish local UI cleanup from server revocation. Capture sanitized request IDs and timestamps.

Sources: [mocking timers](https://vitest.dev/guide/mocking/timers), [mock functions](https://vitest.dev/guide/mocking/functions), [test context cleanup](https://vitest.dev/guide/test-context#ontestfinished).
