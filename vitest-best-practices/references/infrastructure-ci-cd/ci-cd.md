# CI/CD workflow

1. Use a supported Node version, a lockfile-based clean install, and the same Vitest/configuration as local development. Run `npx vitest run` for a single non-watch run and preserve its exit status.
2. For Browser Mode install the selected provider and its browser/system dependencies, configure an instance and use headless mode where supported. Node tests do not need a browser; jsdom is not a real browser. See [Browser Mode](https://vitest.dev/guide/browser/).
3. Publish test reports and relevant failure artifacts even when tests fail. Restrict access and retention because logs and screenshots can contain secrets. Do not expose secrets to untrusted test code.
4. Add shards only when worthwhile. Upload each blob and merge after all shards finish. Keep full-suite runs alongside selective runs. See [sharding](parallel-sharding.md), [reporting](reporting.md) and [coverage](test-coverage.md).

Provider setup, caching and artifact syntax belong to the CI provider; this guide intentionally supplies no provider-specific templates. Sources: [CLI](https://vitest.dev/guide/cli), [reporters](https://vitest.dev/guide/reporters), [performance](https://vitest.dev/guide/improving-performance).

## Job and artifact ordering

1. Check out the intended revision, make any needed Git base available, select Node, and install dependencies from the lockfile. Cache downloads using the provider's cache mechanism. Install dependencies even when a cache is available.
2. Prepare only the services and browser dependencies required by the selected projects. Wait for readiness and supply non-production credentials with appropriate permissions.
3. Run `npx vitest run` with the intended reporters and optional coverage. Preserve the command's status independently from artifact collection.
4. Collect JUnit, coverage, logs and configured browser artifacts after both success and failure. Use the actual configured paths and review retention and access.
5. For shards, wait for every job, gather uniquely named blob files, merge, publish the merged report and still fail the pipeline if any shard failed or is missing. See [sharding](parallel-sharding.md).

## Diagnose pipeline failures

| Failure | Check first | Next action |
| --- | --- | --- |
| No tests or unexpected selection | Checkout, config, project and filters; Git history for `--changed`. | Compare the selected files with a local full run. |
| Works locally, fails in CI | Node and lockfile, OS, time, service readiness, environment and resource limits. | Reproduce the same command and inputs; do not expose secrets in diagnostics. |
| Report missing | Reporter enabled, output path, job working directory and failure-time upload policy. | Inspect job logs and publish the complete output directory where needed. |
| Browser launch fails | Selected provider, browser binaries and required system libraries. | Follow that provider's installation guidance; Node-only tests need none of these. |
| Green pipeline despite failed tests | Shell and job failure propagation, conditional upload and merge status. | Preserve the original test status and make missing shards an error. |

CI-vendor YAML, cache keys and approval policy are provider features, not Vitest configuration. Consult that provider's documentation for exact syntax rather than transplanting another tool's workflow.
