# Tabs, windows and contexts

Test app-level message handling and state transitions with injected senders and isolated state. Verify that a missing or failed response leaves the application in a usable state. Dispose event listeners and close resources after each test.

Use browser automation to test popup blocking, browser context isolation, OAuth redirects, and what happens when another window closes. Vitest's test context does not expose controls for independent browser contexts.

## Cases and handoff

* Test a successful popup reply, cancellation, blocked opening, and a window closed before replying. Assert the application recovers and removes its listener in each case.
* Deliver a state-change notification, a duplicate and an out-of-order message to independent stores. Check the intended update and that closing one participant does not destroy the other's state.
* Model a successful or rejected authentication callback using synthetic messages. Verify the initiating view's state without putting credentials into fixtures.

Use a controlled sender that records listeners and messages. Install it before the action, await the app's completion signal, and remove listeners in cleanup. In integration tests, independently verify actual popup creation and blocking, redirects, window closure, tab isolation and cross-window communication in supported browsers. On failure, use sanitized event traces to determine whether the window opened and whether the callback arrived or was ignored.

Sources: [Browser Mode](https://vitest.dev/guide/browser), [test context](https://vitest.dev/guide/test-context), [component testing](https://vitest.dev/guide/browser/component-testing).
