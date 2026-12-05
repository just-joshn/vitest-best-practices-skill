# Other CI providers

For CircleCI, Azure DevOps, Jenkins or another runner, use the same [CI workflow](ci-cd.md): reproducible install, `npx vitest run`, report collection on failure as well as success, and an unchanged failure exit status. Configure the provider's own JUnit publisher to read Vitest's actual output file; Vitest 5 defaults to `.vitest/junit/output.xml`.

If splitting jobs, assign each shard and artifact a distinct identity, gather all blob JSON files into one directory, and merge using the same Vitest version and configuration. Provider-specific YAML, credentials, caches and deployment policy are outside Vitest's documented API.

Sources: [JUnit](https://vitest.dev/guide/reporters#junit-reporter), [blob reporter](https://vitest.dev/guide/reporters#blob-reporter), [migration](https://vitest.dev/guide/migration#generated-reports-and-artifacts-use-the-vitest-directory).

## Portable pipeline contract

1. Check out the requested revision, choose the supported Node runtime and install locked dependencies.
2. Start and wait for required services; install browser and system dependencies only for the configured Browser Mode provider.
3. Run `npx vitest run --reporter=default --reporter=junit`, preserving its exit status.
4. Publish the JUnit file and diagnostic artifacts on failure as well as success. Verify the actual `test.outputFile` or v5 default path.
5. If sharded, collect every unique blob before merging, publish the final result and fail on any failed or missing shard.

## Provider handoff

| Runner | Provider-specific questions to resolve in its documentation |
| --- | --- |
| CircleCI | How are workspace files passed between jobs, and which conditions retain failed-job artifacts? |
| Azure DevOps | Which test-results publisher reads the generated JUnit path, and does it run after a failed test step? |
| Jenkins | How does the pipeline retain the test status while archiving and publishing XML, including parallel branches? |
| Any other runner | How are job dependencies, artifact naming, secret access and cache invalidation expressed? |

These are integration questions, not claims about proprietary behavior. Do not reuse another provider's YAML blindly. If the pipeline is green but a test failed, inspect error handling; if XML is absent, inspect the reporter, path and artifact conditions before changing the test.
