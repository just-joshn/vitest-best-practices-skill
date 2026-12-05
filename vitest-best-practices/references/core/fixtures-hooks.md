# Fixtures and hooks

Choose the narrowest lifecycle. Always pair acquisition with cleanup, including failure paths.

| Need | Use | Ownership |
| --- | --- | --- |
| Build data for one case | Local factory | The test owns the returned data. |
| Reset each case in a suite | `beforeEach` and `afterEach` | Avoid mutable values shared by concurrent cases. |
| Set up resources on demand | `test.extend` | The test lists fixture dependencies in its context parameter. Fixtures are lazy unless configured to run automatically. |
| Share an expensive process or connection | File- or worker-scoped fixture | Keep mutable records test-scoped. A worker is not unique to a test. |
| Start infrastructure for the run | [Global setup](global-setup.md) | Hand serializable connection details to workers. Keep mutable state in the worker or a per-test fixture. |

## Build a fixture with inferred types

The [builder syntax](https://vitest.dev/guide/test-context#builder-pattern) infers types and lets one named fixture depend on another. The [object syntax](https://vitest.dev/guide/test-context#object-syntax-playwright-compatible) remains useful for existing fixtures written with `use`. Do not mix scopes just to share state.

```ts example=node
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { expect, test as base } from 'vitest'

const test = base
  .extend('directory', async ({}, { onCleanup }) => {
    const directory = await mkdtemp(join(tmpdir(), 'vitest-fixture-'))
    onCleanup(() => rm(directory, { recursive: true, force: true }))
    return directory
  })
  .extend('profilePath', async ({ directory }) => {
    const path = join(directory, 'profile.json')
    await writeFile(path, '{"theme":"dark"}')
    return path
  })

test('loads the profile stored for this case', async ({ profilePath }) => {
  const profile = JSON.parse(await readFile(profilePath, 'utf8'))
  expect(profile).toEqual({ theme: 'dark' })
})
```

## Diagnose setup and cleanup

- If a fixture does not run, confirm the test imports the extended `test` and destructures the fixture. Use the documented automatic fixture option only for setup that genuinely needs to run without a consumer.
- Register cleanup as soon as you acquire the resource. The builder's `onCleanup` accepts one callback per fixture. Split independent resources into fixtures or compose one cleanup routine.
- Check the [scope hierarchy](https://vitest.dev/guide/test-context#scope-hierarchy). A worker-scoped fixture cannot depend on a test-scoped fixture. Avoid overriding long-lived fixture state within a nested suite.
- External databases and accounts remain shared even when files are isolated. Use per-run namespaces and per-test records, then clean up only the records the test owns. Rollback isolates writes only when the code uses that transaction.
- For concurrent tests, use the context `expect` and the bound `onTestFinished` hook when cleanup belongs to one case. Do not expect Playwright's `page` or `request` fixtures on Vitest's test context.

See [fixture scopes](https://vitest.dev/guide/test-context#fixture-scopes), [hooks](https://vitest.dev/api/hooks), and [test data](test-data.md).
