# Vitest best practices

Use this Agent Skill to write Vitest tests, debug failures, or check coverage across CI shards. The assistant opens the guides for the task you describe.

The guides cover [Vitest 5.1.2](sources.json). Check your installed version before using an API or configuration option.

## Installation

```bash
npx skills add https://github.com/just-joshn/vitest-best-practices-skill
```

You can also install the npm package:

```bash
npm install @justjoshn/vitest-best-practices-skill
```

Copy the entire `node_modules/@justjoshn/vitest-best-practices-skill/vitest-best-practices/` directory into your agent's skills directory, such as `.opencode/skills/` for OpenCode. Keep `SKILL.md` and `references/` together.

## When to use the skill

Ask for a specific Vitest task:

- "This Vitest test fails only in CI with multiple workers. Find out what state the tests share."
- "Test the keyboard behavior of this React dialog in Vitest Browser Mode."
- "Our Jest module mocks broke after switching to Vitest. Migrate them without changing what the tests verify."
- "Shard our Vitest suite and keep a combined test report and coverage check."

The agent uses the skill description to decide when to load it. In OpenCode, you can also invoke `@vitest-best-practices`.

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
| Authentication, network behavior, multiple users, and third-party services | [Advanced patterns](vitest-best-practices/SKILL.md#advanced-patterns) |
| Function, module, class, clock, global, and file mocks | [Mocking](vitest-best-practices/references/mocking/mocking.md) |
| CLI, CI, coverage, reporting, profiling, and sharding | [Infrastructure and configuration](vitest-best-practices/SKILL.md#infrastructure-and-configuration) |
| Jest, Mocha, and Vitest upgrades | [Migration routes](vitest-best-practices/SKILL.md#refactoring-and-maintenance) |
| Every officially documented configuration page and API, including extension APIs | [Official documentation index](vitest-best-practices/references/api/official-docs.md) |

[SKILL.md](vitest-best-practices/SKILL.md) contains the activity tables, decision tree, and steps for verifying changes. Browser Mode tests real browser behavior inside the test page. For OAuth redirects, independent browser sessions, or packaged Electron apps, the guides explain what to test with Vitest and what to test in a separate integration suite.

## Verification and maintenance

Run the [contributor checks](AUTHORING.md) after editing the guides. The [parity audit](PARITY.md) lists the upstream files, how the skill adapts them, and what we verified.

## License and attribution

[MIT](LICENSE). The skill adapts the structure and guidance of the [Playwright Best Practices Skill by Currents](https://github.com/currents-dev/playwright-best-practices-skill). Its Vitest guidance follows the [official Vitest documentation](https://vitest.dev/). The [installed skill includes the MIT notice](vitest-best-practices/LICENSE.md) with all three copyright notices.
