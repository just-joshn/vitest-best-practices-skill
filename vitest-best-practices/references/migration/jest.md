# Migrating from Jest

Start with a small suite and run both runners while comparing behavior. Import `test`, `expect` and `vi` from `vitest`, or intentionally enable globals. Vitest does not enable globals by default. Translate Jest configuration to Vitest/Vite configuration rather than copying it wholesale.

Audit module mocking. `vi.mock` is hoisted, and a `__mocks__` file is not automatically used without a mock call unless configured in setup. Check factory default exports, `vi.importActual`, ESM behavior and setup-file imports. Vitest's `mockReset` restores the original implementation passed to `vi.fn`, while Jest resets it to an empty implementation. Replace callback-style `done` tests with awaited promises.

```ts example=node
import { expect, test, vi } from 'vitest'

test('spies on a method and restores it', () => {
  const service = { read: () => 'real' }
  const spy = vi.spyOn(service, 'read').mockReturnValue('mock')
  try {
    expect(service.read()).toBe('mock')
    expect(spy).toHaveBeenCalledOnce()
  } finally {
    spy.mockRestore()
  }
  expect(service.read()).toBe('real')
})
```

Verify environment choice, timers, snapshots, hooks and parallel isolation with the full suite. Sources: [Jest migration](https://vitest.dev/guide/migration/jest), [mocking modules](https://vitest.dev/guide/mocking/modules).

## Migration sequence

1. Inventory Jest projects, environments, setup files, transforms, aliases, mocks, snapshots and CI consumers. Record baseline test counts and failures.
2. Add a compatible Vitest configuration using the official [Jest migration guide](https://vitest.dev/guide/migration/jest). Select an actual runtime for each suite; a DOM emulator is not Browser Mode.
3. Migrate a small representative suite first. Import APIs or intentionally configure `test.globals`, translate setup and module resolution, then run `npx vitest run path/to/file.test.ts`.
4. Compare mock behavior, lifecycle and snapshot diffs rather than accepting changes mechanically. Expand to the rest of the suite and run `npx vitest run`.
5. Replace CI commands and artifact paths only after reporters, coverage and full-suite behavior are verified. Retire the old runner when the agreed migration scope is covered.

## Compatibility audit

| Area | Question | Check |
| --- | --- | --- |
| Globals | Are APIs imported or explicitly enabled? | Vitest globals are off by default. |
| Module mocks | Did a hoisted mock or setup-file import change initialization? | Inspect mock factory exports and the actual import order; a `__mocks__` file alone is not automatically applied. |
| Reset and restoration | Did a reset change a mock's implementation? | Vitest `mockReset` restores the original implementation supplied to `vi.fn`; restore spies and timers. |
| Async | Does a callback or unawaited assertion survive migration? | Replace `done` style with a returned/awaited promise and await async assertions. |
| Runtime | Does the test need Node, a simulated DOM or a real browser? | Configure the matching environment and dependencies explicitly. |
| Reports | Does CI still find results and coverage? | Check configured paths, test counts, failure status and artifact upload. |

If a suite passes only in isolation, inspect global state, resources and parallel execution. Do not assume a matching API name implies identical scheduling or module loading.
