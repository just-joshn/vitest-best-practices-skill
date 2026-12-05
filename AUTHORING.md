# Maintain the Vitest skill

## Add or update a reference

1. Name the task or decision in [SKILL.md](vitest-best-practices/SKILL.md) and link directly to the reference from the relevant activity table.
2. Keep the reference readable by itself. State the runtime and provider assumptions, show how to verify the result, and describe the failure modes the guide can help diagnose.
3. Cite the official Vitest page and section for each API or version-specific behavior. Use the scope and wording supported by the source. For capabilities outside Vitest, name the boundary and the observation the separate test must make.
4. Keep local TypeScript examples self-contained. Label each fence `ts example=node`, `ts example=browser`, or `ts example=bench`. Each fence becomes a separate test or benchmark file. Import what it uses. For examples requiring an application fixture, adapter package, or several files, link to the official example.

## Run validation

Use Node.js 24 for the same major as CI. Clone or fetch the Vitest release and check out the exact commit in [sources.json](sources.json).

```bash
npm ci
npx --no-install playwright install chromium
git clone --branch v5.1.2 --depth 1 https://github.com/vitest-dev/vitest.git ../vitest-docs
node scripts/build.mjs --vitest ../vitest-docs --check
```

On Linux, install browser system dependencies as well. CI uses `playwright install --with-deps chromium`.

The build checks local links, direct reference routes, official source page paths, and the generated catalog. It type-checks and executes embedded examples in Node, Chromium Browser Mode, and the Vitest benchmark runner. It cannot decide whether a citation supports every claim. Inspect the cited section when changing guidance, and verify new fragment links against the official site.

The [CI workflow](.github/workflows/validate-skill.yml) also runs the Agent Skills reference validator, Agnix, and an npm pack check on pushes and pull requests targeting `main`.

## Update the Vitest pin

Update `ref` and `commit` in `sources.json`, the version note and metadata in `SKILL.md`, the README, and the pinned example dependencies. Run the build without `--check` to refresh the official index. Review the upstream release notes and migration guide for changed statements, links, and examples, then run validation again.
