# React component testing

Use Browser Mode when real browser layout, focus or interaction matters. The documented `vitest-browser-react` integration provides `render`, locators, `rerender`, `unmount`, `cleanup`, and `renderHook`; the `/pure` entry does not automatically clean up. Render a representative component with its required providers, interact by role and accessible name, and assert visible outcomes. Prefer a test component over `renderHook` when it makes behavior clearer. See [React integration](https://vitest.dev/api/browser/react) and [component testing](https://vitest.dev/guide/browser/component-testing).

Cover loading, error boundaries, forms, lists, portals and async changes from the user perspective. Supply stable store/router dependencies where needed; restore mocks and clean up mounted trees. For SSR, hydration, navigation across pages, authentication and framework server behavior, pair component tests with a framework-aware integration or E2E harness rather than treating Browser Mode's iframe as a full application server.

## Setup and workflow

1. Configure Browser Mode, the React Vite plugin and a supported provider as in the [official React configuration](https://vitest.dev/guide/browser/#configuration). Install the community integration compatible with the project.
2. Follow the [complete render and interaction example](https://vitest.dev/api/browser/react); `render` is asynchronous, so await it before using the returned locators.
3. Supply context via the documented `wrapper` option. For portals, understand that queries use `baseElement`, normally `document.body`; scope with the returned `locator` when appropriate.
4. Exercise the accessible control and assert visible loading, success and failure states. Use `rerender` for a prop transition and `unmount` to check cleanup; the regular entry registers cleanup, while `/pure` requires explicit cleanup.

| Symptom | Check |
| --- | --- |
| JSX/component transform fails | React plugin and Vite configuration, before debugging assertions. |
| Locator is missing or ambiguous | Await `render`, inspect accessible names and query scope; portals may render outside the container. |
| State leaks between tests | Check `/pure`, explicit unmount/cleanup, providers and restored mocks. |
| Browser test passes but SSR fails | Add a framework-aware server/hydration test; rendering in the iframe does not exercise SSR. |

For hooks, `renderHook` exists, but the [React API](https://vitest.dev/api/browser/react) recommends component-oriented tests where practical. Diagnose asynchronous changes with retrying `expect.element` rather than sleeps.
