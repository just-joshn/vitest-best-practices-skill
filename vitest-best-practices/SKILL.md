---
name: vitest-best-practices
description: Writes, reviews, and debugs Vitest tests. Use for Vitest or Vite test projects, including unit, integration, API, component, and Browser Mode tests; flaky failures, assertions, fixtures, mocks, fake timers, HTTP, GraphQL, WebSockets, and test data; localization, responsive layouts, screenshots, and accessibility; config, pools, projects, tags, coverage, reporters, CI, sharding, and performance; type tests, snapshots, Vitest UI, custom runners, and migration from Jest, Mocha, or older Vitest. Use when deciding which browser flows need a dedicated E2E runner.
license: MIT
metadata:
  version: "3.0"
  vitest-docs-ref: "v5.1.2"
---

# Vitest best practices

Inspect the package version, test scripts, Vitest or Vite config, and nearby tests before choosing an environment or API. Preserve the project's working conventions. These references follow Vitest 5.1.2. If the project uses another major version, use its official docs and the [upgrade guide](references/migration/migrating-vitest.md) for affected APIs. Upgrade only when requested.

Read the first reference for the activity you are doing. Open the other links when they answer a question the first guide leaves open. Use the [official documentation index](references/api/official-docs.md) for exact signatures, every configuration option, and less common integration points.

## Activity-based reference guide

### Writing new tests

| Activity | Read |
| --- | --- |
| Set up a first test, unit test, or integration test | [Getting started](references/core/getting-started.md), [Suite structure](references/core/test-suite-structure.md), [Assertions and waiting](references/core/assertions-waiting.md) |
| Set up data, hooks, or reusable fixtures | [Test data](references/core/test-data.md), [Fixtures and hooks](references/core/fixtures-hooks.md), [Database isolation](references/testing-patterns/database-testing.md), [Cancellable resources](references/testing-patterns/cancellable-resources.md) |
| Test a mounted component or a real DOM interaction | [Component testing](references/testing-patterns/component-testing.md), [Browser Mode](references/browser-mode/browser-mode.md), [Locators](references/browser-mode/locators.md), [Browser assertions](references/browser-mode/assertions.md) |
| Test a REST API, GraphQL operation, or external adapter | [API tests](references/testing-patterns/api-testing.md), [GraphQL](references/testing-patterns/graphql-testing.md), [Network mocking](references/mocking/network-mocking.md) |
| Compare values, types, screenshots, or accessibility structure | [Snapshots](references/testing-patterns/snapshot-testing.md), [Type testing](references/testing-patterns/type-testing.md), [Visual regression](references/testing-patterns/visual-regression.md), [Accessibility](references/testing-patterns/accessibility.md) |
| Test forms, keyboard input, or drag and drop | [Forms](references/testing-patterns/forms-validation.md), [Drag and drop](references/testing-patterns/drag-drop.md), [Browser input](references/browser-mode/interactivity.md) |
| Test file input, filesystem access, download state, or progress | [File operations](references/testing-patterns/file-operations.md), [Uploads and downloads](references/testing-patterns/file-upload-download.md), [Filesystem mocking](references/mocking/file-system.md) |
| Test canvas, locale, RTL, or time zones | [Canvas and WebGL](references/testing-patterns/canvas-webgl.md), [Internationalization](references/testing-patterns/i18n.md), [Clock mocking](references/mocking/clock-mocking.md) |
| Add annotations, tags, or in-source tests | [Annotations](references/core/annotations.md), [Tags and filtering](references/core/test-tags.md), [In-source tests](references/testing-patterns/in-source-testing.md) |

### Mobile and responsive testing

| Activity | Read |
| --- | --- |
| Test viewport changes, responsive controls, or provider-specific touch | [Mobile and responsive testing](references/browser-mode/mobile-testing.md), [Browser input](references/browser-mode/interactivity.md), [Browser setups](references/browser-mode/multiple-setups.md) |

### Real-time and browser APIs

| Activity | Read |
| --- | --- |
| Test WebSockets, real-time events, or reconnection | [WebSockets](references/browser-apis/websockets.md), [Network mocking](references/mocking/network-mocking.md) |
| Test geolocation, permissions, clipboard, camera, or microphone | [Browser APIs](references/browser-apis/browser-apis.md), [Globals](references/mocking/globals.md), [Provider commands](references/browser-mode/context-commands.md) |
| Test iframes or decide whether a service worker needs an E2E test | [Iframes](references/browser-apis/iframes.md), [Service workers](references/browser-apis/service-workers.md) |
| Test a popup, several tabs, or an OAuth redirect | [Multiple contexts](references/advanced/multi-context.md), [Third-party services](references/advanced/third-party.md) |
| Test application code shared with Electron or a browser extension | [Electron](references/testing-patterns/electron.md), [Browser extensions](references/testing-patterns/browser-extensions.md) |

### Debugging and troubleshooting

| Activity | Read |
| --- | --- |
| Debug a consistent failure, import error, or hang | [Debugging](references/debugging/debugging.md), [Common errors](references/debugging/common-errors.md), [Run lifecycle](references/core/lifecycle.md) |
| Reproduce a flaky, order-dependent, or CI-only failure | [Flaky tests](references/debugging/flaky-tests.md), [Fixtures and hooks](references/core/fixtures-hooks.md), [Parallelism and sharding](references/infrastructure-ci-cd/parallel-sharding.md) |
| Fix a locator, timeout, unexpected console message, or browser exception | [Locators](references/browser-mode/locators.md), [Assertions and waiting](references/core/assertions-waiting.md), [Console errors](references/debugging/console-errors.md) |
| Inspect with a debugger, trace, UI, or IDE | [Debugging](references/debugging/debugging.md), [Browser traces](references/browser-mode/traces.md), [Vitest UI](references/debugging/vitest-ui.md), [IDE integration](references/core/ide.md) |

### Error and edge case testing

| Activity | Read |
| --- | --- |
| Cover error boundaries, loading states, rejected requests, or offline fallbacks | [Error testing](references/debugging/error-testing.md), [Advanced network scenarios](references/advanced/network-advanced.md), [Service workers](references/browser-apis/service-workers.md) |
| Cover invalid input or defensive authorization behavior | [Forms](references/testing-patterns/forms-validation.md), [Security boundaries](references/testing-patterns/security-testing.md) |

### Multi-user and collaboration testing

| Activity | Read |
| --- | --- |
| Test roles, independent sessions, simultaneous actions, or shared state | [Multi-user tests](references/advanced/multi-user.md), [Multiple contexts](references/advanced/multi-context.md), [WebSockets](references/browser-apis/websockets.md) |

### Architecture decisions

| Activity | Read |
| --- | --- |
| Pick Node, a simulated DOM, Browser Mode, or E2E | [Test architecture](references/architecture/test-architecture.md), [Browser Mode](references/browser-mode/browser-mode.md) |
| Choose fixture, UI helper, or direct test | [Page objects and fixtures](references/architecture/pom-vs-fixtures.md), [Page objects](references/core/page-object-model.md), [Fixtures and hooks](references/core/fixtures-hooks.md) |
| Choose a real integration or substitute a dependency | [When to mock](references/architecture/when-to-mock.md), [Mocking overview](references/mocking/mocking.md) |

### Framework-specific testing

| Activity | Read |
| --- | --- |
| React or Next.js | [React](references/frameworks/react.md), [Next.js](references/frameworks/nextjs.md) |
| Vue or Nuxt | [Vue](references/frameworks/vue.md) |
| Svelte or SvelteKit | [Svelte](references/frameworks/svelte.md) |
| Angular | [Angular](references/frameworks/angular.md) |

### Refactoring and maintenance

| Activity | Read |
| --- | --- |
| Organize tests, remove brittle selectors and sleeps, or simplify shared setup | [Suite structure](references/core/test-suite-structure.md), [Locators](references/core/locators.md), [Assertions and waiting](references/core/assertions-waiting.md), [Fixtures and hooks](references/core/fixtures-hooks.md) |
| Introduce helpers, test factories, or a domain matcher | [Page objects](references/core/page-object-model.md), [Test data](references/core/test-data.md), [Custom matchers](references/testing-patterns/custom-matchers.md) |
| Move from Jest, Mocha, or an earlier Vitest release | [Jest](references/migration/jest.md), [Mocha](references/migration/mocha.md), [Vitest upgrade](references/migration/migrating-vitest.md) |
| Maintain project-specific instructions for agents | [Writing tests with AI](references/core/writing-tests-with-ai.md) |

### Infrastructure and configuration

| Activity | Read |
| --- | --- |
| Configure environments, projects, global setup, or setup files | [Configuration](references/core/configuration.md), [Projects](references/core/projects-dependencies.md), [Global setup](references/core/global-setup.md), [Browser setups](references/browser-mode/multiple-setups.md) |
| Set up CI, upload artifacts, or use a container | [CI](references/infrastructure-ci-cd/ci-cd.md), [GitHub Actions](references/infrastructure-ci-cd/github-actions.md), [GitLab](references/infrastructure-ci-cd/gitlab.md), [Other providers](references/infrastructure-ci-cd/other-providers.md), [Containers](references/infrastructure-ci-cd/docker.md) |
| Filter by file, name, tag, project, or changed files | [CLI](references/infrastructure-ci-cd/cli.md), [Tags and filtering](references/core/test-tags.md), [Affected tests](references/infrastructure-ci-cd/affected-tests.md), [Watch mode](references/infrastructure-ci-cd/watch-mode.md) |
| Profile, shard, benchmark, or check a performance budget | [Performance](references/infrastructure-ci-cd/performance.md), [Parallelism and sharding](references/infrastructure-ci-cd/parallel-sharding.md), [Benchmarking](references/testing-patterns/benchmarking.md), [Performance testing](references/testing-patterns/performance-testing.md) |
| Configure coverage, reporters, and artifacts | [Coverage](references/infrastructure-ci-cd/test-coverage.md), [Reporting](references/infrastructure-ci-cd/reporting.md) |
| Extend Vitest with a Node API, plugin, reporter, pool, runner, or provider | [Tooling and extension APIs](references/api/tooling.md), [Official documentation index](references/api/official-docs.md) |

### Advanced patterns

| Activity | Read |
| --- | --- |
| Test sessions, account flows, MFA, resets, or OAuth callbacks | [Authentication](references/advanced/authentication.md), [Authentication flows](references/advanced/authentication-flows.md), [Third-party services](references/advanced/third-party.md) |
| Stub time, HTTP, GraphQL, WebSockets, or request failures | [Clock mocking](references/mocking/clock-mocking.md), [Network mocking](references/mocking/network-mocking.md), [Advanced network scenarios](references/advanced/network-advanced.md) |
| Stub a function, module, class, environment variable, or global | [Functions](references/mocking/functions.md), [Modules](references/mocking/modules.md), [Classes](references/mocking/classes.md), [Globals](references/mocking/globals.md) |
| Vary mock behavior by input or restore a spy on scope exit | [Conditional mocks](references/mocking/conditional-mocking.md), [Scoped cleanup](references/mocking/explicit-resources.md) |

## Quick decision tree

1. **A test fails.** Reproduce in the existing project. If it fails consistently, read [Debugging](references/debugging/debugging.md). If it varies by run or worker, read [Flaky tests](references/debugging/flaky-tests.md). Add the browser references when the failure needs a real browser.
2. **A behavior needs coverage.** Start with [Suite structure](references/core/test-suite-structure.md). Use the cheapest environment that can observe the behavior. Use Browser Mode for actual layout, browser APIs, or input in the test page. Use the project's E2E runner if the evidence requires navigating a deployed app or controlling multiple independent browser contexts. See [Test architecture](references/architecture/test-architecture.md).
3. **A test needs a dependency.** Decide whether substituting the boundary would hide the behavior under test. Use [When to mock](references/architecture/when-to-mock.md) first, then the reference for that dependency.
4. **The suite passes but is slow.** Read [Performance](references/infrastructure-ci-cd/performance.md). Establish a comparable baseline before changing workers, isolation, or project setup.
5. **Only the test infrastructure changes.** Read [Configuration](references/core/configuration.md) or the applicable [CI guide](references/infrastructure-ci-cd/ci-cd.md). Check which tests are discovered before and after the change.

## Test validation loop

1. Run the smallest relevant check using the project's command. With a local npm setup, use `npx vitest run path/to/example.test.ts`. Confirm that the intended tests and project ran. See [CLI](references/infrastructure-ci-cd/cli.md).
2. For a failure, inspect the first relevant error and reproduce it before editing. Check isolation, waits, mocks, and selectors against the failure. Fix the cause, then rerun the focused check. For new regression coverage, show it fails against the old behavior.
3. Remove temporary focus, skips, instrumentation, and diagnostics. Review snapshot changes before accepting them. Run the affected projects and the regular integration check for the change.
4. For intermittent failures, run with repeats, for example `npx vitest run path/to/example.test.ts --repeats=4`. Recreate the relevant ordering or CI conditions. Retries or higher timeouts alone do not show that a flake is fixed. See [Flaky tests](references/debugging/flaky-tests.md).
5. Report the files changed, commands run, and actual results. Say which checks were blocked or not run and why. For explanation-only tasks, answer with the relevant official source and state any version assumptions.
