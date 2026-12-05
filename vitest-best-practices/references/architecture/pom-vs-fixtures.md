# Page objects, fixtures, and helpers

| Need | Preferred shape | Tradeoff |
| --- | --- | --- |
| One simple interaction | Inline locator | Most readable until genuinely repeated. |
| Reused multi-step component interaction | Small component object or function | Can hide behavior if too broad. |
| Resource creation and cleanup | `test.extend` fixture or hook | Lifecycle must survive failures and isolate concurrency. |
| Pure formatting or test-data construction | Function/factory | No automatic resource cleanup. |

These patterns compose: a fixture can provide a component helper while separately owning a resource. Keep assertions visible where they explain the test; avoid fixtures that seed everything for every case. Browser Mode's imported `page` is a locator context, not Playwright Test's navigation fixture. A page object cannot supply unsupported E2E features.

Review a proposed abstraction by running one test alone, two concurrently, and a failure path; ensure cleanup remains scoped to resources created by that test. See [fixtures](../core/fixtures-hooks.md), [component objects](../core/page-object-model.md), and [locators](../core/locators.md).

Sources: [fixtures](https://vitest.dev/guide/test-context#extend-test-context), [browser locators](https://vitest.dev/api/browser/locators), [parallelism](https://vitest.dev/guide/parallelism).
