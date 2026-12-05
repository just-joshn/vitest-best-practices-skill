# Parity audit

The audit covers the tracked files at [Currents commit `0b75b5835a87de1fdd202ba965f3bc5a27738fdf`](https://github.com/currents-dev/playwright-best-practices-skill/tree/0b75b5835a87de1fdd202ba965f3bc5a27738fdf) and checks Vitest guidance against [the Vitest 5.1.2 docs](https://github.com/vitest-dev/vitest/tree/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/docs). The Currents README lists 57 references. The checkout has 58.

## Repository and skill architecture

| Upstream path | Adaptation |
| --- | --- |
| `.agnix.toml` | Agnix still checks the skill and its references with the upstream settings. |
| `.github/` | Preserved. |
| `.github/workflows/` | Preserved. |
| `.github/workflows/validate-skill.yml` | Retains the `main` push and pull request triggers and the pinned Agnix action. CI also checks the Agent Skills manifest, reference links, examples, and npm tarball. |
| `LICENSE.md` | `vitest-best-practices/LICENSE.md` bundles the original Currents copyright with the repo and Vitest notices under identical MIT terms. |
| `README.md` | Keeps `npx skills add` and npm installation. Includes example requests and links to the reference guides. |
| `assets/` | The upstream directory contains only the Currents logo. The skill and installers do not use it. |
| `assets/currents-logo.png` | The README credits and links to Currents without displaying its logo. |
| `playwright-best-practices/` | `vitest-best-practices/` matches the manifest name. You can install this directory on its own. |
| `playwright-best-practices/SKILL.md` | `vitest-best-practices/SKILL.md` keeps discovery metadata, eleven activity groups, a decision tree, and steps for running tests and investigating failures. |
| `playwright-best-practices/advanced/` | `references/advanced/`, with timer and device topics next to their Vitest-specific counterparts. |
| `playwright-best-practices/architecture/` | `references/architecture/`. |
| `playwright-best-practices/browser-apis/` | `references/browser-apis/`. |
| `playwright-best-practices/core/` | `references/core/`. |
| `playwright-best-practices/debugging/` | `references/debugging/`. |
| `playwright-best-practices/frameworks/` | `references/frameworks/`. |
| `playwright-best-practices/infrastructure-ci-cd/` | `references/infrastructure-ci-cd/`. |
| `playwright-best-practices/testing-patterns/` | `references/testing-patterns/`. |

The eight original categories sit under `references/`, as the Agent Skills specification recommends. `SKILL.md` links directly to each guide and tells the agent which one to read first.

The activity tables and decision tree replace the required playbook and delegation step. The workflow tells the agent to reproduce the failure, run a focused check, run the relevant broader suite, and report checks it could not run. The guides replace the full copies of the Vitest docs. The index links to the official pages, and the repository tests the examples it ships.

## Reference inventory

Destination paths in this table are relative to `vitest-best-practices/references/`.

| Upstream path | Destination | How the instructions were adapted |
| --- | --- | --- |
| `playwright-best-practices/advanced/authentication-flows.md` | `advanced/authentication-flows.md` | Test how the app handles sessions, expiry, password resets, and verification. Check identity and message delivery in integration tests. |
| `playwright-best-practices/advanced/authentication.md` | `advanced/authentication.md` | Use test accounts and mocked sessions in place of saved browser authentication state. |
| `playwright-best-practices/advanced/clock-mocking.md` | `mocking/clock-mocking.md` | Use fake timers for dates, timeouts, and intervals. Set time zones in the formatter or browser. |
| `playwright-best-practices/advanced/mobile-testing.md` | `browser-mode/mobile-testing.md` | Test breakpoints with iframe viewports. Check whether the browser provider supports the device or touch behavior you need. |
| `playwright-best-practices/advanced/multi-context.md` | `advanced/multi-context.md` | Test how the app handles messages and state changes. Use browser integration tests for context isolation, popups, and redirects. |
| `playwright-best-practices/advanced/multi-user.md` | `advanced/multi-user.md` | Test user roles and conflict handling in the app. Check independent sessions and real network behavior separately. |
| `playwright-best-practices/advanced/network-advanced.md` | `advanced/network-advanced.md` | Use request handlers and injected clients in place of Playwright routes. Use integration tests for HAR replay, throttling, and browser offline behavior. |
| `playwright-best-practices/advanced/third-party.md` | `advanced/third-party.md` | Stub provider responses to test how the app handles them. Check actual delivery and provider contracts separately. |
| `playwright-best-practices/architecture/pom-vs-fixtures.md` | `architecture/pom-vs-fixtures.md` | Compare typed fixtures, focused component helpers, and pure functions. |
| `playwright-best-practices/architecture/test-architecture.md` | `architecture/test-architecture.md` | Choose Node, a simulated DOM, Browser Mode, integration, or E2E based on what the test must observe. |
| `playwright-best-practices/architecture/when-to-mock.md` | `architecture/when-to-mock.md` | Mock a dependency only if the test can still observe the behavior that matters. |
| `playwright-best-practices/browser-apis/browser-apis.md` | `browser-apis/browser-apis.md` | Use real APIs or controllable application adapters. Permission and hardware coverage depends on the browser environment. |
| `playwright-best-practices/browser-apis/iframes.md` | `browser-apis/iframes.md` | Check Vitest's Playwright-provider support and origin restrictions before choosing a full-browser flow. |
| `playwright-best-practices/browser-apis/service-workers.md` | `browser-apis/service-workers.md` | Test cache and fallback logic separately. Use a browser integration test to verify worker lifecycle, scope, and changes in connectivity. |
| `playwright-best-practices/browser-apis/websockets.md` | `browser-apis/websockets.md` | Test handling of messages and reconnects. The guide links to Vitest's request interception setup. |
| `playwright-best-practices/core/annotations.md` | `core/annotations.md` | Vitest skips, todos, expected failures, timeouts, and annotations replace Playwright modifiers and reporter steps. |
| `playwright-best-practices/core/assertions-waiting.md` | `core/assertions-waiting.md` | Distinguish immediate assertions, promises, polling, wait helpers, and retrying browser assertions. |
| `playwright-best-practices/core/configuration.md` | `core/configuration.md` | Vitest/Vite config discovery, projects, execution environments, and Browser Mode providers replace Playwright config. |
| `playwright-best-practices/core/fixtures-hooks.md` | `core/fixtures-hooks.md` | Keep scoped setup, cleanup, and fixtures. Use Vitest's fixture builder, dependencies, scopes, and hooks. |
| `playwright-best-practices/core/global-setup.md` | `core/global-setup.md` | Use global setup for shared services, setup files for each test file, and fixtures for test data. Pass serializable values to workers. |
| `playwright-best-practices/core/locators.md` | `core/locators.md`, `browser-mode/locators.md` | Keep semantic queries and stable selectors. Explain how Vitest resolves locators. |
| `playwright-best-practices/core/page-object-model.md` | `core/page-object-model.md` | Adapt page objects to test-local component helpers with typed locators and methods named for user actions. |
| `playwright-best-practices/core/projects-dependencies.md` | `core/projects-dependencies.md` | Use projects and global setup. If one job depends on another, order the Vitest commands in CI or a script. |
| `playwright-best-practices/core/test-data.md` | `core/test-data.md` | Use deterministic factories and override only the values the case needs. Keep parameterized cases and data cleanup. |
| `playwright-best-practices/core/test-suite-structure.md` | `core/test-suite-structure.md` | Group tests by behavior and runtime. Decide what each unit, integration, or component test should cover. |
| `playwright-best-practices/core/test-tags.md` | `core/test-tags.md` | Replace title-tag conventions and `--grep` with native tag definitions and filter expressions. |
| `playwright-best-practices/debugging/console-errors.md` | `debugging/console-errors.md` | Use scoped spies or Vitest's interception controls for console output. Check test failures and uncaught exceptions separately. |
| `playwright-best-practices/debugging/debugging.md` | `debugging/debugging.md`, `browser-mode/traces.md` | Reproduce failures in the debugger or Vitest UI. Use traces when the browser provider supports them. |
| `playwright-best-practices/debugging/error-testing.md` | `debugging/error-testing.md` | Verify what the app does while a request loads, when it fails, and after a retry. |
| `playwright-best-practices/debugging/flaky-tests.md` | `debugging/flaky-tests.md` | Repeat the failing case and check test order and isolation. Inspect snapshots or browser output when related to the failure. |
| `playwright-best-practices/frameworks/angular.md` | `frameworks/angular.md` | Use the project's Angular setup and Vite transforms without assuming a bundled Angular adapter. |
| `playwright-best-practices/frameworks/nextjs.md` | `frameworks/nextjs.md` | Use Vitest for app logic and components it can render. Use the Next.js runtime for server behavior. |
| `playwright-best-practices/frameworks/react.md` | `frameworks/react.md` | Use the official Browser Mode React integration and separate framework-owned dependencies from assertions. |
| `playwright-best-practices/frameworks/vue.md` | `frameworks/vue.md` | Use the Vue Browser Mode adapter. Test Nuxt server behavior separately. |
| `playwright-best-practices/infrastructure-ci-cd/ci-cd.md` | `infrastructure-ci-cd/ci-cd.md` | Install from the lockfile, set up browsers where needed, run tests once, and save reports. |
| `playwright-best-practices/infrastructure-ci-cd/docker.md` | `infrastructure-ci-cd/docker.md` | Choose a container with the Node version, browser binaries, and system libraries the provider needs. |
| `playwright-best-practices/infrastructure-ci-cd/github-actions.md` | `infrastructure-ci-cd/github-actions.md` | Preserve job and artifact order. Use Vitest reporters and tags, then combine blob reports. |
| `playwright-best-practices/infrastructure-ci-cd/gitlab.md` | `infrastructure-ci-cd/gitlab.md` | Adapt the existing pipeline for Vitest shards, report output, and saved artifacts. |
| `playwright-best-practices/infrastructure-ci-cd/other-providers.md` | `infrastructure-ci-cd/other-providers.md` | Set shard indexes, propagate failed exit status, and save reports on each CI provider. |
| `playwright-best-practices/infrastructure-ci-cd/parallel-sharding.md` | `infrastructure-ci-cd/parallel-sharding.md` | Distinguish worker and test concurrency from file sharding. Use the blob reporter and merge step. |
| `playwright-best-practices/infrastructure-ci-cd/performance.md` | `infrastructure-ci-cd/performance.md` | Use Vitest's transform/run profiling, pools, isolation, worker settings, and dependency graph. |
| `playwright-best-practices/infrastructure-ci-cd/reporting.md` | `infrastructure-ci-cd/reporting.md` | Check where Vitest 5 writes reports and how it merges shard output. |
| `playwright-best-practices/infrastructure-ci-cd/test-coverage.md` | `infrastructure-ci-cd/test-coverage.md` | Use Vitest's V8 or Istanbul provider, inclusion rules, thresholds, and aggregate verification. |
| `playwright-best-practices/testing-patterns/accessibility.md` | `testing-patterns/accessibility.md` | Preserve semantic assertions and keyboard/focus checks. Add ARIA snapshots. A scan or manual audit is a separate check. |
| `playwright-best-practices/testing-patterns/api-testing.md` | `testing-patterns/api-testing.md` | Use test-local clients or real test services. Vitest does not supply Playwright's request context fixture. |
| `playwright-best-practices/testing-patterns/browser-extensions.md` | `testing-patterns/browser-extensions.md` | Separate logic and browser messaging adapters from installed extension lifecycle and permission checks. |
| `playwright-best-practices/testing-patterns/canvas-webgl.md` | `testing-patterns/canvas-webgl.md` | Test drawing inputs and compare screenshots. Verify GPU, driver, and coordinate behavior on supported devices. |
| `playwright-best-practices/testing-patterns/component-testing.md` | `testing-patterns/component-testing.md` | Replace Playwright component mounting with Vitest Browser Mode and framework integrations. |
| `playwright-best-practices/testing-patterns/drag-drop.md` | `testing-patterns/drag-drop.md` | Test reorder logic separately and use supported locator actions for browser behavior. |
| `playwright-best-practices/testing-patterns/electron.md` | `testing-patterns/electron.md` | Test renderer and IPC contracts. Use a dedicated integration test for the packaged app, native windows, and process lifecycle. |
| `playwright-best-practices/testing-patterns/file-operations.md` | `testing-patterns/file-operations.md` | Check file content, filesystem isolation, and browser inputs. Test native host operations separately. |
| `playwright-best-practices/testing-patterns/file-upload-download.md` | `testing-patterns/file-upload-download.md` | Test progress, cancellation, and retries. Verify browser downloads in a test that can observe the file the browser writes. |
| `playwright-best-practices/testing-patterns/forms-validation.md` | `testing-patterns/forms-validation.md` | Preserve validation states and assert observable errors at the domain and DOM layers. |
| `playwright-best-practices/testing-patterns/graphql-testing.md` | `testing-patterns/graphql-testing.md` | Assert the operation, variables, and errors. Use an integration test to check the real schema. |
| `playwright-best-practices/testing-patterns/i18n.md` | `testing-patterns/i18n.md` | Use explicit locale and time zone settings and check visible layout, including RTL. |
| `playwright-best-practices/testing-patterns/performance-testing.md` | `testing-patterns/performance-testing.md`, `testing-patterns/benchmarking.md` | Use Vitest benchmarks for bounded operations. Browser performance budgets, Lighthouse, and Web Vitals use browser measurements. |
| `playwright-best-practices/testing-patterns/security-testing.md` | `testing-patterns/security-testing.md` | Verify app authorization and safe defaults with ordinary inputs. |
| `playwright-best-practices/testing-patterns/visual-regression.md` | `testing-patterns/visual-regression.md` | Review baseline changes and keep rendering settings stable. Compare screenshots in Browser Mode. |

## Additional Vitest guides

- **Runner and configuration.** Runtime and custom environments, projects and shared Vite servers, typechecking, test context, parameterization, annotations, tag expressions, and in-source tests.
- **Dependency isolation.** Function, class, module, global, environment, clock, filesystem and network mocks; conditional mocks; fixture lifetimes, cancellation, and scoped disposal.
- **Browser Mode.** Provider selection, capabilities and limits, commands, locator and assertion semantics, ARIA and visual snapshots, traces, and React, Vue, and Svelte render integrations.
- **Tooling.** UI and IDE integration, watch mode, affected-test selection, coverage providers, benchmarks, profiling, telemetry, migration, custom reporters, plugins, environments, pools, runners, and the Node API.
- **Official index.** The index lists the published pages in the pinned `docs/guide`, `docs/api`, and `docs/config` trees. The main CLI page includes the generated option list. Other example fragments, blog posts, release notes, and site metadata stay out of the index.

## Verification

See [the authoring commands](AUTHORING.md#run-validation) to rerun the checks. Run `git ls-tree -r -t --name-only` at the Currents commit above to compare the upstream inventory with these tables.

| Check | Method and result |
| --- | --- |
| Source files and links | Mapped all 76 tracked upstream paths. Compared the activity tables, decision tree, and workflows. Checked the Vitest guidance against the pinned docs and verified 321 destinations across 217 site URLs. The build checks that cited pages and the official index match the pinned docs. |
| Skill format | Ran the official `skills-ref validate`, the OpenCode authoring validator, Agnix, and `actionlint`. |
| Reference selection | `SKILL.md` links to all 96 guides, and each guide cites the official docs. In OpenCode, a CI flake prompt opened the flaky-test guide. A React dialog prompt opened the component, browser input, and accessibility guides. A Playwright popup prompt opened the Playwright skill. |
| Authored examples | On Node 24 and 26, extracted, type-checked, and ran all 45 fenced TypeScript examples in Node, Playwright-backed Chromium, or Vitest's benchmark project. The JSON reporter confirmed every file ran. Each run reported 48 passing tests and one intentional expected failure. |
| Validator regressions | Passed CLI checks that reject a failing example even when two reference paths flatten to the same name, and report line numbers relative to the full `SKILL.md` file. |
| Installation and npm distribution | Installed the local checkout through `skills add` into a clean OpenCode project and verified discovery. Installed the npm tarball into a separate clean directory. Both installed skill directories matched the source, including all references and the license. |

## Limits

- The browser examples ran in Chromium. The guides link to official examples for framework adapters, multi-file setups, and API details. The local example count includes only files that the build executes.
- Currents uses a dedicated E2E runner. The Vitest guides explain what a separate test must verify for navigation between deployed pages, installed extensions, independent browser sessions, native devices, and third-party delivery.
- Hosts and models decide when to load the skill. The OpenCode checks cover the prompts above.
- The npm validation used the `3.0.0` tarball. The registry still serves `2.0.0` until a release is published.
