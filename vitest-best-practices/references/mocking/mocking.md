# Choose and clean up a mock

Start with the [Vitest mocking guide](https://vitest.dev/guide/mocking) and [When to mock](../architecture/when-to-mock.md). Substitute an external boundary when a real dependency makes the outcome slow, unpredictable, or costly. Keep a test with the real dependency if its contract is what you need to verify.

| Boundary | Use |
| --- | --- |
| Function passed to the code under test | [`vi.fn`](https://vitest.dev/api/vi#vi-fn). Record calls and return controlled results. |
| Existing configurable method | [`vi.spyOn`](https://vitest.dev/api/vi#vi-spyon). Leave the implementation active when you only need observation. |
| Imported module | [`vi.mock`](https://vitest.dev/api/vi#vi-mock) for a file-wide replacement. Use [`vi.doMock`](https://vitest.dev/api/vi#vi-domock) with a later dynamic import for test-local behavior. |
| Network protocol | [Request mocking](network-mocking.md), which preserves the real request-building code. |
| Global, environment, or clock | [Globals](globals.md) or [clock mocking](clock-mocking.md). Avoid running tests concurrently when they share globals. |

## Clear, reset, or restore

- Clear to discard recorded calls and results while keeping the behavior. Check the project's [`clearMocks`](https://vitest.dev/config/clearmocks) setting before relying on calls made before a test.
- Reset to clear history and restore the mock's default implementation. Check [`mockReset`](https://vitest.dev/api/mock#mockreset) for differences between `vi.fn()` and `vi.fn(implementation)`.
- Restore an object method spy to restore the original property. The all-mocks cleanup APIs differ from calling `mockRestore` on the spy. Read [`vi.restoreAllMocks`](https://vitest.dev/api/vi#vi-restoreallmocks).
- Restore stubbed globals, environment variables, timers, and module mocks with their own cleanup APIs. Do not assume spy cleanup resets them. See [scoped cleanup](explicit-resources.md).
