# Test tags and filtering

Vitest 5 supports [native tags](https://vitest.dev/guide/test-tags). Define each tag in `test.tags` in the configuration before applying it with a test or suite `tags` option. Unknown tags fail by default (`strictTags`). No `@` prefix is required. Tags on suites are inherited, and file-wide `@module-tag` comments apply to the entire file. Native tags can also set timeouts and retries. Explicit test options win over tag options.

For a defined `smoke` tag, run `npx vitest run --tags-filter='smoke'`. Combine tags with `--tags-filter='smoke && !slow'` or use `--list-tags` to inspect definitions. Quote expressions to protect shell metacharacters. Use `-t 'pattern'` for name matching, file arguments for paths, and `--project` for configuration selection. Playwright's `--grep` and details-object `tag` are not Vitest tag syntax.

Pick a small set of tags and document who owns them. A tag filter should not accidentally replace the full required suite. If a filtered run selects nothing, check configured tag names, suite inheritance, project selection and CLI output. Do not turn off strictness merely to hide a typo.

## Plan test groups

| Goal | Use | Check |
| --- | --- | --- |
| Quick smoke feedback | Tag the stable tests that verify a product's basic behaviors. Run `vitest run --tags-filter='smoke'`. | Discovery includes every intended smoke behavior. Keep the full suite on its existing gate. |
| External integration service | Use a project if the tests need a different runtime or setup. Use a tag for a subset within that runtime. | The appropriate service starts before tests and cleanup succeeds. |
| Slow suite | Give slow tests an explicit reason and owner. Filter `!slow` for a quick diagnostic run. | The full CI or scheduled run still exercises the slow tests. |
| Temporary quarantine | Track the flake and keep a job that executes the quarantined tests. | The default gate preserves other coverage, and the quarantined results are visible. |

Run `vitest list` with the same project and filters before editing CI. `vitest --list-tags` prints definitions. It does not prove any test uses a tag. If a tag also configures options, inspect [option conflicts](https://vitest.dev/guide/test-tags#resolving-option-conflicts) before applying several tags to the same case.

Sources: [tag definitions and filters](https://vitest.dev/guide/test-tags), [tags configuration](https://vitest.dev/config/tags), [test filtering](https://vitest.dev/guide/filtering).
