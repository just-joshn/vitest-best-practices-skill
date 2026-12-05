# Maintain the Vitest skill

## Add or update a reference

1. Add the task or decision to the relevant activity table in [SKILL.md](vitest-best-practices/SKILL.md). Link directly to the guide.
2. State which runtime and provider the guide assumes. Explain how to verify the result and what to check when the test fails.
3. Cite the official Vitest page and section for each API or version-specific claim. Preserve the source's limits. If Vitest cannot test part of the behavior, say what a separate test needs to verify.
4. Label each local TypeScript code block `ts example=node`, `ts example=browser`, or `ts example=bench`. The build extracts each block into its own file, so include every import it needs. Link to an official example if it needs an app fixture, an adapter package, or several files.

## Run validation

Use Node.js 24 to match CI. Check out the Vitest commit in [sources.json](sources.json).

```bash
npm ci
npx --no-install playwright install chromium
git clone --branch v5.1.2 --depth 1 https://github.com/vitest-dev/vitest.git ../vitest-docs
node scripts/build.mjs --vitest ../vitest-docs --check
VITEST_DOCS_CHECKOUT=../vitest-docs node --test scripts/build.test.mjs
python3 -B -m unittest discover -s tests
```

On Linux, install browser system dependencies as well. CI uses `playwright install --with-deps chromium`.

The build checks local links, routes from `SKILL.md`, and the official page list. It type-checks and runs the examples in Node, Chromium Browser Mode, and the Vitest benchmark runner. When editing guidance, read the cited section to confirm it supports the claim. Check new section links on the official site.

The [validation workflow](.github/workflows/validate-skill.yml) runs on pull requests targeting `main`, on Mondays at 06:00 UTC, and on demand. It also runs `skills-ref`, Agnix, and `npm pack` checks. The release workflow calls the same validation on pushes to `main`.

## Release the package

After a pull request merges to `main`, the [publish workflow](.github/workflows/publish.yml) validates the merged commit. It publishes to npm with [trusted publishing and automatic provenance](https://docs.npmjs.com/trusted-publishers/), then confirms the tarball integrity on npm before tagging that commit and creating a GitHub Release. Direct pushes validate without publishing.

The workflow uses the version in `package.json` plus `GITHUB_RUN_NUMBER - 1` on the patch component. Reruns keep the same version and can finish a missing GitHub Release without publishing to npm again. The workflow skips an unpublished candidate if npm already lists a newer version as `latest`.

Before the first publish, create the GitHub environment `npm-publish` and restrict deployments to `main`. In the npm settings for `@justjoshn/vitest-best-practices-skill`, [add a GitHub Actions trusted publisher](https://docs.npmjs.com/trusted-publishers/#for-github-actions):

| npm setting | Value |
| --- | --- |
| Organization or user | `just-joshn` |
| Repository | `vitest-best-practices-skill` |
| Workflow filename | `publish.yml` |
| Environment name | `npm-publish` |
| Allowed actions | Allow `npm publish` |

Complete the first publish within [two days of adding the trusted publisher](https://docs.npmjs.com/trusted-publishers/#trusted-publisher-configuration-expiry). If the initial run failed before setup, rerun the failed job after configuring npm.

## Update the Vitest pin

Update `ref` and `commit` in `sources.json`. Update the version in `SKILL.md`, the README, and the example dependencies. Run the build without `--check` to regenerate the index. Read the release notes and migration guide, revise affected instructions and examples, then run validation again.
