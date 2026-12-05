# Parity audit

The reference is [Currents commit `0b75b5835a87de1fdd202ba965f3bc5a27738fdf`](https://github.com/currents-dev/playwright-best-practices-skill/tree/0b75b5835a87de1fdd202ba965f3bc5a27738fdf). The technical baseline is [Vitest 5.1.2](https://github.com/vitest-dev/vitest/tree/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/docs). The audit used the tracked files in both checkouts. The Currents README says there are 57 references; the audited tree has 58.

## Repository and skill architecture

| Upstream path | Adaptation |
| --- | --- |
| `.agnix.toml` | Preserved. The Agnix settings still apply to the installed skill and its reference directories. |
| `.github/` | Preserved. |
| `.github/workflows/` | Preserved. |
| `.github/workflows/validate-skill.yml` | Preserved the `main` push and pull request triggers and pinned Agnix action. Adds the official Agent Skills validator, catalog and route validation, executable examples, and an npm package check. |
| `LICENSE.md` | `vitest-best-practices/LICENSE.md` bundles the original Currents copyright with the repo and Vitest notices under identical MIT terms. |
| `README.md` | Preserves installation via `npx skills add`, activation examples, and the reference directory guide. Retains the existing npm channel. |
| `assets/` | Only contained product branding. No skill or install workflow consumes it. |
| `assets/currents-logo.png` | Omitted to avoid implying the Vitest adaptation is a Currents product. The README gives clear text attribution and links to Currents. |
| `playwright-best-practices/` | `vitest-best-practices/`. The directory matches the manifest name and packages independently of the repository. |
| `playwright-best-practices/SKILL.md` | `vitest-best-practices/SKILL.md`. Preserves discovery metadata, eleven activity groups, a quick decision tree, and the edit, run, diagnose, rerun, and repeat validation loop. |
| `playwright-best-practices/advanced/` | `references/advanced/`, with timer and device topics next to their Vitest-specific counterparts. |
| `playwright-best-practices/architecture/` | `references/architecture/`. |
| `playwright-best-practices/browser-apis/` | `references/browser-apis/`. |
| `playwright-best-practices/core/` | `references/core/`. |
| `playwright-best-practices/debugging/` | `references/debugging/`. |
| `playwright-best-practices/frameworks/` | `references/frameworks/`. |
| `playwright-best-practices/infrastructure-ci-cd/` | `references/infrastructure-ci-cd/`. |
| `playwright-best-practices/testing-patterns/` | `references/testing-patterns/`. |

The eight original categories remain. The extra `references/` level follows the Agent Skills directory convention. Every local guide has a direct activity route from the entry point. The entry point instructs the agent to load the first relevant guide and open follow-ups only as needed.

The previous Vitest implementation put a mandatory playbook and independent delegation between discovery and the reference. The activity table and quick decision tree now do that selection. The shared validation loop preserves evidence-first reproduction, focused verification, an appropriate broader run, and explicit reporting of blocked checks. It does not require an agent host to provide delegation or assume a merge workflow. The former verbatim docs mirror is replaced by task guides and an index derived from the official checkout. This avoids loading full API pages into routine tasks and separates checked local examples from official upstream code samples.

## Reference inventory

Destination paths in this table are relative to `vitest-best-practices/references/`.

| Upstream path | Destination | How the instructions were adapted |
| --- | --- | --- |
| `playwright-best-practices/advanced/authentication-flows.md` | `advanced/authentication-flows.md` | Session, expiry, reset and verification state transitions. Real identity and delivery are integration checks. |
| `playwright-best-practices/advanced/authentication.md` | `advanced/authentication.md` | Test-owned identities and session boundaries replace stored browser auth state. |
| `playwright-best-practices/advanced/clock-mocking.md` | `mocking/clock-mocking.md` | Date, timer, stepwise advancement, interval, and time zone checks use fake timers and explicit formatter or browser settings. |
| `playwright-best-practices/advanced/mobile-testing.md` | `browser-mode/mobile-testing.md` | Test breakpoints with iframe viewports. Treat device emulation and touch fidelity as separate provider-specific concerns. |
| `playwright-best-practices/advanced/multi-context.md` | `advanced/multi-context.md` | Check app-level message/state boundaries. Real context isolation, popups, and redirects need browser integration. |
| `playwright-best-practices/advanced/multi-user.md` | `advanced/multi-user.md` | Model users and conflict behavior separately from independent browser sessions or real transport. |
| `playwright-best-practices/advanced/network-advanced.md` | `advanced/network-advanced.md` | Request handlers and injected adapters replace Playwright route manipulation. HAR replay, throttling, and real offline behavior need an appropriate integration setup. |
| `playwright-best-practices/advanced/third-party.md` | `advanced/third-party.md` | Use synthetic provider results for application branches. Verify delivery and provider contracts separately. |
| `playwright-best-practices/architecture/pom-vs-fixtures.md` | `architecture/pom-vs-fixtures.md` | Compare typed fixtures, focused component helpers, and pure functions. |
| `playwright-best-practices/architecture/test-architecture.md` | `architecture/test-architecture.md` | Select Node, simulated DOM, Browser Mode, integration, or E2E by the observation required. |
| `playwright-best-practices/architecture/when-to-mock.md` | `architecture/when-to-mock.md` | Substitute the boundary only when doing so preserves the observed behavior. |
| `playwright-best-practices/browser-apis/browser-apis.md` | `browser-apis/browser-apis.md` | Use real APIs or controllable application adapters. Permission and hardware coverage depends on the browser environment. |
| `playwright-best-practices/browser-apis/iframes.md` | `browser-apis/iframes.md` | Check Vitest's Playwright-provider support and origin restrictions before choosing a full-browser flow. |
| `playwright-best-practices/browser-apis/service-workers.md` | `browser-apis/service-workers.md` | Isolate cache and fallback decisions. Verify actual worker lifecycle, scope, and offline/online transitions in a browser integration. |
| `playwright-best-practices/browser-apis/websockets.md` | `browser-apis/websockets.md` | Cover messages and reconnect behavior at the appropriate boundary. Link the official request-interception setup. |
| `playwright-best-practices/core/annotations.md` | `core/annotations.md` | Vitest skips, todos, expected failures, timeouts, and annotations replace Playwright modifiers and reporter steps. |
| `playwright-best-practices/core/assertions-waiting.md` | `core/assertions-waiting.md` | Distinguish immediate assertions, promises, polling, wait helpers, and retrying browser assertions. |
| `playwright-best-practices/core/configuration.md` | `core/configuration.md` | Vitest/Vite config discovery, projects, execution environments, and Browser Mode providers replace Playwright config. |
| `playwright-best-practices/core/fixtures-hooks.md` | `core/fixtures-hooks.md` | Keep scoped setup, cleanup, and fixtures. Use Vitest's fixture builder, dependencies, scopes, and hooks. |
| `playwright-best-practices/core/global-setup.md` | `core/global-setup.md` | Distinguish runner setup, worker setup files, and test-local data; pass serializable information to workers. |
| `playwright-best-practices/core/locators.md` | `core/locators.md`, `browser-mode/locators.md` | Preserve semantic queries and stable selectors; document Vitest's selector behavior. |
| `playwright-best-practices/core/page-object-model.md` | `core/page-object-model.md` | Adapt page objects to test-local component helpers with typed locators and intent-based actions. |
| `playwright-best-practices/core/projects-dependencies.md` | `core/projects-dependencies.md` | Use config groups and global setup. Order separate invocations externally if a workflow requires dependencies between jobs. |
| `playwright-best-practices/core/test-data.md` | `core/test-data.md` | Preserve factories, meaningful overrides, parameterized cases, deterministic values, and data cleanup. |
| `playwright-best-practices/core/test-suite-structure.md` | `core/test-suite-structure.md` | Group by behavior and runtime; choose unit, integration, and component boundaries. |
| `playwright-best-practices/core/test-tags.md` | `core/test-tags.md` | Replace title-tag conventions and `--grep` with native tag definitions and filter expressions. |
| `playwright-best-practices/debugging/console-errors.md` | `debugging/console-errors.md` | Separate console output from failures and uncaught exceptions; use scoped spies or Vitest's interception controls. |
| `playwright-best-practices/debugging/debugging.md` | `debugging/debugging.md`, `browser-mode/traces.md` | Preserve failure reproduction and trace inspection; use Vitest debugger, UI, and provider-appropriate traces. |
| `playwright-best-practices/debugging/error-testing.md` | `debugging/error-testing.md` | Preserve errors, loading states, rejection, and retry outcomes at app boundaries. |
| `playwright-best-practices/debugging/flaky-tests.md` | `debugging/flaky-tests.md` | Reproduce with repeats, ordering, and isolation checks; use snapshots and browser evidence where relevant. |
| `playwright-best-practices/frameworks/angular.md` | `frameworks/angular.md` | Use the project's Angular setup and Vite transforms; no built-in adapter is assumed. |
| `playwright-best-practices/frameworks/nextjs.md` | `frameworks/nextjs.md` | Use Vitest for ordinary logic and eligible components; exercise framework-server behavior with the actual runtime. |
| `playwright-best-practices/frameworks/react.md` | `frameworks/react.md` | Use the official Browser Mode React integration and separate framework-owned dependencies from assertions. |
| `playwright-best-practices/frameworks/vue.md` | `frameworks/vue.md` | Use the Vue Browser Mode adapter; check Nuxt server runtime behavior separately. |
| `playwright-best-practices/infrastructure-ci-cd/ci-cd.md` | `infrastructure-ci-cd/ci-cd.md` | Preserve reproducible installation, browser setup when applicable, one-shot execution, and artifact reporting. |
| `playwright-best-practices/infrastructure-ci-cd/docker.md` | `infrastructure-ci-cd/docker.md` | Match Node and browser requirements to the selected provider; no universal Vitest test image is assumed. |
| `playwright-best-practices/infrastructure-ci-cd/github-actions.md` | `infrastructure-ci-cd/github-actions.md` | Preserve job and artifact order; use Vitest's reporter, tags, and blob workflow. |
| `playwright-best-practices/infrastructure-ci-cd/gitlab.md` | `infrastructure-ci-cd/gitlab.md` | Map report, shard, and artifact requirements onto the existing pipeline rather than transplanting Playwright-specific YAML. |
| `playwright-best-practices/infrastructure-ci-cd/other-providers.md` | `infrastructure-ci-cd/other-providers.md` | Preserve pipeline semantics across hosted CI; index, fail status, and artifact handling are explicit. |
| `playwright-best-practices/infrastructure-ci-cd/parallel-sharding.md` | `infrastructure-ci-cd/parallel-sharding.md` | Distinguish worker and test concurrency from file sharding. Use the blob reporter and merge step. |
| `playwright-best-practices/infrastructure-ci-cd/performance.md` | `infrastructure-ci-cd/performance.md` | Use Vitest's transform/run profiling, pools, isolation, worker settings, and dependency graph. |
| `playwright-best-practices/infrastructure-ci-cd/reporting.md` | `infrastructure-ci-cd/reporting.md` | Use Vitest reporters and artifacts; adapt to v5 output paths and merge semantics. |
| `playwright-best-practices/infrastructure-ci-cd/test-coverage.md` | `infrastructure-ci-cd/test-coverage.md` | Use Vitest's V8 or Istanbul provider, inclusion rules, thresholds, and aggregate verification. |
| `playwright-best-practices/testing-patterns/accessibility.md` | `testing-patterns/accessibility.md` | Preserve semantic assertions and keyboard/focus checks. Add ARIA snapshots. A scan or manual audit is a separate check. |
| `playwright-best-practices/testing-patterns/api-testing.md` | `testing-patterns/api-testing.md` | Use test-local clients or real test services. Vitest does not supply Playwright's request context fixture. |
| `playwright-best-practices/testing-patterns/browser-extensions.md` | `testing-patterns/browser-extensions.md` | Separate logic and browser messaging adapters from installed extension lifecycle and permission checks. |
| `playwright-best-practices/testing-patterns/canvas-webgl.md` | `testing-patterns/canvas-webgl.md` | Separate rendering inputs and output snapshots from GPU, driver, and coordinate fidelity. |
| `playwright-best-practices/testing-patterns/component-testing.md` | `testing-patterns/component-testing.md` | Replace Playwright component mounting with Vitest Browser Mode and framework integrations. |
| `playwright-best-practices/testing-patterns/drag-drop.md` | `testing-patterns/drag-drop.md` | Test reorder logic separately and use supported locator actions for browser behavior. |
| `playwright-best-practices/testing-patterns/electron.md` | `testing-patterns/electron.md` | Cover renderer and IPC contracts. Packaged app, native window, and process lifecycle require a dedicated integration. |
| `playwright-best-practices/testing-patterns/file-operations.md` | `testing-patterns/file-operations.md` | Cover content, filesystem isolation, and browser input; native host operations need their own verification. |
| `playwright-best-practices/testing-patterns/file-upload-download.md` | `testing-patterns/file-upload-download.md` | Cover progress, cancellation, and retry state; browser download behavior needs its own host-level check. |
| `playwright-best-practices/testing-patterns/forms-validation.md` | `testing-patterns/forms-validation.md` | Preserve validation states and assert observable errors at the domain and DOM layers. |
| `playwright-best-practices/testing-patterns/graphql-testing.md` | `testing-patterns/graphql-testing.md` | Assert operation, variables, and error payloads; verify the real schema independently of request mocks. |
| `playwright-best-practices/testing-patterns/i18n.md` | `testing-patterns/i18n.md` | Use explicit locale and time zone settings and check visible layout, including RTL. |
| `playwright-best-practices/testing-patterns/performance-testing.md` | `testing-patterns/performance-testing.md`, `testing-patterns/benchmarking.md` | Use Vitest benchmarks for bounded operations. Browser performance budgets, Lighthouse, and Web Vitals use browser measurements. |
| `playwright-best-practices/testing-patterns/security-testing.md` | `testing-patterns/security-testing.md` | Verify ordinary authorization and safe application behavior. Does not include attack payloads or a vulnerability reproduction workflow. |
| `playwright-best-practices/testing-patterns/visual-regression.md` | `testing-patterns/visual-regression.md` | Preserve baseline review and rendering stability; use Browser Mode screenshot comparison and provider-specific settings. |

## Vitest ecosystem additions

- **Runner and configuration.** Runtime and custom environments, projects and shared Vite servers, typechecking, test context, parameterization, annotations, tag expressions, and in-source tests.
- **Dependency isolation.** Function, class, module, global, environment, clock, filesystem and network mocks; conditional mocks; fixture lifetimes, cancellation, and scoped disposal.
- **Browser Mode.** Provider selection, capabilities and limits, commands, locator and assertion semantics, ARIA and visual snapshots, traces, and React, Vue, and Svelte render integrations.
- **Tooling and scale.** UI and IDE integration, watch and affected-test selection, coverage providers, benchmark fixtures and providers, profiling, telemetry, migration, custom reporters, plugins, environments, pools, runners, and the Node API.
- **Exact lookup.** The generated official index covers every published Markdown page in the pinned `docs/guide`, `docs/api`, and `docs/config` trees. It excludes included example fragments and the generated CLI fragment, which the main CLI page includes. Blog posts, releases, site metadata, and internal snippets are not standalone API references.

## Verification

See [the authoring commands](AUTHORING.md#run-validation) for the reproducible checks. The file and directory tally comes from `git ls-tree -r -t --name-only` at the upstream SHA above. The coverage table maps each tracked entry.

| Check | Method and result |
| --- | --- |
| Source provenance | Compared all 76 tracked upstream files and directories, and checked the activity routes, decision tree, and workflows. Checked Vitest guidance against the pin. Fetched the official site and verified all 313 linked destinations, including section anchors, across 217 URLs. The build checks pinned page paths and index drift. |
| Skill format | Ran the official `skills-ref validate`, the OpenCode authoring validator, Agnix, and `actionlint`. |
| Reference selection | All 96 guides are directly routed and have official sources. In OpenCode, a parallel CI flake loaded the Vitest skill and the flaky-test guide. A React dialog task loaded the component, browser input, and accessibility guides. A Playwright-only popup task selected the Playwright skill instead. |
| Authored examples | On Node 24 and 26, extracted, type-checked, and ran all 44 fenced TypeScript examples in Node, Playwright-backed Chromium, or Vitest's benchmark project. The JSON reporter confirmed every file ran. Each run reported 47 passing tests and one intentional expected failure. |
| Installation and npm distribution | Installed the local checkout through `skills add` into a clean OpenCode project and verified discovery. Installed the npm tarball into a separate clean directory. Both installed skill directories matched the source, including all references and the license. |

## Limits

- Browser examples are executed in Chromium, not every browser or provider described by the official docs. Framework adapter examples, multi-file setups, and exact API reference examples are links to Vitest's docs. They are not copied into the package or counted as local executable examples.
- The reference implementation uses a dedicated E2E runner. The skill remains useful on the Vitest side of those workflows. Navigation between deployed pages, installed extensions, real multi-user browser sessions, native device behavior, and third-party delivery cannot be inferred from a passing component test. The specific guides name the remaining observation.
- Automatic activation is host- and model-dependent. Structural validation and installation do not establish a universal activation rate across agents.
- The npm validation used the `3.0.0` tarball. The registry still serves `2.0.0` until a release is published.
