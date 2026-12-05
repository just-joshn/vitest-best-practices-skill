# Electron

Keep main-process decisions, serialization and renderer-facing logic in modules that can be tested without launching the app. Inject and observe IPC boundaries. Test error results as well as successful messages, and remove listeners during cleanup.

Use an Electron integration runner for native dialogs, window lifecycle, operating system behavior, packaging, and IPC between processes. Run the packaged app when the check depends on what ships.

## Test boundaries and handoff

| Boundary | Isolated cases | Host integration must verify |
| --- | --- | --- |
| Main process | Window-opening decisions, invalid inputs, error mapping | Actual window creation, closure and multi-window behavior |
| IPC | Request and response shape, rejected operation, listener removal | Real renderer/preload/main communication and configured isolation |
| Renderer | Loading, success and failure using an injected bridge | The packaged renderer exposes only its intended bridge and renders correctly |
| Native features | App response to dialog cancellation or filesystem failure | Dialogs, menus, clipboard and notifications on supported operating systems |
| Distribution | Version and configuration decisions | Install/launch and resource paths in the packaged build |

Give each case a fresh fake bridge. Record messages and remove listeners in teardown. Assert that the renderer receives an error when IPC fails. In the app test, use a temporary profile and files. Close every window and stop the process even after a failure.

For a broken IPC flow, capture sanitized channel, request ID and process-side error to distinguish an absent listener from a rejected handler or renderer update failure. A successful mocked channel is not proof of the production preload or packaging configuration.

Sources: [mock functions](https://vitest.dev/guide/mocking/functions), [fixture cleanup](https://vitest.dev/guide/test-context#setup-and-cleanup-with-oncleanup).
