# Common errors

- If a module cannot be found, check spelling, absolute aliases and Vite resolution. TypeScript `baseUrl` alone does not configure Vite. See [module resolution](https://vitest.dev/guide/common-errors#cannot-find-module-relative-path).
- If a package loads in the app but not in tests, Node may load an externalized dependency directly. Fix package exports where possible. Otherwise consider inlining the complete problematic dependency chain. See [package loading](https://vitest.dev/guide/common-errors#package-fails-to-load-in-vitest-but-works-in-your-app).
- If a worker terminates or native code crashes while explicitly using threads, try `npx vitest run --pool=forks`. Check native module thread safety and close resources. See [workers](https://vitest.dev/guide/common-errors#failed-to-terminate-worker).
- For an unhandled rejection, await the operation and async assertion. Don't silence unhandled errors. See [unhandled rejection](https://vitest.dev/guide/common-errors#unhandled-promise-rejection).
- If the working directory or timezone differs, note that project `root` does not change `process.cwd()`. Set `TZ` before workers start. Changing it inside a thread does not update its clock. See [working directory](https://vitest.dev/guide/common-errors#project-working-directory-does-not-change) and [timezone](https://vitest.dev/guide/common-errors#time-zone-does-not-change-in-worker-threads).
- If CommonJS mocks or aliases are ignored, `require()` leaves Vite's module runner. Inspect [CommonJS limitations](https://vitest.dev/guide/common-errors#commonjs-source-code-is-not-fully-supported).

## A repeatable diagnosis

| Symptom | First question | Next step |
| --- | --- | --- |
| Import fails during collection | Does the same path resolve through Vite, and is an alias absolute? | Inspect Vite resolution and package exports; do not treat TypeScript path mapping as runtime configuration. |
| Dependency works in app only | Is Node loading an externalized package rather than Vite transforming it? | Inspect the full dependency chain before selectively inlining it. |
| `document` is missing | Is this test running in the default Node environment? | Choose an appropriate DOM environment or a configured real browser; do not silently assume browser APIs exist. |
| Worker exits or hangs | Is a native dependency, open server, timer or connection involved? | Close resources and compare the documented fork pool; retain the first error and worker logs. |
| Unexpected rejection | Was every operation and asynchronous assertion awaited? | Return or await it, then diagnose the originating rejection rather than suppressing it. |
| Different path or time | Is the process working directory or worker timezone different? | Compare process inputs; `root` does not change the process working directory. |

Record the installed Vitest and Node versions, exact command and smallest reproducible file. Once fixed, rerun without diagnostic pool or serialization changes to ensure the actual suite configuration works.
