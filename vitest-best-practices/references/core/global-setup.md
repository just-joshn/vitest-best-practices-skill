# Global setup and teardown

Use [globalSetup](https://vitest.dev/config/globalsetup) to start an expensive service or prepare a dedicated test database once for the relevant run or project. It runs before workers are created, only when tests are queued, in a different global scope. Configure a setup file path under `test.globalSetup`. Export a default setup function returning cleanup, or named `setup` and `teardown` functions. Multiple setup files tear down in reverse order.

Pass serializable connection information with `project.provide` and access it with `inject` in tests. Augment `ProvidedContext` for TypeScript as shown in the official guide. A global variable or object reference created in setup is not shared with workers. Keep credentials out of logs and never put mutable per-test records in one global account.

| Need | Choose | Risk |
| --- | --- | --- |
| Service and migration once | `globalSetup` | Handle partial startup failure and clean up resources you own. |
| Matcher registration per file | `setupFiles` | Runs before every test file, so make initialization repeatable. |
| Test-specific record | Fixture / hook | Allocate unique data and clean it in `finally`. |
| Watch rerun preparation | `project.onTestsRerun` | Teardown normally waits for watch process exit. |

## Start and stop a test service

1. Put service creation in the global setup file. Allocate an ephemeral port or isolated namespace where possible. Wait until the service is healthy before providing its URL or connection details.
2. Register teardown or return a cleanup function. If startup fails before registration, release any resources that started. Verify cleanup on an assertion failure as well as on success.
3. Use `provide`/`inject` for serializable data only. Keep the server or connection handle in setup scope. Create mutable records in [fixtures](fixtures-hooks.md) and restore them at the same scope.
4. Test a single project selection and the normal run. Confirm the service starts once at the intended level. If tests reuse the watch process, use `onTestsRerun` to refresh required state and check a second run.

Wait on a health check with a timeout before tests start. If the service is unavailable, fail with a useful error. In parallel CI jobs, use isolated namespaces and ephemeral ports, not just worker IDs. Cleanup must target only resources created by that run and must not reset a shared database. See [fixtures](fixtures-hooks.md), [setupFiles](https://vitest.dev/config/setupfiles), and [provide](https://vitest.dev/config/provide).
