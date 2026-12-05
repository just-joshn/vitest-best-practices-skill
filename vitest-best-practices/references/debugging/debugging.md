# Debugging failures

1. Read the failing test name, expected/received diff and stack. Isolate with `npx vitest run path/to/file.test.ts -t 'test name'`, then rerun the whole suite to detect leaked state. Use `--reporter=verbose` for individual results.
2. For Node breakpoints run `npx vitest --inspect-brk --no-file-parallelism --test-timeout=0 path/to/file.test.ts` and attach an inspector. Restore normal timeouts and parallelism when done.
3. Node is the default environment: `document is not defined` may mean the wrong environment, not a selector issue. jsdom/happy-dom emulate APIs; Browser Mode runs in a real browser and requires a configured provider. For browser debugging, the documented command is `npx vitest --inspect-brk --browser --no-file-parallelism`.
4. For CI-only failures preserve logs, reports and browser failure screenshots. Compare runtime, provider, OS, timing and resource limits. For browser traces see [Trace View](https://vitest.dev/guide/browser/trace-view) and [Playwright traces](https://vitest.dev/guide/browser/playwright-traces). These are different features and neither is an automatic Playwright Test trace.

Sources: [Debugging](https://vitest.dev/guide/debugging), [debugging failing tests](https://vitest.dev/guide/learn/debugging-tests), [environments](https://vitest.dev/guide/environment).

## Triage by symptom

| Observation | Next experiment | Interpretation |
| --- | --- | --- |
| Assertion diff | Run the file and name filter above; inspect the actual value immediately before the assertion. | Check the test's expected behavior before changing production code or snapshots. |
| Passes alone, fails in suite | Compare normal execution with `npx vitest run --no-file-parallelism`; then run neighboring files together. | A changed result suggests shared state or resource contention, not necessarily a Vitest defect. |
| Timeout | Identify which awaited operation never completes; inspect setup, service readiness and teardown. | Increase a timeout only after explaining the delay; a larger timeout cannot resolve a deadlock. |
| Browser-only | Confirm the configured browser instance and provider; compare headless and headed execution. | A simulated DOM and a browser can differ; preserve the failing provider and browser version. |
| CI-only | Compare command, lockfile, Node, timezone, environment variables, working directory and available resources. | Reproduce with the same inputs; inspect the first failure, not only a later teardown error. |

## Breakpoints and evidence

For a Node inspector session, start with the command above and attach to the displayed inspector address. The disabled timeout and file parallelism are debugging aids, not production settings. Confirm the selected file is actually running before diagnosing a breakpoint that never hits. Use the documented IDE launch configurations if an editor is preferred.

For a Browser Mode failure, capture the assertion, page state and any configured trace or screenshot before changing the test. Check application requests and authentication setup separately. A rejected request, an HTTP error response and a missing login state have different causes. Never paste tokens or private response bodies into public logs. Restore normal execution and run both the isolated case and the full suite after a fix.
