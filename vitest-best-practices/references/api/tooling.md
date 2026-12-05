# Tooling and extension APIs

## Choose an API for the task

| Need | Start with | Verify |
| --- | --- | --- |
| Launch the runner from a script or IDE | Use [`startVitest`](https://vitest.dev/guide/advanced/#startvitest). Use [`createVitest`](https://vitest.dev/guide/advanced/#createvitest) if you need to configure the instance first. | Check that a failed test sets a failing exit status and that a single run closes the instance. In watch mode, close the instance when the host shuts down. |
| Inspect resolved configuration | In Vitest 5, [`resolveConfig`](https://vitest.dev/guide/advanced/#resolveconfig) returns the resolved Vite config. Read its `test` property for Vitest settings. Use [`parseCLI`](https://vitest.dev/guide/advanced/#parsecli) to turn CLI arguments into filters and options. | Run the same command in the terminal and compare the project, root, include patterns, and environment. |
| Emit test metadata or artifacts | Write a [reporter](https://vitest.dev/api/advanced/reporters) using the [test module](https://vitest.dev/api/advanced/test-module), [test case](https://vitest.dev/api/advanced/test-case), or [artifact](https://vitest.dev/api/advanced/artifacts) types. | Run passing, failing, skipped, and retried tests. Check what the reporter writes when collection fails. Verify artifact paths and the exit status. |
| Add a Vite plugin | Read [Using Plugins](https://vitest.dev/guide/using-plugins) and the [VitestPlugin API](https://vitest.dev/api/advanced/plugin). | Run the test project with the expected transforms and aliases. If the plugin affects how browser imports resolve, run Browser Mode too. |
| Change how tests run | Compare [custom environments](https://vitest.dev/guide/environment#custom-environment), [custom pools](https://vitest.dev/guide/advanced/pool), and the [runner configuration](https://vitest.dev/config/runner). | Check teardown, worker isolation, cancellation, and error reporting before replacing the default runner or pool. |
| Write a benchmark provider | Read [Custom Benchmark Provider](https://vitest.dev/guide/advanced/benchmark-provider). | Check how the provider measures and serializes results. Compare it with the default provider under the same conditions. |

Use the API documented for your installed major version. See [Import and export test runs](https://vitest.dev/api/advanced/import-example) and the [official index](official-docs.md) for task specifications, projects, collections, metadata, and report merging. Check the docs for your exact release before using an experimental API.
