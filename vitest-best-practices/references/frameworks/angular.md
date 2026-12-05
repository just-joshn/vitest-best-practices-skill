# Angular

Choose the project's Angular-aware test setup for component compilation, dependency injection, change detection, and cleanup. Use Vitest for isolated logic where compatible with the project's tooling. Configure the required framework integration before using Browser Mode for real-browser behavior. Assert user-facing behavior, validation and accessibility, and provide controlled services rather than reaching into component internals.

Follow Vitest's [component testing guide](https://vitest.dev/guide/browser/component-testing) for Browser Mode. Use your project's Angular renderer and lifecycle setup. Run its Angular integration or E2E tests for routing, hydration, server behavior, and full-app flows.

## Boundary and handoff

| Concern | Appropriate evidence |
| --- | --- |
| Pure validation or transformation | Isolated Vitest test of the function and its error cases. |
| Component, dependency injection and change detection | The project's supported Angular-aware setup, with controlled services and explicit cleanup. |
| Navigation, overlays, SSR and hydration | Framework-aware integration or E2E test against the app. |

Before adopting a component recipe, establish the project's Angular compiler, test environment and lifecycle support. Exercise form validation and loading and error states through accessible output. Verify routing and server behavior in app-level tests. If a component does not compile or its dependencies are missing, investigate framework setup and providers first. A mocked service tests the component's response to that service.
