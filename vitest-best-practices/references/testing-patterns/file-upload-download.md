# Upload and download

Cover file type, size and count rules, empty files, error feedback, retry and cancellation using controlled in-memory data. For generated downloads, verify the intended name, MIME type and contents at the application's boundary; avoid relying solely on the presence of a button.

Use a browser integration harness to prove actual file chooser selection, browser download events, authentication and native drag-and-drop. A constructed `File` or mocked network response tests the application logic, not the browser's download manager. See [file operations](file-operations.md) for isolated file cleanup.

## Transfer matrix

| Case | Input or response | Evidence |
| --- | --- | --- |
| Selection | Valid file, empty file, disallowed type, oversized file, too many files | Accepted list or specific validation feedback; rejected files are not submitted |
| Preview | Supported image, invalid data, replacement and removal | Correct preview or error; previous preview is released |
| Upload | Success, server rejection, interrupted request | Payload and visible status match the outcome |
| Progress/cancel | Controlled progress, cancel, then late completion | Progress is sensible; cancelled work cannot be reported as completed |
| Retry | First attempt fails, second succeeds | Correct attempt count and one final successful result |
| Download | Success, empty content, failed request | Intended filename, MIME type and exact bytes or an actionable error |

Use synthetic small files and a controlled transfer boundary; inspect both request and resulting state. Reset selection and revoke any object URLs or cancel outstanding work during cleanup. If testing a generated file on disk, use a unique temporary directory and remove only that directory.

For example, validate a size boundary without involving a native chooser:

```ts example=node
import { expect, test } from 'vitest'

test('rejects an oversized upload before submission', () => {
  const limit = 4
  const accepts = (bytes: Uint8Array) => bytes.byteLength <= limit
  expect(accepts(new Uint8Array(4))).toBe(true)
  expect(accepts(new Uint8Array(5))).toBe(false)
})
```

Independently exercise native chooser, multi-file and drag-and-drop input, authenticated download, response headers and actual saved content in a browser harness. When a download check fails, distinguish no response, an error response, incorrect headers and incorrect bytes; a clicked button is not transfer evidence.

Sources: [component testing](https://vitest.dev/guide/browser/component-testing), [mocking requests](https://vitest.dev/guide/mocking/requests).
