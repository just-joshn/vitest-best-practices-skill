# Component testing

Use Browser Mode for real rendering and interactions. Choose an isolation strategy for a small component's contract or an integration strategy for connected behavior; retain a separate end-to-end layer for full deployed journeys. Render through the project's existing framework integration and clean up its mounted tree after each test.

Test user-visible output and state transitions: props, callbacks, async loading/error states, validation, and keyboard access. Prefer semantic locators and awaited interactions/assertions to implementation details. Mock external boundaries when needed and restore the mocks. The official integration example uses framework-specific packages; install those separately rather than assuming Vitest supplies a renderer.

## Practical case matrix

| Contract | Arrange and interact | Observe |
| --- | --- | --- |
| Props and composition | Render defaults, boundary values, children and provider-dependent variants | Accessible output and layout-relevant content reflect inputs |
| Controlled input | Change input and supply updated value as the parent would | Callback receives the value and displayed state follows the contract |
| Submission | Submit valid and invalid data, including keyboard submission | Correct payload once; errors are associated and success clears or retains state as designed |
| Async dependency | Hold, resolve and reject an injected client | Loading, success and recoverable failure are visible; stale responses do not replace newer data |
| Lifecycle | Mount, update and unmount | Subscriptions and timers are released; no action occurs after unmount |

Create a fresh tree and test-specific provider values for every case. Await real user interactions and visible completion rather than a fixed delay. Assert callbacks alongside rendered effects; a callback alone does not prove the user sees a useful result. Use the framework's renderer and cleanup convention as in the linked official integration, without assuming one framework's API works for another.

For failures inspect the accessible tree and pending requests first. Integration tests still need to verify routing, real backend contracts and the deployed application; a mocked component test cannot do so.

Sources: [component testing strategies](https://vitest.dev/guide/browser/component-testing#component-testing-strategies), [Testing Library integration](https://vitest.dev/guide/browser/component-testing#testing-library-integration), [interactivity](https://vitest.dev/api/browser/interactivity).
