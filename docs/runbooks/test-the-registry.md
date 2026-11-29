# Runbook: test the registry

How to check that PatternBase patterns install and work for a real developer. Terms (registry, registry item, preview catalog, UI library) are defined in `GLOSSARY.md`; the design is in `docs/adr/0001-distribute-via-shadcn-registry.md`.

The registry is generated from `packages/{shadcn,antd,mantine}` into `apps/docs/public/r/` (gitignored). One item per implementation, named `<slug>-<ui library>` for patterns, blocks and screens, so the count is (patterns + blocks + screens) x 3 UI libraries.

## 0. Prerequisites

- Node 22+ and pnpm (version from the root `packageManager`).
- `pnpm install --frozen-lockfile` at the repo root.
- Build the workspace packages once, or docs tests and type-check fail with "Failed to resolve entry for package":

  ```sh
  pnpm exec turbo build --filter=@patternbase/docs^...
  ```

- Free disk: the smoke test installs three small apps, one at a time (about 600 MB peak). Free 2 GB or more.
- Run heavy commands one at a time, never in parallel (lint, type-check, tests, builds, installs).

## 1. Fast checks (about 1 minute)

Generator and docs tests, then type-check:

```sh
pnpm --filter @patternbase/docs test
pnpm --filter @patternbase/docs type-check
```

What these cover:

- every pattern, block and screen yields exactly three items named `<slug>-<ui library>`
- shadcn block items list exactly their pattern items in `registryDependencies` (screens list their blocks), and a block's declared patterns equal what it imports in every UI library
- every item has a `types.ts`, and no generated file imports `@patternbase/*`
- every relative import resolves inside the item
- antd and Mantine items are universal items: all files `registry:file`, target `~/src/components/patternbase/<pattern>/` (blocks: `.../blocks/<slug>/`, screens: `.../screens/<slug>/`), `"use client"`, no bare shadcn names in `registryDependencies`
- shadcn items declare their primitives and npm dependencies
- parity: implementations, registry items and preview catalog entries all match the pattern metadata
- Source tab data (`src/data/registry-sources.ts`) equals the registry item files
- install commands for every pattern and UI library; the changelog data is well formed

## 2. Generate the registry

```sh
pnpm --filter @patternbase/docs generate-registry
```

Expect `apps/docs/public/r/registry.json` plus one `<item>.json` file per item, and `src/data/registry-sources.ts` unchanged (`git status` clean). If `registry-sources.ts` shows as modified, regenerate and commit it, since the Source tab reads it. A diff of only line endings is noise: `git checkout -- apps/docs/src/data/registry-sources.ts`.

Generation builds into `public/.r-next` and swaps it over `public/r` only on success, so a failed run leaves the previous output.

## 3. Install smoke test (the end-to-end seam)

For shadcn/ui this is the real user path. For antd and Mantine it is a compile guard: the docs never advertise the shadcn CLI to those users (they install the npm packages and copy the Source tab files, see ADR-0001 addendum), but the universal items it installs are the single source of the Source tab files and dependencies, so they must still install and type-check.

Serves `public/r` locally and, for each fixture app in `fixtures/`, copies it to a temp dir, runs `npm ci`, runs `shadcn add <item urls> -y` as a user would, checks the files landed in `src/components/patternbase/<pattern>/`, then type-checks.

```sh
node scripts/smoke-test-registry.mjs                      # all three fixtures, default items
node scripts/smoke-test-registry.mjs --fixture vite-mantine
node scripts/smoke-test-registry.mjs --items citation,color --fixture next-shadcn
node scripts/smoke-test-registry.mjs --keep               # keep temp apps to inspect
```

| Fixture                 | UI library                                    | Item suffix |
| ----------------------- | --------------------------------------------- | ----------- |
| `fixtures/vite-mantine` | Mantine, no Tailwind, no `components.json`    | `-mantine`  |
| `fixtures/next-antd`    | Ant Design, no Tailwind, no `components.json` | `-antd`     |
| `fixtures/next-shadcn`  | shadcn, committed `components.json`           | `-shadcn`   |

Default items are chosen to cover every import shape: `citation`, `disclosure`, `follow-up`, `attachments` (Mantine dropzone, antd icons), `color` (`cn` via `@/lib/utils`), `action-plan` (icon libraries), `chat-composer` (a block: its pattern items install with it), `chat-assistant` (a screen: its block items, and their patterns, install with it). The script uses the shadcn CLI version resolved in `pnpm-lock.yaml`.

Pass criteria: every fixture prints success and the process exits 0. CI runs the same script in the `registry-install` job (after `verify`).

### Negative controls (the test must be able to fail)

Broken item caught: serves `citation` with a leftover `@patternbase/core` import and passes only if type-check fails on it.

```sh
node scripts/smoke-test-registry.mjs --fixture vite-mantine --items citation --poison citation --expect-failure
```

Without `--expect-failure` the same run must exit 1 with `TS2307: Cannot find module '@patternbase/core'`.

Parity gate: temporarily rename one implementation (for example `packages/mantine/src/components/citation/citation.tsx`) and run:

```sh
pnpm --filter @patternbase/docs generate-registry
```

It must exit non-zero with `Missing implementation: mantine/citation (expected ...)`, naming the gap. Restore the file afterwards (`git checkout -- packages`).

## 4. Manual install into your own app

Use this to see exactly what a developer sees, or to test a pattern outside the sample set. shadcn/ui users really install this way. For antd and Mantine it exercises the guard path only; the advertised path for them is the Install tab (npm install plus copying the Source tab files), so also try that once in a scratch app.

1. Serve `apps/docs/public/r` on any free port with a static server, for example:

   ```sh
   npx http-server apps/docs/public/r -p 4700 --cors
   ```

   The folder is the web root, so items are at `http://localhost:4700/<item>.json`.

2. In a scratch app **outside this repo**, install an item by URL:

   ```sh
   npx shadcn@latest add http://localhost:4700/citation-mantine.json -y
   ```

3. Check:
   - Files land in `src/components/patternbase/<pattern>/` (a block lands in `src/components/patternbase/blocks/<slug>/` and its patterns beside it) (`<pattern>.tsx` and `types.ts`). Apps with no `src/` folder get one; the docs tell users they can move the folder.
   - npm dependencies are added to `package.json` and installed (`antd`, `@mantine/core`, icon sets and so on).
   - The app type-checks and renders the pattern. Mantine needs the usual `MantineProvider` and `@mantine/core/styles.css`; attachments also needs `@mantine/dropzone/styles.css`.
   - The folder keeps working after you move it.
   - No file imports `@patternbase/*`.
4. Shadcn apps need `components.json` (run `shadcn init` first). Primitives such as button, card and badge are installed from upstream shadcn.

Do not use bare shadcn names in antd or Mantine items; without `components.json` they install broken code.

## 5. Docs site check (production build)

```sh
pnpm --filter @patternbase/docs build
pnpm --filter @patternbase/docs start
```

Always test a production build, not `dev`. Open a pattern page, for example `/patterns/<category>/citation`, and check:

- The Install tab: shadcn/ui shows the `npx shadcn add` command. Mantine and Ant Design show an `npm install` of exactly the item's dependencies and the copy-the-files steps (into `src/components/patternbase/<pattern>/`) with a Copy all files button, and the word "shadcn" appears nowhere. The Copy buttons work (try over plain `http` too: it should fall back or show "Copy failed", never throw).
- The Source tab shows the implementation and `types.ts`, matching what the registry item contains, with no `@patternbase/` import anywhere on the page.
- The Updates section shows `--diff` (review) and `--overwrite` (apply) for shadcn/ui only; Mantine and Ant Design show copy-and-compare guidance. The changelog (or "No changes since release") shows for all.
- The old `?tab=code` links open the Source tab.
- Repeat on a block page, `/blocks/chat-composer`: the Install tab for Mantine and Ant Design also tells users to install each listed pattern; Updates, Props and the AI SDK guide link are present and in the table of contents; `/blocks/guides/ai-sdk` loads. Its "Used in screens" section links to `/screens/chat-assistant`.
- Repeat on a screen page, `/screens/chat-assistant`: the preview fills its frame at desktop, tablet and mobile widths (conversation list beside the thread when wide, above it when narrow); the Install tab for Mantine and Ant Design tells users to install each block first; "Blocks used", the pattern list, Updates, Props and the AI SDK guide link are present. `/screens` lists it, and Screens shows in the sidebar, the header and Ctrl K.
- No page, including about, privacy and the preview pane, mentions npm packages or `@patternbase/*`.

Stop the server when done.

## 6. After deploy

Once the Netlify site is live:

```sh
curl -sI https://pattern-base.netlify.app/r/registry.json
curl -sI https://pattern-base.netlify.app/r/citation-shadcn.json
```

Both must return 200 with JSON. Then run a real install against production from a scratch app:

```sh
npx shadcn@latest add https://pattern-base.netlify.app/r/citation-mantine.json
```

The URLs under `/r/` are permanent. Do not rename items or move the path.

## Troubleshooting

| Symptom                                                                        | Cause and fix                                                                                                                                     |
| ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| "Failed to resolve entry for package @patternbase/..." in docs tests           | Workspace packages not built. Run the turbo build in section 0.                                                                                   |
| `ENOSPC` during an install                                                     | Disk full. Free space, delete temp apps (`--keep` leaves them behind).                                                                            |
| Port already in use                                                            | Pass `--port <n>` to the smoke test or pick another port for the static server.                                                                   |
| shadcn item installs files at the project root                                 | The item has no explicit `target`, or the app has no `components.json`. Check the item JSON.                                                      |
| Docs `eslint` or `prettier` fail on `(shell)` or `[category]` paths on Windows | Run `node ./node_modules/eslint/bin/eslint.js "<glob>"` instead of `pnpm exec eslint`.                                                            |
| `pnpm release:dry`                                                             | Do not run it casually. It bumps the root `package.json` version. If you must, use `--ci --no-git.requireUpstream` and revert the version change. |
