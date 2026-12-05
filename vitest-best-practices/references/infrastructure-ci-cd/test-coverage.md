# Coverage

Install the matching `@vitest/coverage-v8` or `@vitest/coverage-istanbul` package, then run `npx vitest run --coverage`. V8 uses runtime coverage and is the default; Istanbul instruments code and is useful where V8 coverage is unavailable. Check the [provider comparison](https://vitest.dev/guide/coverage#coverage-providers) for runtime and browser support rather than assuming Playwright Test's Chromium-only coverage API.

Configure `coverage.include` to include expected unvisited source files, exclusions for intentional omissions, reporters and thresholds using [coverage options](https://vitest.dev/config/coverage). Inspect the actual source file list and source-mapped report, not just a percentage. Publish the coverage directory even when thresholds fail. Preserve the failing exit status.

In v5 include/exclude matching changed to project-root-relative paths, and glob thresholds no longer inherit top-level `perFile`. Verify both after upgrading. For sharded coverage, collect output with `--reporter=blob --coverage` on every shard, then pass `--coverage` to the merge command. Follow [the shard and merge recipe](parallel-sharding.md#merge-coverage-from-shards).

Sources: [coverage setup](https://vitest.dev/guide/coverage#coverage-setup), [v5 coverage migration](https://vitest.dev/guide/migration#coverage-include-and-exclude-match-more-precisely).

## Setup and collection

1. Align the chosen coverage package version with Vitest and select the provider with `test.coverage.provider` if not using V8. Run `npx vitest run --coverage` against the intended projects.
2. Set `test.coverage.include` to the source files that should count, and `test.coverage.exclude` for justified omissions. Check which files appear, including files no test imports; an apparently high percentage may simply omit them.
3. Choose `test.coverage.reporter` and `test.coverage.reportsDirectory` for the consumers and upload the complete required output. See the official [configuration reference](https://vitest.dev/config/coverage) for templates and supported reporters.
4. Set `test.coverage.thresholds` for lines, functions, branches and statements as appropriate. Decide whether `perFile` or glob-specific thresholds match the policy. Confirm an intentional threshold failure fails the job while still uploading the report.

## Troubleshooting

| Symptom | Inspect | Response |
| --- | --- | --- |
| Missing source files | Include/exclude globs and project root. | Check v5 path matching and the actual report file list. |
| Surprising line or branch numbers | Source maps, transforms and selected provider. | Inspect source-mapped output and compare supported runtimes. |
| Report not uploaded | Reporter, reports directory, job working directory and failure upload policy. | Publish after test and threshold failure without masking either. |
| Individual shards look incomplete | Test selection and coverage collection scope. | Merge blobs from every shard with `--coverage`, or run full-suite coverage in a separate job. |
| Merged JUnit but no coverage report | Shard commands and merge command. | Both stages need `--coverage`. Check the configured coverage reporter and output directory. |
| Threshold behavior changes after upgrade | Top-level versus glob-specific `perFile`. | Set the intended policy explicitly for each applicable glob. |

Coverage measures execution, not assertion quality. Review untested behavior and failure paths as well as the percentage. Never average shard percentages to claim suite-wide coverage.
