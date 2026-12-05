# Vue and Nuxt

The documented `vitest-browser-vue` integration renders Vue components in Browser Mode, exposes locators and supports mount options, `rerender`, `unmount` and `emitted`. `/pure` does not register automatic cleanup. Pass required plugins and providers; assert on the rendered result of props, events, `v-model`, stores, slots and teleports rather than private component fields. See [Vue integration](https://vitest.dev/api/browser/vue).

Use real browser tests for focus, CSS and user interaction; keep pure composable logic in unit tests where practical. For Nuxt SSR, server routes, middleware and hydration, use a framework-aware integration or E2E harness in addition to component tests; a component rendered in the Vitest iframe does not prove server rendering or navigation. See [component testing](https://vitest.dev/guide/browser/component-testing).

## Setup and workflow

1. Configure Browser Mode and the Vue Vite plugin using the [official configuration](https://vitest.dev/guide/browser/#configuration), then install the documented community integration.
2. Follow the [complete Vue example](https://vitest.dev/api/browser/vue): await `render(Component, { props })`, click an accessible control and await a visible assertion.
3. Pass mount options and the required plugins/providers; the integration uses `container` instead of `attachTo`. Append a custom container to the document yourself.
4. For a prop change, await `rerender` with partial props. Prefer a visible effect over asserting `emitted` directly; explicitly unmount when testing teardown. The normal entry cleans up automatically; `/pure` does not.

| Symptom | Check |
| --- | --- |
| `.vue` file fails to compile | Vue plugin and configuration. |
| Store, injection or router missing | Supply the component's required plugin/provider in mount options. |
| Teleport content not found | Check the documented `baseElement` query scope and whether the target exists. |
| Test state leaks | Check cleanup, custom containers and restored mocks. |
| Nuxt server or hydration behavior differs | Use a framework-aware integration or E2E test; this renderer only tests the component. |

Use [retrying browser assertions](https://vitest.dev/api/browser/assertions) for asynchronous DOM changes, not a fixed delay.
