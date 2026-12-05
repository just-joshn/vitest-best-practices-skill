# Trace diagnosis

[Vitest Trace View](https://vitest.dev/guide/browser/trace-view) works with all providers. The default `browser.traceView: 'failure-only'` records steps and a failure snapshot; `true` records snapshots at every step, and `false` disables recording. Inspect the failure timeline in the terminal, Browser UI, Vitest UI, or HTML reporter. Select the failed action, inspect its selector, source, DOM and accessibility tree, then compare the preceding state. Retries and repeats have separate traces. `page.mark` and `locator.mark` add meaningful milestones; a `page.mark` callback groups steps.

Snapshots omit iframe contents and, by default, image and canvas pixels; optionally enable `traceView.inlineImages` or `traceView.recordCanvas`, subject to cross-origin and WebGL restrictions. Traces can contain sensitive UI data, so control artifact access and retention. See [snapshot limitations](https://vitest.dev/guide/browser/trace-view#what-snapshots-capture).

Separately, [Playwright traces](https://vitest.dev/guide/browser/playwright-traces) use `browser.trace`, require the Playwright provider, and open with `npx playwright show-trace <path>`. They are not the same artifact or viewer as Vitest Trace View.

| Evidence needed | Configuration | Where to look |
| --- | --- | --- |
| Failure snapshot across providers | Default `browser.traceView: 'failure-only'` | Failed test in the terminal, Browser UI, Vitest UI or HTML report. |
| State at each step | `browser.traceView: true` | Select successive steps and compare DOM and accessibility snapshots. |
| Playwright action/network trace | Playwright provider and `browser.trace` | `__traces__` beside the test by default; trace links also appear as reporter annotations. |

For Playwright traces, `'on'` records each test; `'retain-on-failure'`, `'on-first-retry'` and `'on-all-retries'` narrow collection. Retry modes require an actual retry. Configure `tracesDir` to collect artifacts elsewhere; names distinguish project, test, repeat and retry. See the [full configuration](https://vitest.dev/guide/browser/playwright-traces).

When an assertion times out, start at the failed step, examine its locator and accessible tree, then step backward to see whether the prior action produced the expected state. A missing image, canvas or iframe in a snapshot is a capture limitation, not proof that the content was absent. For ambiguous phases add a marker:

```ts example=browser
import { expect, test } from 'vitest'
import { page } from 'vitest/browser'

test('marks the rendered state', async () => {
  document.body.innerHTML = '<p role="status">Ready</p>'
  try {
    await page.mark('status rendered')
    await expect.element(page.getByRole('status')).toHaveTextContent('Ready')
  } finally {
    document.body.replaceChildren()
  }
})
```
