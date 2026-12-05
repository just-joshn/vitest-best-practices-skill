# Improve test performance

Measure before changing settings: `npx vitest run` reports durations, and `npx vitest --help` shows options available in the installed version. Use the [performance guide](https://vitest.dev/guide/improving-performance) and [profiling guide](https://vitest.dev/guide/profiling-test-performance) to distinguish startup, transforms, test execution and teardown.

- Reduce expensive setup and unnecessary transforms; keep test data isolated.
- Compare worker counts and pools on the actual CI machine. More workers can increase contention and memory pressure. Do not disable isolation without demonstrating that the suite remains correct.
- Browser startup, coverage and reports have costs; keep the required correctness checks and measure changes.
- For large suites consider [sharding](parallel-sharding.md); file counts do not ensure equal shard durations.
- Re-run the full suite under normal parallelism after optimization; a faster run that skips tests or leaks state is not an improvement.

Sources: [performance](https://vitest.dev/guide/improving-performance), [parallelism](https://vitest.dev/guide/parallelism), [coverage performance](https://vitest.dev/guide/coverage#coverage-performance).

## Measure the bottleneck

Record revision, selected tests, runtime, machine resources, worker configuration and coverage setting. Compare multiple runs under equivalent conditions; distinguish a cold install or transform from steady-state execution. Use the official profiling guide before optimizing individual tests.

| Cost | Question | Experiment |
| --- | --- | --- |
| Startup and transforms | Is setup repeated or transforming more code than necessary? | Measure representative files and audit setup and dependency handling. |
| Test execution | Are waits, network calls or repeated expensive fixtures dominating? | Replace unnecessary external dependencies with controlled boundaries and await actual readiness. |
| Contention | Do more workers increase elapsed time or memory? | Compare worker settings on the same runner; verify correctness at the intended setting. |
| Coverage or browser startup | Which project actually needs the feature? | Measure separately without dropping required CI checks. |
| Slowest shard | Are file durations uneven? | Inspect per-shard timings and revisit distribution or split costly files. |

Do not treat `--no-file-parallelism` as a general speed optimization. Do not disable isolation or drop tests merely to improve timing. After each change compare the same full test selection, status and reports, not just wall-clock time.
