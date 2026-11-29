# Agent Guidelines

PatternBase is a pnpm + Turborepo monorepo: 54 AI-UX pattern components (shapeof.ai patterns), each implemented with identical prop interfaces in three UI libraries (Ant Design, Mantine, shadcn/ui), plus a Next.js docs site. The `@patternbase/*` packages are published (root `publishConfig.access: public`); the private shared configs use the same prefix.

Canonical repo: `https://github.com/design-sparx/pattern-base` (`origin` points at this URL).

## Layout

- `packages/core` (`@patternbase/core`) — framework-agnostic types, hooks, utils. All shared prop interfaces live in `src/types/patterns.ts`. No UI, no framework imports.
- `packages/{antd,mantine,shadcn}` — same 54 patterns in each; must only use the host library's primitives (antd, @mantine/\*, shadcn/ui) and keep prop parity with `core` and each other.
- `packages/bootstrap` (`@patternbase/bootstrap`) — still published but no longer previewed in the docs app.
- `packages/shadcn` (`@patternbase/shadcn`) — shadcn/ui implementations. Primitives vendored in `src/components/ui/`, Tailwind v4 theme in `src/styles.css`, Radix + lucide-react bundled by tsup.
- `packages/{eslint-config,vitest-config}` — private shared configs used by every package.
- `apps/docs` (`@patternbase/docs`) — Next.js 16.3.1 docs site. Public shell on the home route group `(home)`; patterns live under the `(shell)` route group with a live workbench previewing three frameworks: Mantine, Ant Design, shadcn/ui.

## Commands (run from repo root)

- `pnpm build` / `pnpm clean` — turbo-cached. `pnpm clean:all` also removes `node_modules/.cache` and `node_modules/.vite`.
- `pnpm dev` — runs `pnpm clean` first (deletes `.next`/`.turbo`/`.vite` and build outputs to avoid stale-cache bugs like 404 dynamic routes or `@patternbase/shadcn`'s `./styles.css` not resolving), then the persistent turbo task builds `^build` deps; scope with `--filter` (e.g. `pnpm dev --filter=@patternbase/docs` runs just the docs site).
- `pnpm lint` / `pnpm lint:fix` / `pnpm type-check` / `pnpm test` / `pnpm format` / `pnpm format:check`.
- One package: `pnpm test --filter=@patternbase/core`.
- One test file (or watch mode), run from inside that package: `pnpm exec vitest run src/utils/confidence.test.ts` / `pnpm exec vitest --watch`.
- Registry + docs Source data: `cd apps/docs && pnpm generate-registry` (writes `public/r/` and `src/data/registry-sources.ts`). Step-by-step testing (fast checks, smoke test, negative controls, manual install, production docs check): `docs/runbooks/test-the-registry.md`.
- Registry install smoke test (a compile guard of the generated antd/Mantine items, which docs users do not install through the CLI; shadcn/ui is the one advertised CLI path): `pnpm --filter @patternbase/docs generate-registry`, then `node scripts/smoke-test-registry.mjs [--fixture vite-mantine,next-antd,next-shadcn] [--items citation,...]` (default items: `citation,disclosure,follow-up,attachments,color,action-plan,chat-composer,chat-assistant`, one per distinct import shape: core layout, `@mantine/dropzone`, antd icons, shadcn `cn` and `@/components/ui/*` primitives, a block and its pattern dependencies, a screen and its blocks, which the script serves from its own URL and installs explicitly for antd/Mantine; the shadcn CLI version comes from `pnpm-lock.yaml`). It serves `apps/docs/public/r`, copies each app in `fixtures/` to a temp dir, runs `npm ci`, `shadcn add <item urls> -y`, and type-checks. Fixtures are npm projects with their own lockfiles, outside the pnpm workspace, turbo and lint/test globs; keep them sources only (the `next-shadcn` one commits `components.json`, `src/lib/utils.ts`, Tailwind setup and the primitive deps `radix-ui`, `class-variance-authority`, `@tabler/icons-react`, which `shadcn init` would create; upstream style items do not declare all of them). CI runs it in the `registry-install` job after `verify`, plus a negative control (`--poison citation --expect-failure`) proving a leftover `@patternbase/core` import fails it.

## Architecture

**Core package layers:**

- `types/` — shared interfaces (`patterns.ts`, `components.ts`, `common.ts`) used by all framework packages
- `hooks/` — `useAIGeneration`, `useStreamingResponse`, `usePromptHistory`, `useGenerationState`
- `utils/` — `debounce`, `confidence`, `formatPrompt`, `truncateText`

**Component pattern:** each component lives in `/src/components/[name]/` with a `.tsx` implementation and `index.ts` barrel export. All three framework packages implement the same patterns with identical prop interfaces but different UI libraries. Components must use the host UI library's primitives (e.g. `antd` Card, Button, Input; `@mantine/core` components; shadcn/ui) — never raw HTML replacements.

**54 AI UX Patterns** across 5 categories — fully implemented in all three framework packages (`@patternbase/antd`, `@patternbase/mantine`, `@patternbase/shadcn`):

| Category       | Count | Patterns                                                                                                                                                                         |
| -------------- | ----- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Prompt Actions | 13    | open-input, regenerate, expand, transform, inline-action, chained-action, auto-fill, summary, describe, inpainting, madlibs, restructure, restyle                                |
| Wayfinders     | 8     | suggestions, follow-up, templates, gallery, initial-cta, nudges, prompt-details, randomize                                                                                       |
| Tuners         | 10    | parameter-control, model-management, attachments, filters, connectors, modes, preset-styles, prompt-enhancer, saved-styles, voice-and-tone                                       |
| Governors      | 14    | stream-of-thought, citation, variations, cost-estimate, action-plan, synthesis, branches, controls, draft-mode, memory, references, sample-response, shared-vision, verification |
| Trust Builders | 9     | disclosure, caveat, consent, data-ownership, footprints, incognito-mode, watermark, avatar, color                                                                                |

**Docs site pattern preview system (`apps/docs`):** each pattern page (`/patterns/<category>/<pattern>`) renders a live, interactive workbench. Data flow:

1. `src/data/patterns.ts` — metadata (`PatternMeta`) + lookup helpers (`getPatternBySlug()`, `getCategoryById()`, `getPatternsByCategory()`).
2. `src/app/(shell)/patterns/[category]/[pattern]/page.tsx` — dynamic route under the `(shell)` route group, `generateStaticParams()`, renders a TOC-based layout: Overview section, Interactive Demo section (`PreviewSection` wrapping `PreviewPane` + `WorkbenchProvider`), Props section (`PropsTable`), and Docs section (`DocsCard`), plus a sticky `TableOfContents` rail on `xl+`.
3. `src/data/demo-data.ts` — shared demo constants (`demoSuggestions`, `demoParameters`, `demoSteps`, `demoCitations`, `demoVariations`, `demoCostBreakdown`, `demoModels`).
4. `src/lib/preview-catalog/{index,mantine,antd,shadcn}.tsx` — the **preview catalog**: per-framework maps of real components (`mantinePreviewCatalog`, etc.); `index.tsx` builds `previewCatalog: Record<string, PreviewCatalogEntry>` by intersecting the three (a pattern is dropped unless all three frameworks include it).
5. `src/data/registry-sources.ts` — auto-generated by `pnpm generate-registry`: the exact files each registry item installs (implementation + `types.ts`), shown in the pattern page Source tab. Tracked; `scripts/lib/registry-sources.test.ts` fails when stale. It also carries each item's npm `dependencies`. The Install tab is built by `src/lib/install-commands.ts`. shadcn/ui shows the `npx shadcn add` command (`REGISTRY_BASE_URL`, `installCommand`: the single place to change the URL/namespace form). Mantine and Ant Design show NO shadcn command anywhere (ADR-0001 addendum): an `npm install` of exactly the item's dependencies, "copy the Source tab files into `src/components/patternbase/<pattern>/`" and a Copy all files button. Their universal items are still generated and smoke-tested as the data source and a compile guard, but not advertised.
6. `src/components/workbench/workbench.tsx` — retained for reference; the pattern page now composes sections directly: `PreviewSection` (`WorkbenchProvider` + `PreviewPane`) for the live preview, `PropsTable` for props, and `DocsCard` for docs/examples.
7. `src/components/workbench/framework-slots/` — one slot per framework, loaded with `next/dynamic` so only the active framework's chunk mounts; `preloadInactiveSlots()` prefetches the others during idle time.
8. `src/components/workbench/workbench-context.tsx` — framework/tab/viewport state synced to the URL (`?fw=&tab=&vp=` keys) via `src/lib/workbench-params.ts` (`parseWorkbenchParams` / `buildWorkbenchQuery`). Server-renders documented defaults first, applies URL state after hydration (reading search params during render would force a CSR bailout).
9. `src/components/preview/` — presentational helpers: `code-block.tsx`, `install-command.tsx`, `props-table.tsx`, `error-boundary.tsx`, `table-of-contents.tsx`, `docs-card.tsx`.
10. `src/components/workbench/preview-section.tsx` — client wrapper that composes `WorkbenchProvider` + `PreviewPane` for use in the pattern page. Never call `PreviewPane` directly without the provider.
11. `src/components/ui/button-group.tsx` — shadcn `ButtonGroup` primitive for visually grouping related buttons. Use it for icon button clusters like viewport toggles; do NOT use it as a replacement for `ToggleGroup`, which provides single-selection state and accessibility semantics.

## Gotchas

- `apps/docs` has its own `AGENTS.md` with Next.js-specific rules — but it is gitignored (root `.gitignore:20`), so any convention that must reach the repo goes in this root file. The `next dev` server regenerates the `<!-- BEGIN:nextjs-agent-rules -->` block (see `node_modules/next/dist/server/lib/generate-agent-files.js`) warning that the Next 16 APIs differ from training data — don't strip it from diffs, and read the bundled docs in `node_modules/next/dist/docs/`. It also documents two original gotchas: stale Turbopack cache can 404 dynamic pattern routes (`pnpm run clean` fixes it) and the two mandatory CSS imports in `globals.css` (see Build & Config). The root `pnpm dev` script runs `pnpm clean` first, which deletes `.next`, `.turbo`, `.vite`, and build outputs via `scripts/clean-cache.js`; if 404s persist after that, run `pnpm run clean:all` to also purge `node_modules/.cache` and `node_modules/.vite`.
- `apps/docs` has `type-check` (`tsc --noEmit`) and `test` (`vitest run`) scripts, so root `pnpm type-check`/`pnpm test` cover it.
- The app-shell content card already applies `p-4`, so pages under `(shell)/` must NOT add their own `p-4 md:p-6` on top (double padding). `/patterns` (index) and `/patterns/[category]` follow this — the workbench page (`[category]/[pattern]`) still carries the legacy `p-4 md:p-6` wrapper it should eventually drop.
- On Windows, `pnpm exec eslint`/`pnpm exec prettier` fail on paths that contain `(shell)` or `[category]` — the cmd.exe launcher globs/mangles the parens and brackets (`/patterns/[category]/page.tsx was unexpected at this time`). Run them via node directly with a glob that avoids the literal bracket segment: `node ./node_modules/eslint/bin/eslint.js "src/app/(shell)/**/page.tsx"` (from `apps/docs` so the ESLint config finds the right `tsconfig.json`); same trick for prettier. Plain paths (no parens/brackets) work fine via `pnpm exec`.
- Framework deps (react, antd, @mantine/\*) are peerDependencies externalized by tsup. shadcn/ui's Radix and icon deps are bundled by tsup; only `tailwindcss` is an external peer. Never import any framework deps into `@patternbase/core`.
- Docs resolves workspace packages from their `dist` via `next.config.mjs` `transpilePackages`, so run `pnpm build` before working against them in docs.
- Tests live in `packages/core`, `packages/shadcn`, and `apps/docs` (vitest + jsdom). `packages/{antd,mantine}` currently have none. Docs lib tests: `src/lib/{preview-catalog-parity,workbench-params,public-shell}.test.ts`.
- The Source tab data is generated from the registry items, so Source == what `add` installs. Run `pnpm generate-registry` inside `apps/docs` after changing any implementation; the generated `apps/docs/src/data/registry-sources.ts` is tracked and committed.

## Theme System

- The canonical design tokens live in `packages/core/src/theme.ts` as `lightTokens` and `darkTokens`. They are the single source of truth for color, radius, and font tokens.
- Do not redefine the same tokens in multiple places. If a token needs to change, update it in `packages/core/src/theme.ts` first, then propagate.
- shadcn/ui components consume tokens through CSS variables mapped in `packages/shadcn/src/styles.css` via `@theme inline`. The docs app defines the actual values in `apps/docs/src/app/globals.css` (`:root` / `.dark`).
- Mantine previews consume tokens through `getMantineTheme()` in `packages/mantine/src/lib/theme.ts`. The docs app passes these into `MantineProvider`.
- Ant Design previews are intentionally **not** given custom token colors. `apps/docs/src/components/workbench/framework-slots/antd-slot.tsx` only passes the light/dark algorithm to `ConfigProvider`. Custom antd tokens caused a runtime crash (`derivative is not a function`) from antd's internal theme derivation; keep this slot algorithm-only until that path is revisited.
- The antd package targets antd v6. Button `type` was deprecated in v6 in favor of `variant`; the codebase has been migrated to `variant` to avoid deprecation warnings. `@ant-design/icons` is kept on v6 alongside antd v6.

## Build & Config

- tsup builds each package to both CJS and ESM with `.d.ts` declarations.
- TypeScript strict mode via `tsconfig.base.json` (target ES2020, module ESNext, bundler resolution).
- React and framework deps are externalized (peers); Turborepo caches build/lint/type-check; `dev` depends on `^build` and is persistent/uncached.
- `next.config.mjs` uses `transpilePackages` for the three framework packages.
- Docs uses Tailwind v4 (`@tailwindcss/postcss`) with shadcn/ui primitives. `apps/docs/src/app/globals.css` imports BOTH stylesheets — keep both:
  - `@patternbase/shadcn/styles.css` — supplies the `@theme inline` `--color-*` token mappings (made `bg-background`, `border-border`, `text-foreground`, etc. valid utilities) plus `:root`/`.dark` tokens. Dropping it breaks the build with `Cannot apply unknown utility class \`border-border\``.
  - `shadcn/tailwind.css` from the `shadcn` npm package (a direct dependency of `apps/docs`, not just a transitive) — supplies `data-open:`/`data-closed:` variants, accordion keyframes, and scroll-fade/shimmer utilities used by the vendored `apps/docs/src/components/ui/*` primitives. Dropping it breaks import resolution (`Can't resolve 'shadcn/tailwind.css'`).
- Fonts: the `next/font` variable classes (Inter/Manrope/Space Mono) MUST stay on `<html>` in `apps/docs/src/app/layout.tsx`, not `<body>` — `html { @apply font-sans; }` resolves `var(--font-family)` against `<html>`, so body-level variables silently fall back to the default system font.
- `<body>` in `apps/docs/src/app/layout.tsx` uses `suppressHydrationWarning` because browser extensions like Grammarly can mutate attributes before React hydrates. Do not remove it without a concrete reason.
- Pattern previews: the docs app renders live framework previews inside `apps/docs/src/components/workbench/preview-pane.tsx`. Antd previews only receive the light/dark `algorithm` in `ConfigProvider`; custom antd tokens caused a runtime `derivative is not a function` crash, so the antd slot stays algorithm-only until that path is revisited. If you add preview animations, avoid arbitrary Tailwind `animate-[...]` values; the docs Tailwind setup does not reliably parse arbitrary `@keyframes` names in `animate-[]` syntax.
- Public shell (header/nav/footer) lives in `apps/docs/src/components/layout/public-shell/`: `PublicShellLayout` (server component) wraps `<main id="main-content">` in a `min-h-screen` flex column; `PublicHeader` (sticky) → `MainNav` (shadcn NavigationMenu, dropdown lists the five categories with descriptions — no per-category counts in the dropdown) / `MobileNav` (vaul Drawer); its search button (search icon + `KbdGroup` `Ctrl K` hint) opens the site-wide Command-palette search; `PublicFooter` (multi-column). Nav/footer data comes from `apps/docs/src/lib/public-shell.ts` (`getNavCategories()` reads `@/data/patterns` with live counts — keep static text like "54 AI-UX patterns" in sync if counts change). Use the `app-container` utility (defined in `globals.css`) instead of hardcoding `max-w-7xl px-4` to keep header/body/footer edges aligned.
- App shell (patterns) lives in `apps/docs/src/components/layout/app-shell/` (`app-shell-layout.tsx` = `ShellContent`): SharePoint-style floating acrylic cards in a locked viewport frame. `<SidebarProvider className="app-canvas h-svh overflow-hidden">` (a `globals.css` utility = `var(--muted)` + soft `--primary`/`--muted-foreground` radial gradients, giving frosted panes tonal variation to refract — the base must stay on `SidebarProvider`) wraps `<Sidebar collapsible="icon" variant="floating">` and a `SidebarInset` (`id="main-content"`, `bg-transparent gap-2 p-2 md:pl-0`) holding a pinned frosted `Header`, the rounded content card, and `Footer`. The content card is the scroll container (`flex-1 min-h-0 overflow-y-auto`), so the chrome never scrolls — only page content moves. All four surfaces share one recipe — `bg-background supports-[backdrop-filter]:bg-background/60 supports-[backdrop-filter]:backdrop-blur-xl` + `rounded-2xl` + `shadow-sm`; unify on `bg-background`, not `bg-sidebar` (else dark mode shows two base colors), and the floating sidebar's `ring-1` was deliberately removed. `md:pl-0` is what keeps the sidebar↔card gap at 8px, matching the `gap-2` between header/content/footer. Keep `Header` `sticky top-2 z-10` (pinned by the frame; sticky is belt-and-braces). Category nav is `app-shell/sidebar.tsx` (`SidebarNav`).
- Patterns browsing (`apps/docs/src/components/browse/`) is shared by `/patterns` (index) and `/patterns/[category]` (category). `patterns-toolbar.tsx` is the single-row sticky toolbar: a search input (`/` focuses, `Escape` clears) plus an `ToggleGroup` of category pills ("All patterns 54" + the five categories, each with icon + count). `patterns-index.tsx` renders one `CategoryGroup` card per category: header (icon chip, title, description, always-visible `tabular-nums` count badge, "View all →" link) + up to `VISIBLE_ROWS = 3` rows with a three-state expand control (`collapsed` | `preview` | `expanded`, cycled by a header ghost button that swaps `IconChevronDown`/`IconChevronsDown`/`IconChevronUp`) plus the in-card "Show all N patterns"/"Show fewer" trigger. The radix `Collapsible` only wraps the hidden rows (`data-[state=closed]:hidden`, no `collapsible-*` keyframes needed). Cards are `group/card`: on hover the icon chip inverts to solid primary, the title tints, and the View-all arrow nudges — keep that recipe, don't re-add `hide on sm` on the count badge or View-all link. `category-pattern-list.tsx` is the client component behind `/patterns/[category]`: it reuses the same `PatternsToolbar` (pills `router.push` instead of toggling tab state — `All patterns` → `/patterns`, a category → `/patterns/<id>`) plus a `group/card` hero card, live query filtering with highlight via `PatternIndexRow`'s `query` prop, and an `Empty` no-results state.
- Site-wide Command-palette search (`apps/docs/src/components/layout/spotlight-provider.tsx`): shared by the public and app shells via `useSpotlight()` context, opened by the input-styled search trigger in either header (a `Button` with a `bg-input/50` fill + `KbdGroup` `Ctrl K` hint, styled to read as a field — not a ghost button) or via `Ctrl/Cmd+K`. Patterns render in a `CommandDialog` grouped by category (`CommandGroup`) and filtered by name/description/tags; keep prop parity with the `getCategoryIcon()`/`@/data/patterns` lookups used there. Primitives vendored in `apps/docs/src/components/ui/{command,input-group,kbd}.tsx` — the `Command` component is cmdk-backed (`cmdk` is a direct `apps/docs` dependency; install it explicitly when re-adding).
- Page-scoped components for a route belong in a private `_components/` folder colocated with the route, e.g. all home page sections live in `apps/docs/src/app/(home)/_components/` (route groups are non-routable and Next excludes `_*` folders from routing). Shared route-level prop types go in a `home-props.ts` next to them; `page.tsx` imports them relatively (`./_components/...`). Don't create `src/components/<page>/` families.
- `apps/docs/src/components/ui/card.tsx` supports `size` ("default" | "sm") and `variant` ("default" | "solid" | "interactive"). `solid` = `border-border bg-background`; `interactive` adds `transition-colors hover:border-primary`. Prefer these variants over hand-written card chrome classes; keep only usage-specific classes (`h-full`, `p-5`, `group`, ...) inline. All section wrappers in pattern pages and preview components should use `Card` + `CardHeader`/`CardContent` — never raw `<div>` with card-chrome utility classes.
- The home page (`apps/docs/src/app/(home)/page.tsx`) is the copy-paste pitch: no npm-install terminal, no "Browse by intent" section, no newsletter. Static copy derives from `patterns.length` (announcement text, stats, "View all N"); text marketing claims (frameworks, counts, MIT, links) must stay truthful. Hero layout: two-column grid — left column has `HomeAnnouncement` (a whole-pill `<Link href="/patterns">`, no dismiss button) above the H1 and two `rounded-full` CTA buttons; right column is the presentational `PromptComposerMock`. The long description paragraph lives in the `#about` section (`OriginManifesto`), not the hero.
- commitlint enforces conventional commits; husky + lint-staged run linting on pre-commit.

## Style & conventions

- Named exports only; component files `PascalCase`, hooks/utils `camelCase`; 2-space indent.
- Import order is lint-enforced (simple-import-sort): `node:` → externals → `@patternbase/*` → relative → CSS.
- Prettier: semicolons, double quotes, trailing commas. Don't hand-format against lint/prettier output.
- Strict TS (`noUnusedLocals`, `noUnusedParameters`, `noUncheckedIndexedAccess`); typecheck must pass.
- All component props are typed via interfaces from `@patternbase/core`; framework packages maintain prop parity (same props, different UI).
- Border radius: always use the `--radius` token-scale utilities (`rounded-xs`–`rounded-4xl`, `rounded-full`) — never arbitrary `rounded-[…]` hardcodes. The one kept exception is `rounded-[inherit]` (radix overlay blades / scroll-area scrollbars that must inherit a parent surface's radius).

## Adding a pattern

1. `packages/core/src/types/patterns.ts` — prop interfaces; export from `packages/core/src/index.ts`.
2. `packages/{antd,mantine,shadcn}/src/components/<name>/` — implementation + `index.ts` barrel (in shadcn, add any needed primitives to `src/components/ui/` first), then re-export from each package `src/index.ts`.
3. Registry: nothing to add. `apps/docs/scripts/lib/registry.ts` derives one `<pattern>-<ui library>` item per pattern in `data/patterns.ts` x {shadcn, antd, mantine}, and generation (and `preview-catalog-parity.test.ts`) fails naming any missing implementation. shadcn patterns must import `cn` from `@/lib/utils` and only primitives/variants that exist upstream in shadcn/ui. Mantine Dropzone items (attachments) need `@mantine/dropzone/styles.css` in the host app.
4. Docs app: metadata in `apps/docs/src/data/patterns.ts`; demo data in `data/demo-data.ts`; preview catalog entry in each of `src/lib/preview-catalog/{mantine,antd,shadcn}.tsx` (the pattern is dropped from docs unless all three include it); explanation in `data/pattern-explanations.ts`; prop table in `data/props-data.ts`. Install/Source tabs are generated (run `pnpm generate-registry`).

## Adding a block or screen

Blocks and screens are defined in `GLOSSARY.md` and ADR-0003. A block is a presentational, controlled composition of 2 to 5 patterns (e.g. `chat-composer`); a screen is a whole AI interface built from blocks. Both install as `<slug>-<ui library>`, like patterns. Follow "Adding a pattern", with these differences:

1. **Core types:** `packages/core/src/types/patterns.ts` has the props interface (in its "Blocks" section); export it from core. It is sliced into each item's `types.ts`.
2. **Three implementations:** `packages/{antd,mantine,shadcn}/src/components/blocks/<slug>/` (screens: `screens/<slug>/`) with `<slug>.tsx` + `index.ts`, re-exported from each package `src/index.ts`. Import each pattern relatively as `../../<pattern>/<pattern>`: the installed layout is `components/patternbase/blocks/<slug>/` beside `components/patternbase/<pattern>/`. A variant part counts as its pattern. Blocks take data as props and call back on actions, with no AI SDK or network code.
3. **Data module entry:** declare the item in `apps/docs/src/data/blocks.ts` (block: slug, name, job, use case, ordered patterns with a role each; screen: slug, name, use case, blocks used).
4. **Preview catalog:** an entry keyed by the slug in each `src/lib/preview-catalog/*.tsx`, with demo data in `data/demo-data.ts` or next to the entry (the item is dropped from docs unless all three include it).
5. **Props data:** a props table in `data/props-data.ts`, keyed by the slug. Block pages show it as "Props".
6. **Changelog:** the "Updates" section on the item's page reads `data/item-changelog.ts` (see "Item changelog"). Add an entry when the item's own files change, not when a pattern it uses changes. No entry shows "No changes since release".
7. **Registry:** run `pnpm generate-registry` (commit `src/data/registry-sources.ts` only if it changes).
8. **Gates:** generation fails on a missing implementation or metadata, on a slug shared by a pattern, block or screen, and when a block's declared patterns differ from its imports in any UI library. Add a shadcn render test next to the item.
9. **Chat blocks:** if the item has callbacks a chat app wires to a model, mention it in the AI SDK guide at `apps/docs/src/app/(shell)/blocks/guides/ai-sdk/page.tsx` (documentation only, no installed code). Block pages link to it.

Block pages (`/blocks/<slug>`) render Updates, Props, "Used in screens" and the guide link from the data above. Screen pages (`/screens/<slug>`) render the same plus "Blocks used" and the full pattern list, and `/screens` lists them by use case. Reuse `ItemUpdates` (`components/preview/item-updates.tsx`, takes any item slug and its `kind`) and `PropsTable` rather than copying them.

Screens import blocks as `../../blocks/<block>/<block>` and nothing from `patterns/` directly: the declared `blocks` must equal those imports, and the registry fails on a screen that imports a pattern. A screen is one component that fills its container (`h-full`/`100%`), is responsive to its own width (container queries in shadcn, a width hook in Mantine and Ant Design, never the viewport) and has no routing.

## Variant parts

Decision: `docs/adr/0002-keep-variant-prop-export-parts.md`. A pattern whose Variants render a separate tree is "split": each structural Variant is also a named export (a part), and the main component is a thin switch on `variant`. Style-only Variants (a ternary swapping a class or prop) stay unsplit.

- **Naming rule:** `<Pattern><Variant>` in PascalCase, e.g. `DisclosureBanner`. Part props are `Omit<<Pattern>Props, "variant">`, declared in the file; add nothing to `@patternbase/core`.
- **State rule:** each part owns the state it uses so it works when copied alone. Logic shared by several parts goes in an unexported hook in the same file; the switch holds no state for the parts.
- **Export-parity rule:** antd, Mantine and shadcn export identical part names from the implementation file, the pattern's `index.ts` and the package `src/index.ts`. Register every split pattern in `SPLIT_PATTERNS` in `apps/docs/src/lib/variant-parts-parity.test.ts`; the test fails on any missing or extra part.
- **Equivalence test (shadcn):** in the pattern's component test call `describeVariantParts` from `packages/shadcn/src/test/variant-parts.tsx` (see `disclosure.test.tsx`); it asserts `<Pattern variant="x" />` and `<PatternX />` render identical DOM.
- **Unsplit list:** patterns with style-only Variants are recorded in `UNSPLIT_STYLE_ONLY_PATTERNS` in the same test, so nobody splits them by mistake. A completeness test fails when a shadcn pattern exports parts but is missing from `SPLIT_PATTERNS`.
- Add a changelog entry naming the new parts and run `pnpm generate-registry`.

## Item changelog

The "Updates" section on each pattern page lists recent changes from one maintained source, `apps/docs/src/data/item-changelog.ts` (keyed by item slug: a pattern id today, a block or screen slug once those pages use it; newest first). It is not derived from git history: commits carry no per-item scope and Netlify shallow clones can truncate history. Items without entries show "No changes since release".

- **When:** add an entry in the same PR whenever you change the installed files of an item (`packages/*/src/components/<slug>/`) in a way a user who already installed it would want to pull in (bug fix, behaviour or prop change, new dependency). Skip pure refactors and docs-only changes.
- **How:** prepend `{ version, date, summary, uiLibraries }` to that item's list. `version` is `"unreleased"` until the release that ships it, then replace it with the version heading from `CHANGELOG.md` (e.g. `"0.4.0"`) when you cut the release. `date` is `YYYY-MM-DD`; `uiLibraries` are the UI libraries whose files changed.
- `item-changelog.test.ts` fails on slugs that are not a pattern, block or screen, malformed or unsorted entries, and versions missing from `CHANGELOG.md`.
- The shadcn/ui update commands (`add <item> --diff` to review, `--overwrite` to apply) come from `updateCommands()` in `apps/docs/src/lib/install-commands.ts`, so they follow any change of the install command form. Mantine and Ant Design users get no CLI: the Updates section tells them to read Recent changes, compare the Source tab with their copy and re-copy changed files, so write summaries that say what changed in the files.

## Plans

Implementation plans live in `docs/superpowers/plans/` as dated Markdown files.

## Commits & verification

- Conventional commits (commitlint): header ≤100 chars, subject lowercase (`fix: ...`), types `feat|fix|docs|style|refactor|perf|test|build|ci|chore|revert`.
- Pre-commit runs lint-staged prettier on staged files, then a full `pnpm lint` — keep commits small.
- Before a PR at minimum: `pnpm run lint` and `pnpm run type-check`, plus `pnpm build` for docs/runtime verification.
- Claude Code loads `CLAUDE.md`, which redirects to this file — keep this file (`AGENTS.md`) as the single source of truth.

## Agent skills

### Issue tracker

Issues and specs live in GitHub Issues (`design-sparx/pattern-base`), managed with the `gh` CLI. See `docs/agents/issue-tracker.md`.

### Domain docs

Single-context: one `GLOSSARY.md` and `docs/adr/` at the repo root. See `docs/agents/domain.md`.
