# Authentication

Test application session decisions separately from the identity provider: missing, valid and expired credentials; role-specific views; refresh and sign-out. Inject a client or session boundary and use synthetic credentials; reset mocks and storage between cases. Test server-side authorization independently of UI behavior.

Real browser cookie policies, persistent sessions, OAuth/SSO redirects, MFA and cross-browser identity flows need an authorized end-to-end environment. Do not treat a mock identity provider as proof of a real sign-in. Protect any reusable test state as a secret and isolate parallel users.

## Case matrix

| Starting state | Action | Evidence at the application boundary |
| --- | --- | --- |
| No session | Open a protected view | Sign-in is offered; protected data is not rendered |
| Valid user or administrator | Open role-specific view | Only allowed actions are offered for each role |
| Expired session | Make a protected request | Renewal or sign-in is requested; no stale success is shown |
| Refresh rejected | Retry protected action | Credentials are cleared and a recoverable error is shown |
| Signed in | Sign out, then navigate back | App state is cleared and protected content is not reused |

Create independent synthetic sessions per case, including a user with no permissions. Arrange a controlled session client, assert both the call and the resulting view, then clear in-memory and persisted state and restore mocks. Test authorization on the server too: hiding a button is not an access-control check.

## Integration handoff and diagnostics

In a disposable environment, verify real login, callback, cookie attributes, refresh, logout, and account isolation across supported browsers. Exercise an authorized MFA/SSO test account without automating a real person's challenge. If reusable authentication state is used, restrict access, exclude it from source control and logs, expire it, and allocate separate accounts when parallel workers mutate server state.

An unexpected 401 may indicate expired state, a different origin or missing cookie; inspect sanitized response and session metadata before regenerating state. A test that unexpectedly reaches a real identity provider likely mocked the wrong boundary; fail closed rather than logging in to an external account.

Sources: [mock functions](https://vitest.dev/guide/mocking/functions), [fixtures and cleanup](https://vitest.dev/guide/test-context#extend-test-context), [component testing](https://vitest.dev/guide/browser/component-testing).
