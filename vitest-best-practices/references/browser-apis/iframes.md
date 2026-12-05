# Iframes

For same-origin embedded content, use `page.frameLocator` with the iframe's locator, then query its document by role or label. It is currently **Playwright provider only**. Cross-origin interactive actions can work, but `expect.element` cannot query cross-origin content by default. See [frameLocator](https://vitest.dev/api/browser/context#framelocator).

Vitest documents disabling web security in Playwright launch options or a server-side custom command as alternatives. Disabling web security changes the security model: use only an isolated test browser with trusted content, never as evidence that cross-origin security works. For nested frames, third-party embeds, navigation and cross-origin security flows beyond this boundary, use a dedicated E2E harness. Trace View snapshots do not capture iframe contents; inspect the live test or another appropriate artifact instead ([trace limitations](https://vitest.dev/guide/browser/trace-view#what-snapshots-capture)).

## Decision and diagnosis

| Case | Approach | Limitation |
| --- | --- | --- |
| Same-origin iframe component | Playwright provider and `page.frameLocator`; query within the frame. | Wait for the content through a locator assertion, not an arbitrary delay. |
| Cross-origin interaction | Review the documented `frameLocator` limitations. | Actions may work while browser-side assertions cannot inspect the other origin. |
| Nested frames, external identity or payment flow | Dedicated E2E harness and controlled fixtures. | A component test of the container does not prove the external flow. |

Follow the [official frame example](https://vitest.dev/api/browser/context#framelocator) with a controlled iframe fixture. First verify the iframe itself exists, then query its contents and assert the user-visible result. If the outer locator works but a frame assertion fails, check provider, origin and content readiness before changing selectors. If a trace appears empty inside the frame, inspect it live: Trace View omits iframe contents.

Where the application owns the parent/frame message contract, unit-test its message handler separately with controlled data; this checks the handler, not cross-origin browser enforcement or a third-party integration.
