# Parallelism and sharding

File parallelism and concurrent tests within a file are separate controls. Tests that touch external databases, ports or accounts need independent resources even when Vitest isolates test files. Compare runs with `npx vitest run --no-file-parallelism` to diagnose races. Then remove shared state instead of permanently serializing everything.

Split test **files** across machines with `npx vitest run --reporter=blob --shard=1/3`, and run `2/3` and `3/3` on the other machines with the same revision/configuration. In v5 collect each `.vitest/blob/` output without overwriting files, then run `npx vitest --merge-reports=reports --reporter=default --reporter=junit` after gathering all blobs into `reports`. Labels distinguish runs across environments; see the official blob reporter. Sharding and blob merging are not watch mode operations.

Verify all shards ran, merge ran even after failed tests, and failures remain visible to CI. Sharding by file count does not guarantee balanced duration. Sources: [parallelism](https://vitest.dev/guide/parallelism), [sharding](https://vitest.dev/guide/improving-performance#sharding), [blob](https://vitest.dev/guide/reporters#blob-reporter).

## Distinguish execution controls

| Control | Scope | Use when |
| --- | --- | --- |
| File parallelism | Files in one Vitest invocation | Diagnosing shared-resource contention or tuning one machine. |
| Concurrent tests | Tests within a file | Tests have independent state and benefit from overlap. |
| `--shard=index/count` | A subset of test files in each invocation | Splitting a suite across jobs or machines. |
| Blob merge | Reports from completed invocations | Producing a combined report; it does not execute missing tests. |

## Pipeline recipe

Use one revision, dependency lockfile, Vitest version and compatible configuration across shards. Assign indices `1/3`, `2/3` and `3/3`; the denominator and selection must match. Each job runs its command, saves the exit status and uploads its blob even on test failure. Name CI artifacts uniquely and gather the blob files into one merge directory without collisions. Merge only after all shard jobs have finished, then publish the merged outputs. An absent or failed shard must still fail the overall pipeline even if report generation succeeds.

Set `VITEST_BLOB_LABEL` or the [blob reporter's `label` option](https://vitest.dev/guide/reporters#blob-reporter) when multiple environments run the same shard indices. Compare selected test counts and duration per job. If a test passes alone but fails across shards, inspect shared databases, accounts, ports and cleanup before reducing concurrency.

## Merge coverage from shards

1. Install the same coverage provider and version on each shard and in the merge job. Use the same revision and coverage configuration throughout.
2. Run `npx vitest run --shard=1/3 --reporter=blob --coverage` for the first shard. Set the other indices to `2/3` and `3/3`.
3. After collecting every blob into `reports`, run `npx vitest --merge-reports=reports --reporter=junit --coverage`. Pass `--coverage` here as well as on every shard. The merge can produce a combined test report without producing coverage if that flag is missing.
4. Verify the combined coverage report includes the expected source files. Keep failed or missing shards visible to CI even if merging succeeds.

See the official [sharding commands for test and coverage results](https://vitest.dev/guide/features#sharding).
