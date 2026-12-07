# CHANGELOG

## 2.7.1

### Patch Changes

- [#235](https://github.com/transi-store/transi-store/pull/235) [`4581672`](https://github.com/transi-store/transi-store/commit/4581672a73cb5413a57520ad07f46e234cc1d117) Thanks [@Nickinthebox](https://github.com/Nickinthebox)! - Upgrade `simple-git` to 4.1, which fixes CVE-2026-102828 in `simple-git` and CVE-2026-102829 in its argument parser.

## 2.7.0

### Minor Changes

- [#232](https://github.com/transi-store/transi-store/pull/232) [`254aca1`](https://github.com/transi-store/transi-store/commit/254aca11e778c0dc7cecaddb7ed59c61999f777b) Thanks [@jdeniau](https://github.com/jdeniau)! - Add the `--into` option to `merge` and `branch:merge`, to merge a branch into another branch instead of main: its keys and pending deletions move to that branch, and reach main when that branch is merged. Merging the translation branch of a pull request into the translation branch of its base keeps the keys of stacked pull requests from being lost. An empty `--into`, `main` or `master` merges into main.

  The merge commands now require a transi-store server that returns `into` in the merge response.

## 2.6.0

### Minor Changes

- [#228](https://github.com/transi-store/transi-store/pull/228) [`337849a`](https://github.com/transi-store/transi-store/commit/337849ab51fc6ad8b503e8347d7341de0ccacee6) Thanks [@jdeniau](https://github.com/jdeniau)! - Add the `overwrite-branch` import strategy, now the default of `upload` and `upload:config`: on a branch, the translations of the keys created on that branch are updated with the uploaded files, so a wording changed while working on a branch is no longer ignored. Existing translations of main keys are still kept, so a branch never changes main before it is merged. Without a branch, `overwrite-branch` behaves like `skip`. A translation of a branch key edited in the web app is overwritten by the next upload of its file, unless the file was downloaded again. Pass `--strategy skip` to keep the previous behavior.

  This strategy requires a transi-store server that supports it: with an older server, `upload` and `upload:config` fail unless you pass `--strategy skip`.

## 2.5.0

### Minor Changes

- [#225](https://github.com/transi-store/transi-store/pull/225) [`99d208d`](https://github.com/transi-store/transi-store/commit/99d208d55b25b9ea724c953cdd5e6d8222215989) Thanks [@jdeniau](https://github.com/jdeniau)! - `upload:config` now stages for deletion the keys removed on a branch. On a branch, the default language files are compared with their version at the git merge-base with `main`/`master`, and the removed keys are marked "to delete" on the transi-store branch. Keys previously uploaded to the branch and since removed from the file are deleted from the branch (keys created from the UI are kept). This requires the default branch (`main`/`master`) to be available in the git repository.

### Patch Changes

- [#225](https://github.com/transi-store/transi-store/pull/225) [`e1d052a`](https://github.com/transi-store/transi-store/commit/e1d052aa249ab7f5fd409890a3b8a1a6f7618deb) Thanks [@jdeniau](https://github.com/jdeniau)! - `upload:config` now skips Markdown/MDX documents on a branch instead of failing: documents can only be uploaded to the main project.

## 2.4.1

### Patch Changes

- [#221](https://github.com/transi-store/transi-store/pull/221) [`43c5138`](https://github.com/transi-store/transi-store/commit/43c5138f0147dace9df9f589d1312873d9b76de7) Thanks [@copilot-swe-agent](https://github.com/apps/copilot-swe-agent)! - Skip missing translation branches during CLI merge.

## 2.4.0

### Minor Changes

- [#199](https://github.com/transi-store/transi-store/pull/199) and [#196](https://github.com/transi-store/transi-store/pull/196) [`2b8926d`](https://github.com/transi-store/transi-store/commit/2b8926ddd4cc01615830dba400b846c49b2ea6b9) Thanks [@jdeniau](https://github.com/jdeniau)! - Add `merge` command to merge a project branch into main from the CLI. The command targets the new `POST /api/orgs/:orgSlug/projects/:projectSlug/branches/:branchSlug/merge` endpoint. `--branch` is required (no git auto-detection).

## 2.3.0

### Minor Changes

- [#179](https://github.com/transi-store/transi-store/pull/179) [`8cbb1fa`](https://github.com/transi-store/transi-store/commit/8cbb1fa1a8d0f4fb47af5d0041039daca5da628a) Thanks [@jdeniau](https://github.com/jdeniau)! - Allow downloading of .md and .mdx files

## 2.2.1

### Patch Changes

- [#167](https://github.com/transi-store/transi-store/pull/167) [`f55bd99`](https://github.com/transi-store/transi-store/commit/f55bd99c5494af88a7d0f8a0fb1155d832182fd3) Thanks [@jdeniau](https://github.com/jdeniau)! - Handle 404 responses when a locale has no translations without returning an error code

## 2.2.0

### Minor Changes

- [#150](https://github.com/transi-store/transi-store/pull/150) [`b9745bc`](https://github.com/transi-store/transi-store/commit/b9745bc8d60275ce377c6700a4e1f3ab57c4202d) Thanks [@jdeniau](https://github.com/jdeniau)! - Fix colors and better filepath display

## 2.1.0

### Minor Changes

- [#148](https://github.com/transi-store/transi-store/pull/148) [`397d433`](https://github.com/transi-store/transi-store/commit/397d433b177db9e136ad2a760f445030b99d88af) Thanks [@jdeniau](https://github.com/jdeniau)! - Handle master/main branch differently : on upload, push all keys

## 2.0.0

### Major Changes

- [`d170fd5`](https://github.com/transi-store/transi-store/commit/d170fd59239c7bc62045cddf233f53488ec4d35b) Thanks [@jdeniau](https://github.com/jdeniau)! - Handle multiple files per project

  CLI config drops output, format, langs; the CLI fetches project metadata, iterates files × languages, and logs the file name alongside project/locale. Direct download/upload drop --output/--format and gain --file <id> for multi-file projects.

### Upgrading

Just remove the `output`, `format` and `languages` options from your CLI config file. Be sure to update your project configuration in the Transi Store dashboard though to have the same languages and file paths.

```diff
  {
    "$schema": "https://unpkg.com/@transi-store/cli/schema.json",
    "org": "transi-store",
    "projects": [
      {
        "project": "website",
-       "langs": ["en", "fr", "es", "de"],
-       "format": "json",
-       "output": "apps/website/app/locales/<lang>/translation.json"
      }
    ]
  }
```

Example in the transi-store repository migration: https://github.com/transi-store/transi-store/commit/db38bf2b60b6475f56af0ad0a346444a3c2ab973#diff-13a08b445488fcd0c1005324ddd43e08dd3147a7a9bd82938721bb66aec7d0c9

## 1.9.0

### Minor Changes

- [#116](https://github.com/transi-store/transi-store/pull/116) [`e5d9103`](https://github.com/transi-store/transi-store/commit/e5d9103108309014fb32d8e5fc8248557bdd4a3b) Thanks [@copilot-swe-agent](https://github.com/apps/copilot-swe-agent)!

### Added

- Support for YAML, CSV, PO, INI, and PHP translation formats in `download` and `upload` commands.

### Fixed

- Fix export for non-JSON formats: raw server response is now written directly instead of being re-serialized through `JSON.stringify`.

## 1.8.4

### Patch Changes

- Test new release script

## 1.8.3

### Patch Changes

- Change release script

## 1.8.2

### Patch Changes

- Fix release script

## 1.8.1

### Patch Changes

- Fix cli repository url in package.json

## 1.8.0

### Minor Changes

- [#130](https://github.com/transi-store/transi-store/pull/130) [`72eaf59`](https://github.com/transi-store/transi-store/commit/72eaf59deb19d936eaeff85c3be99e9fc0a6b2e9) Thanks [@jdeniau](https://github.com/jdeniau)! - Use changesets to release packages

## Unreleased

## 1.7.0

### Added

- `download`, `download:config`, `upload:config` commands now automatically detect and use the current git branch when `--branch` is not explicitly provided. If you are on a feature branch, translations will be fetched for that branch without any extra flags.

### Fixed

- Git optimization for `upload:config` now always compares the full branch against the default branch (main/master). Previously, the optimization only worked on feature branches with full git history available. Now it also fetches `origin/main` when not locally available (e.g. CI shallow clones).
- fix: skip empty string translations during import [#111](https://github.com/transi-store/transi-store/pull/111)

## 1.6.0

### Changed

- improve download command output [#109](https://github.com/transi-store/transi-store/pull/109)

## 1.5.2

### Fixed

- Limit http calls with cli #108

## 1.5.1

### Fixed

Fix broken link on common package.

## 1.5.0

### Added

- Accept `--branch=@all` in CLI to download translations from all branches.

## 1.4.0

### Added

- Skip unchanged files in `upload:config` when running on a git feature branch (compares to main branch).

## 1.3.0

### Added

- Added `upload:config` command to CLI to upload translations based on a config file.
- Added `--branch` option to CLI in "download:config" mode.

## 1.2.0

### Added

- Added `--branch` option to CLI to specify branch slug for fetching translations. ([#72](https://github.com/transi-store/transi-store/pull/72))
