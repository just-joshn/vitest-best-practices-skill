# Editor integration

Use the [official IDE integrations guide](https://vitest.dev/guide/ide) to discover tests, run an individual case, and inspect failures. Select the correct workspace root and package manager when a monorepo contains several configs. Run the same file from the terminal with `npx vitest run path/to/file.test.ts` to distinguish editor discovery problems from runner failures.

If breakpoints do not bind, consult the [debugging guide](https://vitest.dev/guide/debugging), check source maps and the selected project, and reproduce without concurrent execution. Browser Mode requires its own browser debugging workflow. A Node debugger is not equivalent. Never commit focused tests left over from interactive debugging. See [allowOnly](https://vitest.dev/config/allowonly).
