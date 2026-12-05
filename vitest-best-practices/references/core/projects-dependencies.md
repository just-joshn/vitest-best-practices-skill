# Projects and setup dependencies

Vitest [projects](https://vitest.dev/guide/projects) group tests under different configurations in one runner, e.g. Node unit tests and real-browser component tests. Define distinct names and deliberate include patterns under `test.projects`, then select with `npx vitest run --project unit`. Repeated `--project` flags select multiple projects.

Vitest projects are **not** Playwright setup projects: do not copy Playwright's project `dependencies`, `teardown`, or storage-state setup pattern. For a shared prerequisite use [globalSetup](global-setup.md); use per-test fixtures for isolated state, and orchestrate genuinely ordered separate commands externally when necessary. Keep contract tests for any serialized artifacts.

Inline projects inherit the root config by default in Vitest 5; `extends: false` disables this. Root `globalSetup` is not inherited into each inline project because it already runs at the root. File/directory project configs do not automatically inherit root options. Root-only options include reporters and coverage. The root config is not itself a test project unless included. Verify includes to avoid tests running twice or not at all; inspect resolution with `DEBUG=vitest:projects npx vitest run`. Project roots do not automatically change `process.cwd()`.

## Split a mixed suite

1. List the files in the current suite with `npx vitest list --filesOnly`. Group by runtime, dependency, or ownership. Give each group an explicit `name`.
2. Use distinct include patterns, such as `**/*.unit.test.ts` and `**/*.browser.test.ts`, unless you deliberately run the same tests in multiple environments.
3. Choose what each project inherits. Arrays such as `setupFiles` concatenate in inline projects. A project's own `tags` replace the inherited definitions. When a package config declares its own projects, check the expanded names before filtering it.
4. List files per project using `--project`, then run each project alone and the combined command. A shared setup should not depend on a second project's tests having run first.

| Symptom | Check |
| --- | --- |
| Same test appears twice | Overlapping includes or multiple browser instances. |
| Shared setup runs unexpectedly | An inherited `setupFiles` list concatenated with local entries, or an explicit global setup was declared twice. |
| Project is missing | The root config is not a project by default, or a file config expanded into nested project names. |
| Plugin runs fewer times after moving to v5 | Inline projects with compatible Vite options may reuse the Vite server. Check `sharedViteServer` before relying on plugin instantiation counts. |

Sources: [project configuration](https://vitest.dev/guide/projects#configuration), [running projects](https://vitest.dev/guide/projects#running-tests), [nested projects](https://vitest.dev/guide/projects#nested-projects), [global setup](https://vitest.dev/config/globalsetup), [shared Vite server](https://vitest.dev/config/sharedviteserver).
