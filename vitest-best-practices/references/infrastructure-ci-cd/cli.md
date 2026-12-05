# CLI quick reference

- `npx vitest run`: one run, suitable for CI.
- `npx vitest run path/to/file.test.ts -t 'name'`: filter file and test name.
- `npx vitest --help` or `npx vitest --help --coverage`: inspect flags for the installed version.
- `npx vitest run --reporter=verbose`: print individual results.
- `npx vitest run --no-file-parallelism`: diagnose file-parallelism issues.
- `npx vitest run --shard=1/3 --reporter=blob`: run one shard; see [merging](parallel-sharding.md).

Use local lockfile-installed Vitest rather than assuming the current online docs match an older installation. Sources: [CLI](https://vitest.dev/guide/cli), [filtering](https://vitest.dev/guide/filtering), [reporters](https://vitest.dev/guide/reporters).

## Common workflows

| Goal | Command | Follow-up |
| --- | --- | --- |
| Filter an individual failure | `npx vitest run path/to/file.test.ts -t 'name'` | Repeat the full suite after fixing shared state. |
| Coverage | `npx vitest run --coverage` | Install the matching provider and inspect included files. |
| Human and CI reports | `npx vitest run --reporter=default --reporter=junit` | Collect the actual JUnit output path, including on failure. |
| Diagnose file concurrency | `npx vitest run --no-file-parallelism` | A serial pass suggests contention; identify and fix the shared resource. |
| Reuse shard results | `npx vitest --merge-reports=reports --reporter=default --reporter=junit` | Gather all blob files first and retain every shard's failure status. |

For configuration templates and installed-version flags use `npx vitest --help` and the linked official docs. Filtered, sharded and changed-only runs have a smaller scope than the full suite.
