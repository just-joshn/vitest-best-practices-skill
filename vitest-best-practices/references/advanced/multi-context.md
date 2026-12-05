# Tabs, windows and contexts

Test app-level message handling and state transitions with injected senders and isolated state. Verify that a missing or failed response leaves the application in a usable state. Dispose event listeners and close resources after each test.

Vitest Browser Mode runs tests in a browser, but a unit/component test does not establish real popup blocking, separate browser context isolation, OAuth redirects or cross-window lifecycle. Use a browser automation harness for those integration journeys; do not infer a multi-context API from Vitest's test context.

## Cases and handoff

* **Popup:** successful reply, cancellation, blocked opening, and a window closed before replying. Assert the application recovers and removes its listener in each case.
* **Coordination:** deliver a state-change notification, a duplicate and an out-of-order message to independent stores. Check the intended update and that closing one participant does not destroy the other's state.
* **Authentication:** model a successful or rejected callback using synthetic messages; verify the initiating view's state without putting credentials into fixtures.

Use a controlled sender that records listeners and messages. Install it before the action, await the app's completion signal, and remove listeners in cleanup. In the integration lane, independently verify actual popup creation and blocking, redirects, window closure, tab isolation and cross-window communication in supported browsers. On failure, distinguish “window never opened,” “callback never arrived,” and “callback was received but ignored” with sanitized event traces.

Sources: [Browser Mode](https://vitest.dev/guide/browser), [test context](https://vitest.dev/guide/test-context), [component testing](https://vitest.dev/guide/browser/component-testing).
