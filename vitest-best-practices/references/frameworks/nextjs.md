# Next.js

Use Vitest for isolated pure logic and compatible client-component tests, with the project's framework setup and explicit mocks for boundaries. Test loading, error, accessibility and user interactions through rendered output. Vitest's [component testing guide](https://vitest.dev/guide/browser/component-testing) describes real-browser component testing, not a complete Next.js runtime.

Server components, server actions, route handlers, middleware, SSR/streaming, hydration, navigation and caching need framework-aware integration or E2E tests against a controlled running app. Browser Mode's `page` lives in the test iframe and is not a Playwright navigation object ([context API](https://vitest.dev/api/browser/context#page)). Keep credentials and external services controlled and avoid claiming a mocked client component validates server behavior.

## Boundary and handoff

| Concern | Evidence to collect |
| --- | --- |
| Pure client logic | Vitest unit tests with controlled inputs and error cases. |
| Compatible client component | Framework-configured component render; assert loading, error and interaction states in the browser. |
| Server components, actions, route handlers and middleware | Framework-aware server integration against controlled dependencies. |
| Streaming, hydration, navigation and cache behavior | Running-app integration/E2E evidence, including server and browser behavior. |

First identify whether the code executes on the client, server, or across both boundaries. For a client test, supply controlled dependencies and verify visible behavior; hand off the real server request and navigation to the app harness. When a component test fails on framework imports or transforms, inspect the project's framework configuration and mocks before changing the UI assertion. When it passes but the running app fails, inspect the server response and hydration separately; a mocked client render is not evidence that either succeeded. The [component testing guide](https://vitest.dev/guide/browser/component-testing) does not provide a full Next.js runtime.
