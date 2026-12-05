# Affected tests

For fast local feedback use `npx vitest run --changed` to select tests affected by Git changes, or `npx vitest related --run path/to/source.ts` for explicit source paths. `related` relies on the static import graph; dynamic imports and external dependencies can escape selection. It cannot be combined with `--changed`.

Ensure the relevant Git history and base revision are available in CI; a shallow checkout or missing base can change selection. A selective pass is not a full-suite pass: retain regular full runs and verify the selected test list when introducing this optimization.

Sources: [related](https://vitest.dev/guide/cli#vitest-related), [affected tests recipe](https://vitest.dev/guide/recipes/affected-tests), [filtering](https://vitest.dev/guide/filtering).

## Safe rollout

Start with a full-suite baseline and record which files `--changed` or `related` selects for representative changes. In CI make the comparison base and relevant history available before selection. Changes to shared configuration, generated files, dynamic imports or external dependencies may not map to all affected tests through the static import graph; decide when to fall back to the full suite.

| Observation | Check |
| --- | --- |
| No tests selected for a known change | Revision, checkout depth, base and path passed to the selector. |
| Local and CI selections differ | Same commit, base revision, working directory and installed configuration. |
| Selective run passes, full run fails | Dynamic dependencies, shared setup or cross-test state omitted from selection. |

Use selective runs for feedback, not as evidence that the complete suite passed. Schedule or require full runs according to the project's risk policy.
