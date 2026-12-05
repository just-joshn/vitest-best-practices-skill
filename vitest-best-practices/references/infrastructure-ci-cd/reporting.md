# Reports and artifacts

Choose `default` or `verbose` for logs, `junit` for CI ingestion, `json` for tooling, `html` for an interactive archive, and `blob` for later merging. For example, `npx vitest run --reporter=default --reporter=junit`. The HTML reporter requires the matching UI package; follow [HTML reporter setup](https://vitest.dev/guide/reporters#html-reporter).

In Vitest 5 default output paths are `.vitest/junit/output.xml`, `.vitest/json/output.json`, `.vitest/index.html`, and `.vitest/blob/`. Vitest 4 used different defaults, including JSON and JUnit on stdout. Explicit output paths override defaults. Preserve the complete HTML report and relevant attachments. Configure your CI artifact publisher for both pass and failure without swallowing exit status.

Browser failure screenshots, visual reference screenshots, Vitest trace view and provider-specific Playwright traces have different configuration and storage. Do not assume all are produced automatically. Review secrets and access before uploading.

Sources: [reporter output](https://vitest.dev/guide/reporters#reporter-output), [blob reporter](https://vitest.dev/guide/reporters#blob-reporter), [v5 artifacts](https://vitest.dev/guide/migration#generated-reports-and-artifacts-use-the-vitest-directory), [browser traces](https://vitest.dev/guide/browser/trace-view).

## Select and configure reporters

| Consumer | Reporter | Operational consideration |
| --- | --- | --- |
| Human reading job logs | `default` or `verbose` | Keep logs useful without treating them as a durable structured report. |
| CI test-results publisher | `junit` | Point the publisher at the actual XML path, including after failed tests. |
| Programmatic processing | `json` | In v5 read the output file rather than assuming stdout. |
| Human browsing an archive | `html` | Install matching `@vitest/ui` and retain the full output directory. |
| Combining jobs | `blob` | Gather all blobs, then run merge with desired final reporters. |
| GitHub annotations | `github-actions` | Annotations do not replace a downloadable report. |

Configure `test.reporters` and `test.outputFile` in Vitest config. The `--reporter` and `--outputFile.junit=path/to/results.xml` flags are CLI alternatives. See [outputFile](https://vitest.dev/config/outputfile) for per-reporter paths and [reporters](https://vitest.dev/config/reporters) for options and custom reporters. Do not assume every reporter writes to the same destination.

## Missing or misleading results

First establish the working directory and Vitest major version, then check the reporter list, configured path and artifact upload conditions. A report with fewer tests than expected may reflect filtering, missing shards or failure before collection. Inspect each shard's logs. Uploading a report must not mask the test exit code. Browser screenshots, trace view and provider traces are separate artifacts with separate setup. JUnit does not contain them automatically. Review reports for private URLs, logs and screenshots before sharing.
