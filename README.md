# Vitest Best Practices Skill

An Agent Skill for writing, debugging, and maintaining Vitest tests. It routes the assistant to the guide for the task at hand, such as reproducing a flaky test, setting up Browser Mode, or checking coverage across CI shards.

The guidance follows [Vitest 5.1.2](sources.json). Check the installed version before applying version-sensitive advice to an existing project.

## Installation

```bash
npx skills add https://github.com/just-joshn/vitest-best-practices-skill
```

You can also install the npm package:

```bash
npm install @justjoshn/vitest-best-practices-skill
```

Copy the entire `node_modules/@justjoshn/vitest-best-practices-skill/vitest-best-practices/` directory into your agent's skills directory, such as `.opencode/skills/` for OpenCode. Keep `SKILL.md` and `references/` together.

## When the skill is used

Describe the task as usual. For example:

- “This Vitest test only fails in CI with multiple workers. Find out what state is shared.”
- “Test the keyboard behavior of this React dialog in Vitest Browser Mode.”
- “Our Jest module mocks broke after switching to Vitest. Migrate them without changing what the tests verify.”
- “Shard our Vitest suite and keep an aggregate test report and coverage check.”

The agent uses the installed skill description to decide when to load it. In OpenCode, you can also invoke `@vitest-best-practices` explicitly.

## What's inside

| Topic | Start here |
| --- | --- |
| Test structure, fixtures, data, assertions, and tags | [Core](vitest-best-practices/references/core/test-suite-structure.md) |
| Runtime choice, boundaries, and reusable helpers | [Architecture](vitest-best-practices/references/architecture/test-architecture.md) |
| Failures, flakes, logs, and the UI | [Debugging](vitest-best-practices/references/debugging/debugging.md) |
| Browser providers, locators, actions, and traces | [Browser Mode](vitest-best-practices/references/browser-mode/browser-mode.md) |
| WebSockets, permissions, iframes, and service workers | [Browser APIs](vitest-best-practices/references/browser-apis/browser-apis.md) |
| React, Vue, Svelte, Angular, and Next.js | [Framework routes](vitest-best-practices/SKILL.md#framework-specific-testing) |
| API, visual, form, accessibility, snapshot, type, and performance tests | [Writing new tests](vitest-best-practices/SKILL.md#writing-new-tests) |
| Auth, network variants, multi-user flows, and third-party services | [Advanced patterns](vitest-best-practices/SKILL.md#advanced-patterns) |
| Function, module, class, clock, global, and file mocks | [Mocking](vitest-best-practices/references/mocking/mocking.md) |
| CLI, CI, coverage, reporting, profiling, and sharding | [Infrastructure and configuration](vitest-best-practices/SKILL.md#infrastructure-and-configuration) |
| Jest, Mocha, and Vitest upgrades | [Migration routes](vitest-best-practices/SKILL.md#refactoring-and-maintenance) |
| Every officially documented configuration page and API, including extension APIs | [Official documentation index](vitest-best-practices/references/api/official-docs.md) |

[SKILL.md](vitest-best-practices/SKILL.md) holds the activity map, quick decision tree, and validation loop. Browser Mode tests real browser behavior inside the test page. For full-product journeys such as real OAuth redirects, multiple independent browser sessions, or packaged Electron apps, the relevant guide identifies what Vitest can cover and what belongs in a separate integration suite.

## Verification and maintenance

See [AUTHORING.md](AUTHORING.md) for the checks and documentation update procedure. See [PARITY.md](PARITY.md) for the upstream inventory, adaptations, and verification results.

## License and attribution

[MIT](LICENSE). The skill adapts the structure and guidance of the [Playwright Best Practices Skill by Currents](https://github.com/currents-dev/playwright-best-practices-skill). Vitest-specific guidance is based on the [official Vitest documentation](https://vitest.dev/). The [bundled MIT notice](vitest-best-practices/LICENSE.md) credits all three sources and travels with the installed skill.
