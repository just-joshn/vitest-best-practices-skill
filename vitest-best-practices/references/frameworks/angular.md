# Angular

Choose the project's Angular-aware test setup for component compilation, dependency injection, change detection, and cleanup. Use Vitest for isolated logic where compatible with the project's tooling; use Browser Mode for real-browser behavior only after configuring the required framework integration. Assert user-facing behavior, validation and accessibility, and provide controlled services rather than reaching into component internals.

Vitest's [component testing guide](https://vitest.dev/guide/browser/component-testing) explains Browser Mode and user-focused tests, but does not establish a built-in Angular rendering adapter. Do not copy a Playwright component fixture into Vitest or assume framework lifecycle setup exists. Hand off router, hydration, server and full-app flows to the project's framework-specific integration or E2E harness.

## Boundary and handoff

| Concern | Appropriate evidence |
| --- | --- |
| Pure validation or transformation | Isolated Vitest test of the function and its error cases. |
| Component, dependency injection and change detection | The project's supported Angular-aware setup, with controlled services and explicit cleanup. |
| Navigation, overlays, SSR and hydration | Framework-aware integration or E2E test against the app. |

Before adopting a component recipe, establish the project's Angular compiler, test environment and lifecycle support; the Vitest guide alone is not a setup recipe for Angular. Exercise form validation and loading/error states through accessible output, then verify routing and server behavior in the appropriate app-level harness. If a component does not compile or its dependencies are missing, investigate framework setup and providers first; a browser locator retry cannot fix compilation or injection. A mocked service proves only the component's response to that service.
