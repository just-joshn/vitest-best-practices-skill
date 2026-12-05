# GitHub Actions

Install from the lockfile, run `npx vitest run`, and publish results on success and failure without masking the test exit code. See the [CI/CD workflow](ci-cd.md). The Vitest `github-actions` reporter provides annotations. Combine it with a persistent JUnit or HTML reporter when a downloadable report is needed.

For a shard matrix give each job a distinct blob artifact, collect all blobs before merging, and retain failed-job outputs. Install browser dependencies only for configured Browser Mode projects. Confirm paths and artifact settings with your CI platform.

Sources: [GitHub Actions reporter](https://vitest.dev/guide/reporters#github-actions-reporter), [sharding example](https://vitest.dev/guide/improving-performance#sharding).

## Job design

Run checkout, Node setup and locked dependency installation before tests. Add browser installation only for Browser Mode projects, then run `npx vitest run --reporter=default --reporter=github-actions --reporter=junit`. Publish JUnit from the configured path after failure as well as success. Confirm that artifact handling preserves the test job's failure.

For a matrix, run each unique shard with the blob reporter and upload a uniquely named artifact. A downstream job must wait for every matrix job, download all blobs into the merge directory and run the merge even if a shard failed. Verify that the pipeline remains failed for failed or missing shards. Consult the [official sharding example](https://vitest.dev/guide/improving-performance#sharding) and GitHub's own documentation for workflow conditions and artifact syntax.

## Troubleshooting

| Symptom | Check |
| --- | --- |
| Annotations but no report | JUnit reporter, output path and upload step are independent of annotations. |
| Missing failed-shard report | Did the shard produce a blob, and does upload run after failure? |
| Merge succeeds with incomplete results | Did every expected matrix job upload a distinct blob? |
| Browser works locally only | Compare provider, browser installation and system dependencies on the runner. |

Avoid assuming a Playwright Test workflow configures Vitest Browser Mode or produces the same traces.
