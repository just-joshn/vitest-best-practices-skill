# Diagnose flaky tests

1. Record the failure, seed, runtime, provider, worker count and CI artifacts. Run the failing file alone and then with its neighbors. Compare `npx vitest run path/to/file.test.ts` with `npx vitest run --no-file-parallelism`.
2. Exercise repeated runs using the documented [`repeats`](https://vitest.dev/api/test#repeats) test option. A retry may expose intermittency but a passing retry is not a fix. Track quarantined tests and restore them to the normal suite.
3. Await all promises and async assertions. Use `expect.poll` for an eventual condition or `expect.element` for Browser Mode DOM state rather than arbitrary sleeps. In v5 an unawaited async assertion fails. Vitest 4 warned and auto-awaited it.
4. Reset mocks, timers, globals and external resources. File isolation does not isolate backend data per test. Use unique data and teardown, especially in parallel or sharded CI.
5. Compare headless/headed browser, provider versions and machine resources. Verify the fix repeatedly both isolated and in the full suite.

Sources: [parallelism](https://vitest.dev/guide/parallelism), [retry](https://vitest.dev/api/test#retry), [poll](https://vitest.dev/api/expect#poll), [v5 migration](https://vitest.dev/guide/migration#unawaited-asynchronous-assertions-fail-the-test).

## Classify before fixing

| Pattern | Questions | Investigation |
| --- | --- | --- |
| Fails only with other tests | Do tests mutate the same global, mock, file, port or account? | Compare the isolated file to a full run and `--no-file-parallelism`; restore state and give external data unique identities. |
| Fails under load | Is the assertion observing an eventual state or a fixed delay? | Await the actual operation or poll a meaningful condition; capture the last observed state on failure. |
| Fails near a date boundary | Is the clock, timezone or locale implicit? | Control time where appropriate, restore real timers and establish timezone before starting workers. |
| Browser or CI only | Are provider, viewport, OS, service readiness and resources equivalent? | Preserve logs and configured browser artifacts; compare versions and reproduce in the same environment. |
| Changes with test order | Does a previous test leave state behind? | Run the suspected pair and audit setup, teardown, module state and shared fixtures. |

## Reproduce and manage

Record the exact revision, command, test name, seed if applicable, failure frequency and first useful stack. Use a bounded repeated run, not an unbounded loop, and record both failures and passes. For an intermittent test, `retry` can provide evidence but can also conceal a failure. Retain the original failure and assign an owner if quarantining it.

Avoid global spies, fake timers or shared mutable data in concurrent tests. Each test should finish its own asynchronous work and clean up even on failure. After changing the cause, repeat the isolated case, its neighbors and the complete suite with the intended worker count. A serial-only pass proves neither isolation nor a parallel fix.
