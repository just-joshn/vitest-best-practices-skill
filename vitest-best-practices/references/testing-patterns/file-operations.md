# File operations

Test filename selection, content encoding, validation and error handling independently of a native file chooser. In Node, use a unique temporary directory for file-system integration and remove it in `finally`; do not clean arbitrary shared paths.

```ts example=node
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { expect, test } from 'vitest'

test('writes and reads a file', async () => {
  const dir = await mkdtemp(join(tmpdir(), 'vitest-file-'))
  try {
    const file = join(dir, 'report.txt')
    await writeFile(file, 'ready', 'utf8')
    expect(await readFile(file, 'utf8')).toBe('ready')
  } finally {
    await rm(dir, { recursive: true, force: true })
  }
})
```

Native chooser and browser download behavior require an appropriate browser integration harness; see [upload and download](file-upload-download.md).

Also cover empty and Unicode content, duplicate names, invalid inputs, read/write failures and partial operations. Assert exact bytes or decoded text as appropriate, not just existence. Allocate a fresh directory per case and ensure cleanup runs on failure; don't assume tests executing concurrently can share a filename. Real file permissions and platform-specific filename behavior require checks on the target operating systems.

Sources: [test lifecycle hooks](https://vitest.dev/api/hooks), [file-system mocking](https://vitest.dev/guide/mocking/file-system).
