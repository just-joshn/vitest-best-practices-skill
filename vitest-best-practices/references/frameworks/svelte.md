# Svelte

The documented community `vitest-browser-svelte` integration renders Svelte components and returns Browser Mode locators, `rerender`, `unmount`, and `cleanup`. The `/pure` entry does not register automatic cleanup. Supply props and context as appropriate. Test rendered behavior, bindings, snippets and accessibility rather than internal state. If a custom target is supplied, append it to the document first. See [Svelte integration](https://vitest.dev/api/browser/svelte).

Exercise async changes through awaited interactions and `expect.element`. Test server rendering and whole-app navigation separately with framework-aware integration or E2E tools. See [component testing](https://vitest.dev/guide/browser/component-testing).

## Setup and workflow

1. Configure Browser Mode and the Svelte Vite plugin using the [official framework setup](https://vitest.dev/guide/browser/#configuration), then install the community integration.
2. Follow the [complete Svelte counter example](https://vitest.dev/api/browser/svelte): await `render`, pass component props, click by role and assert the visible result.
3. The API accepts props directly or mount options. Append a custom `target` yourself; query scope is controlled by `baseElement` in the third argument.
4. Await `rerender` for prop changes and `unmount` for teardown. The normal entry registers cleanup; `/pure` does not, so clean up explicitly.

| Symptom | Check |
| --- | --- |
| Component cannot be transformed | Svelte Vite plugin and component configuration. |
| Missing expected prop or context | Compare the supported direct-props and mount-options forms in the integration API. |
| Rendered target is not visible | Ensure the custom target is attached and the locator searches the intended base element. |
| Leftover DOM or state | Check `/pure`, unmount and cleanup. |
| Server-rendered app differs | Add framework-aware server/hydration and navigation tests; Browser Mode rendering is not that runtime. |
