# GitLab CI

Apply [CI/CD](ci-cd.md)'s provider-agnostic workflow. Run `npx vitest run --reporter=default --reporter=junit` and configure the CI platform to collect the JUnit file even after a failed test run. In Vitest 5 its default is `.vitest/junit/output.xml`; explicitly configure an output path if your installed version or pipeline expects another location.

For sharding upload uniquely named blob reports from every shard, then collect and merge them. Artifact publication must not convert a failing test job to success. Configure runner image, cache, retention and GitLab-specific JUnit ingestion according to the platform, not by assuming Playwright's pipeline syntax.

Sources: [JUnit reporter](https://vitest.dev/guide/reporters#junit-reporter), [v5 artifact defaults](https://vitest.dev/guide/migration#generated-reports-and-artifacts-use-the-vitest-directory).

## Execution and collection

Use a runner image with the project's Node version and locked dependencies. Start required services and check readiness, then run the command above. Configure the GitLab job to retain the XML and register it as a test report even if tests fail. Confirm the path from `test.outputFile` or the version-specific default; a report publisher cannot discover a file that was never written.

For a parallel suite, upload one uniquely named blob artifact per shard, download all of them in a downstream merge job, and publish the merged JUnit. Keep each shard's test status authoritative; a successful artifact or merge step must not turn a failure green. Exact job dependencies, always-run conditions, cache configuration and JUnit ingestion syntax are GitLab features, not Vitest API; verify them in the provider documentation.

| Failure | Diagnostic |
| --- | --- |
| Empty test report | Check the job directory, XML path, test selection and whether collection completed. |
| Missing merge input | Inspect each shard job and its failure-time artifact policy. |
| Works outside the runner | Compare Node, OS libraries, service addresses and browser setup. |
