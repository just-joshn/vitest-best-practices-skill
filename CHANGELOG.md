# Changelog

## 3.0.0

### Changed

- Reorganized the skill around tasks such as writing tests, debugging failures, and migrating from Jest. `SKILL.md` now routes each task to the relevant guide.
- Replaced bundled copies of the Vitest docs with focused guides and an [official documentation index](vitest-best-practices/references/api/official-docs.md) generated from Vitest 5.1.2. Replace the entire installed skill directory when upgrading so `SKILL.md` and its reference paths stay in sync.

### Added

- Added runnable TypeScript examples for Node, Chromium Browser Mode, and benchmarks. The [contributor guide](AUTHORING.md#run-validation) shows how to validate the examples and links.
- Added guidance for ARIA snapshots and screenshot tolerances.
- Added weekly and on-demand validation. After a pull request merges to `main` and passes validation, the release workflow publishes to npm, verifies the tarball, and creates a GitHub Release for the same commit.

### Fixed

- Corrected the examples for conditional mock fallbacks and the instructions for clearing cached consumers after a module mock.
- Corrected the default browser project names in the filtering guide. The sharding guide now shows where to pass `--coverage` to include coverage in the merged report.
- Fixed the validator so examples from different guides cannot overwrite each other and errors in `SKILL.md` point to the correct line.
