# Upgrading Vitest

Consult the [migration guide](https://vitest.dev/guide/migration) for every major version crossed, and align `vitest`, UI, coverage and browser-provider packages. Run the installed version's `npx vitest --help`, a representative test, the full suite, coverage and the actual CI report-collection workflow.

For v4 to v5 in particular:

- Await asynchronous assertions. Unawaited assertions now fail rather than merely warn.
- Replace removed `test.sequential`/`describe.sequential` with `{ concurrent: false }` where needed.
- Browser locators are exact by default; `toHaveTextContent` is exact and partial or regex matching uses `toMatchTextContent`.
- Reports and attachments moved under `.vitest`. JSON and JUnit now default to files, and blob reports also moved. Update CI upload and parsing paths.
- Recheck coverage include/exclude matching and per-glob thresholds. Config files are no longer searched for in parent directories.
- `browser.api` is replaced by top-level `api`; provider package support also changed. Check the installed provider and its migration notes.

Sources: [v5 migration](https://vitest.dev/guide/migration), [browser mode](https://vitest.dev/guide/browser/), [reporting](https://vitest.dev/guide/reporters).

## Upgrade workflow

1. Record the current package versions, Node version, test counts, coverage and report paths. Identify every Vitest major version being crossed.
2. Read each applicable section of the [official migration guide](https://vitest.dev/guide/migration). Update the runner and its UI, coverage and browser packages together, checking provider requirements.
3. Run `npx vitest --help` from the installed version and a representative file with `npx vitest run path/to/file.test.ts`; fix collection and configuration failures before changing assertions.
4. Run `npx vitest run`, then `npx vitest run --coverage` if coverage is part of the project. Compare test counts, snapshot diffs, included source files and thresholds against the baseline.
5. Exercise the real CI workflow, including failed-test artifact upload, shard merge, JUnit/JSON ingestion and browser artifacts. A local green run does not verify CI paths.

## v5 symptom guide

| Symptom | Likely migration check |
| --- | --- |
| Assertion now fails after test ends | Await the asynchronous assertion; v5 treats unawaited async assertions as failures. |
| Former sequential API missing | Use the documented `{ concurrent: false }` option where sequential behavior is required. |
| Browser locator or text match changes | Locators and `toHaveTextContent` now default to exact matching; select the appropriate partial/regex matcher deliberately. |
| CI cannot find XML, JSON, HTML or blobs | Check the new `.vitest` defaults and any explicit `test.outputFile`; update collection and downstream parsers. |
| Coverage changes without test changes | Inspect project-root-relative include/exclude matching and glob-specific `perFile` thresholds. |
| Config or browser server fails to start | Check config discovery and the `browser.api` to top-level `api` migration, as well as provider support. |

Use the migration guide for the exact old-to-new semantics and configuration templates. Check option behavior before renaming options across versions. Keep a rollback path through the lockfile and version control, and document intentional test or report changes.
