# Test filesystem boundaries

Use a temporary directory when the requirement depends on real disk semantics. Create it per test, register cleanup as soon as it exists, and pass the path into the code under test. For tests that only need to exercise application handling of a file result, [Vitest's filesystem guide](https://vitest.dev/guide/mocking/file-system) demonstrates explicit `node:fs` and `node:fs/promises` mocks backed by `memfs`. Register the module mock before imports that use it and reset the fake filesystem between tests.

```ts example=node
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { expect, test } from 'vitest'

test('reads the file written for this test', async ({ onTestFinished }) => {
  const directory = await mkdtemp(join(tmpdir(), 'vitest-files-'))
  onTestFinished(() => rm(directory, { recursive: true, force: true }))
  const path = join(directory, 'profile.json')

  await writeFile(path, JSON.stringify({ locale: 'en-GB' }))
  expect(JSON.parse(await readFile(path, 'utf8'))).toEqual({ locale: 'en-GB' })
})
```

Test absence, malformed content, and permission-error handling at the relevant boundary. Do not assume a fake filesystem reproduces OS case sensitivity, file locks, or ownership. For file selection using a real browser, start with [file operations](../testing-patterns/file-operations.md).
