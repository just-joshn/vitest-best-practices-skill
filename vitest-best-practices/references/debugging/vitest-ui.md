# Vitest UI

Install the matching `@vitest/ui` version, then run `npx vitest --ui`. Use the live dashboard to inspect results, logs and the module graph. It is separate from Browser Mode and does not turn Node tests into browser tests.

For an archived result use the HTML reporter instead: `npx vitest run --reporter=html`. Preserve the complete report directory and use the documented preview workflow. Vitest 5 defaults to `.vitest/index.html`; older versions used `html/index.html`. Browser trace view requires its own supported configuration.

Sources: [live UI](https://vitest.dev/guide/ui#live-ui), [HTML reporter](https://vitest.dev/guide/ui#html-reporter), [v5 artifacts](https://vitest.dev/guide/migration#generated-reports-and-artifacts-use-the-vitest-directory).

## Select the right view

| Need | Use | Check |
| --- | --- | --- |
| Interactive local reruns and inspection | Live UI with `npx vitest --ui`. | The UI package matches Vitest and the intended tests/config are selected. |
| Share a completed CI run | HTML reporter with `npx vitest run --reporter=html`. | Upload the whole output directory, not just `index.html`, and restrict access. |
| Investigate browser actions over time | Configure the supported Browser Mode trace feature. | A live dashboard or HTML report does not automatically supply a trace. |

If a report is missing, check the reporter's configured output directory and the installed major version before changing artifact collection. Check assertions, isolation, and the test command's exit status as well as the UI results.
