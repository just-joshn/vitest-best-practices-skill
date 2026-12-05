# Configuring Vitest

Start with [configuration](https://vitest.dev/config/) and the project's existing Vite configuration. Vitest reads `vite.config` unless a separate Vitest config takes precedence. Put runner options under `test` and use `defineConfig` from `vitest/config`. A separate config may need an explicit Vite config merge to retain application plugins and aliases. See the [configuring guide](https://vitest.dev/config/).

| Need | Setting | Diagnostic |
| --- | --- | --- |
| Find test files | `include`, `exclude` | A wrong glob silently removes coverage. |
| Runtime | `environment` or `browser` | Node has no browser DOM. jsdom is not a real browser. |
| Per-file initialization | `setupFiles` | Runs before each test file, not once globally. |
| Shared service | `globalSetup` | Runs in a separate scope. Use `provide` and `inject` for serializable values. |
| CI safety | `allowOnly: false` | Focused tests should not silently suppress the suite. |
| Different environments | `projects` | Check inheritance and duplicate includes. |

## Pick the execution environment

- Use `node` for server modules or logic with no DOM dependency. If a test needs a DOM-shaped API, choose `jsdom` or `happy-dom` based on the APIs the project needs. Install the environment's package in the project.
- Use Browser Mode for actual rendering, CSS, event dispatch, or browser APIs. Configure `test.browser` with a provider and instance, and install the relevant browser. Browser Mode is a project configuration, not a value for `test.environment`.
- Use `edge-runtime` when the behavior depends on the simulated Edge VM. Use a [custom environment](https://vitest.dev/guide/environment#custom-environment) only if a built-in one cannot provide the required runtime.
- Prefer [projects](projects-dependencies.md) for groups of files with distinct runtimes. A [file-level environment comment](https://vitest.dev/guide/environment#environments-for-specific-files) can handle an exception in a Node or simulated DOM suite.

## Verify the effective config

1. Run at the project root. If you need a config in another location, pass `--config path/to/vitest.config.ts`. Vitest 5 does not look up config files in parent directories.
2. Run `npx vitest list --filesOnly` before and after changing globs. Filter a named project with `--project name` and check that the file appears in the expected group only.
3. If imports or transforms fail in tests but work in the app, compare plugins, aliases, roots, and dependency inlining in the effective config. Check for a separate Vitest config that dropped the Vite options.
4. If a test only fails in CI, compare Node, pool, browser version, and worker limits using the same project and test file. Leave timeouts and retries alone until the evidence points to them.

Browser Mode config does not inherit Playwright Test's `use`, `webServer`, or project dependency syntax. See [global setup](global-setup.md) and [Browser Mode](https://vitest.dev/guide/browser/).

Sources: [configuration](https://vitest.dev/config/), [setupFiles](https://vitest.dev/config/setupfiles), [test environments](https://vitest.dev/guide/environment), [CLI](https://vitest.dev/guide/cli), [config lookup in Vitest 5](https://vitest.dev/guide/migration/#config-files-are-not-looked-up-from-parent-directories).
