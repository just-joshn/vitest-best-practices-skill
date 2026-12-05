# Multiple browser setups

Use `test.browser.instances` to run the same suite against supported browser names. Use separate [Vitest projects](https://vitest.dev/guide/projects) when tests need different include patterns, providers, viewport defaults, or setup files. Name projects and filter with `--project`; avoid duplicate coverage accidentally matching the same files in overlapping projects. Instance-specific options override shared browser options where documented. See [multiple setups](https://vitest.dev/guide/browser/multiple-setups) and [browser instances](https://vitest.dev/config/browser/instances).

Set viewport defaults via [browser.viewport](https://vitest.dev/config/browser/viewport) or use `page.viewport` for an individual test. Reset mutated state and use distinct test data; changing viewport alone does not emulate mobile hardware.

| Requirement | Choose | Why / check |
| --- | --- | --- |
| Same tests across engines | Instances under one browser config | Shared Vite server avoids repeating transforms and dependency pre-bundling. |
| Same engine with distinct settings | Named instances | Give each a unique `name`; the default name is the browser name. Instance `setupFiles` and `provide` can differ. |
| Different provider or test selection | Separate projects | Define non-overlapping include patterns deliberately and inspect selected project names. |
| One target during diagnosis | `--project=chromium` | Use the browser name when `test.name` is unset. If `test.name` is `custom`, use `--project='custom (chromium)'`. An explicit instance name takes precedence. |

Start with the [official multi-browser config](https://vitest.dev/guide/browser/multiple-setups#several-browsers). For two configurations of one engine, use the [named-instance and injection example](https://vitest.dev/guide/browser/multiple-setups#different-setups), including its setup file. A `provide` value alone does not create application state. Run one selected project, verify its setup and viewport, then run the full matrix. If the suite runs twice unexpectedly, inspect both instance count and project include patterns. If filtering finds nothing, check the generated name in the output. Browser installations must exist for each selected engine.
