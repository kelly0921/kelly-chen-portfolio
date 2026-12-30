# Workspace notes for Claude and Codex

Detailed context behind the short [AGENTS.md](../../AGENTS.md). This repository is
public: keep business, patent, contact and credential details out of this file.

## Migration plan (2026-12-29, America/Chicago)

Goal: let either assistant continue this portfolio from a fresh clone, with no change
to the site, its dependencies or its hosting.

1. Record this plan, the research and the source map before any other edit.
2. Add a short `AGENTS.md`, and a `CLAUDE.md` that only imports it.
3. Add `scripts/agent-setup.sh` and `scripts/agent-check.sh`, using the existing npm
   lockfile, tests and build script, with no credentials.
4. Run setup, tests, build and a local serving check from a clean clone and record results.
5. Open one PR against `main` for operator review. Do not merge.

Out of scope: application, manifest, lockfile, Vite config, hosting or runtime changes,
upgrades, and reconciling backup branches.

### Research

| Source | What it decides here |
| --- | --- |
| [Claude Code best practices](https://code.claude.com/docs/en/best-practices) | Keep instructions short and give the assistant a check to run. |
| [AGENTS.md discussion](https://github.com/anthropics/claude-code/issues/995) | Community basis for one shared instruction file (read by the operator, not re-read in this session). |
| [npm ci](https://docs.npmjs.com/cli/v11/commands/npm-ci/) | Frozen install: fails on lockfile drift, replaces `node_modules`, never writes package files. |
| [Vite static deploy](https://vite.dev/guide/static-deploy) | `vite preview` serves the production build locally and is not a production server. |
| [Cloudflare Pages build image](https://developers.cloudflare.com/pages/configuration/build-image/) | Hosting picks its Node version from root version files, so no root runtime pin is added. |
| [Cloudflare Pages GitHub integration](https://developers.cloudflare.com/pages/configuration/git-integration/github-integration/) | A `[CF-Pages-Skip]` commit prefix skips the deployment for that push. |

## Source and branch map (read 2026-12-29)

| Ref | Commit | Meaning |
| --- | --- | --- |
| `main` | `e536488265c753dd7fe296e5ebb3417b55f93eb6` | Latest site source (2026-12-26), base of this migration. |
| `backup/ai-workspace-2026-12-29` | `e536488265c753dd7fe296e5ebb3417b55f93eb6` | Preservation ref, identical to `main` when read. |
| `backup/local-2026-11-23` | `57b6a639e285f50d00450f735c8ca738c215b0e6` | Dated snapshot: 1 commit not on `main`, and 4 commits behind it. |

`main` is the newer site: its four extra commits (2026-12-04 to 2026-12-26) replaced the
homepage and editorial pages after the snapshot. The snapshot commit changes 199 files:

- `src/main.jsx`, `src/portfolioData.js` and `src/styles.css`: an earlier version of the
  site. All three conflict with `main` in a trial merge.
- 9 images under `public/assets/` that are not on `main`.
- Working documents, generated files under `output/`, and two conference kit build scripts
  that are not on `main`.

It stays unreconciled on purpose. Do not merge it. If a file from it is wanted, review
that one file for public suitability and copy it over in its own PR.

Open follow-up: the operator is handling one unresolved question about this branch
separately. Until it is closed, do not delete or rewrite the branch.

## Hosting facts

- Cloudflare Pages is connected to this repository. Its check succeeded on `main`, and the
  November backup branch received its own public preview URL, so any branch push can
  publish a preview.
- Commits in this migration start with `[CF-Pages-Skip]`. Merging without that prefix is
  expected to rebuild production. The built output is the same, as recorded below.
- `wrangler.toml` sets the Pages output to `dist/client`. The README still says `dist`, and
  it lists `docs/shared-tools-and-services.md`, which is not on `main`. Both are left
  for a later documentation fix.
- The build also copies `worker/index.js` to `dist/server/`, outside the Pages output. The
  tests cover that worker, but whether anything still hosts it was not checked.
- The Pages dashboard (build command, Node version, variables) was not inspected.

## Verified results

Linux cloud container, Node 22.24.0, npm 10.9.9, 2026-12-29 (2026-12-30 UTC):

| Command | Result |
| --- | --- |
| `bash scripts/agent-setup.sh` | Passed in a clean clone, lockfile unchanged. |
| `bash scripts/agent-check.sh` | Passed in a clean clone: 35 tests, build, home page and 117 local files served. |
| Same check with a deliberately broken image path (then reverted) | Failed as intended; `npm test` alone did not notice. |
| `diff -r` of `dist/` built from `main` and from this branch | Identical. |
| `npm run dev` | Home page returned 200 on localhost. |
| One-off headless Chromium pass, all 15 hash routes at 1280 and 390 px wide | Rendered with no console or page errors. Not part of the check script. |

The check finds literal `/assets`, `/fonts` and `/lanterns` paths. It does not see paths
assembled at runtime, such as the small project previews.

Not verified: Windows, Safari or Firefox, animation quality, external links, linked forms,
the optional `VITE_*` settings in `.env.example`, and the live site.

## Continue from here

1. `git fetch origin`, then branch from current `main`. Confirm nobody else is writing to
   the branch you pick.
2. Run `bash scripts/agent-setup.sh`, then `bash scripts/agent-check.sh`.
3. Remaining work is mostly project copy and case studies. Read the matching file in
   `docs/` first, then edit the content files. Preview with `npm run dev`.
4. Run the check again, look at the changed pages, and open a PR against `main`.
5. Update this file only when a branch, check or hosting fact changes.
