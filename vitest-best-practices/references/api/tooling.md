# Tooling and extension APIs

## Choose the narrowest integration

| Need | Start with | Verify |
| --- | --- | --- |
| Launch the runner from a script or IDE | [`startVitest`](https://vitest.dev/guide/advanced/#startvitest). Use [`createVitest`](https://vitest.dev/guide/advanced/#createvitest) when you need to configure the instance before starting. | The script propagates failure and closes the instance in one-shot runs. In watch mode, keep it open until the host shuts down. |
| Inspect effective configuration | [`resolveConfig`](https://vitest.dev/guide/advanced/#resolveconfig) returns resolved Vite config in v5. Read the `test` property for Vitest settings. Use [`parseCLI`](https://vitest.dev/guide/advanced/#parsecli) when converting real CLI arguments into filters and options. | Compare the selected project, root, include patterns, and environment with the actual CLI invocation. |
| Emit test metadata or artifacts | Create a [reporter](https://vitest.dev/api/advanced/reporters), and read the [test module](https://vitest.dev/api/advanced/test-module), [test case](https://vitest.dev/api/advanced/test-case), or [artifact](https://vitest.dev/api/advanced/artifacts) types. | Report passed, failed, skipped, retried, and collection-failure cases. Check artifact paths and the exit status. |
| Add a Vite plugin | Read [Using Plugins](https://vitest.dev/guide/using-plugins) and the [VitestPlugin API](https://vitest.dev/api/advanced/plugin). | Run the affected test project with the same transforms and aliases you expect. Check Browser Mode separately if the plugin touches browser resolution. |
| Change execution semantics | Compare [custom environments](https://vitest.dev/guide/environment#custom-environment), [custom pools](https://vitest.dev/guide/advanced/pool), and the [runner configuration](https://vitest.dev/config/runner). | Keep environment setup and teardown paired. Verify worker isolation, cancellation, and errors before replacing the default runner or pool. |
| Implement a benchmarking integration | Read [Custom Benchmark Provider](https://vitest.dev/guide/advanced/benchmark-provider) for the provider contract. | Check both measurement and serialization. Compare with the default provider under equivalent conditions. |

Use the documented API for the installed major. Consult [Import and export test runs](https://vitest.dev/api/advanced/import-example) and the [official index](official-docs.md) for task specifications, projects, collections, metadata, and report merging. Treat an API described as experimental as version-sensitive.
