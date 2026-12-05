# Watch mode

Use `npx vitest` for an interactive local loop. Use `npx vitest run` to guarantee a single run, especially in CI. Watch mode reruns affected tests as files change. Consult the terminal shortcuts for filtering and snapshot updates. Review snapshot diffs before accepting them.

Watch output is not a substitute for a clean full-suite verification. Blob reporting and report merging do not work in watch mode. For an interactive dashboard see [Vitest UI](../debugging/vitest-ui.md).

Sources: [CLI](https://vitest.dev/guide/cli), [watch mode](https://vitest.dev/guide/features#watch-mode), [blob reporter](https://vitest.dev/guide/reporters#blob-reporter).

## Working loop

Start `npx vitest`, inspect the failing test and use the terminal's displayed shortcuts to narrow the selection. Edit the source or test and observe the rerun. If the expected file does not rerun, verify the selection and dependency relationship. Clear filters before assuming all tests are represented. For an explicit file use `npx vitest path/to/file.test.ts`, then finish with `npx vitest run` for a clean non-watch result.

CI should not depend on an interactive process. For repeatable CI reports use run mode, and for sharded reports collect blobs and merge after the shard jobs. Watch reruns do not replace cleanup of globals, mocks or external resources.
