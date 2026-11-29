# PatternBase

**AI UX patterns you can copy-paste today.** 54 working React implementations of the [shapeof.ai](https://www.shapeof.ai) patterns, built for shadcn/ui first, with Mantine and Ant Design versions that share the same props.

[![CI](https://github.com/design-sparx/pattern-base/actions/workflows/ci.yml/badge.svg)](https://github.com/design-sparx/pattern-base/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/github/license/design-sparx/pattern-base)](LICENSE)
[![Stars](https://img.shields.io/github/stars/design-sparx/pattern-base?style=flat)](https://github.com/design-sparx/pattern-base/stargazers)

### [Live demo: pattern-base.netlify.app](https://pattern-base.netlify.app)

## Quick start

```bash
npx shadcn@latest add https://pattern-base.netlify.app/r/citation-shadcn.json
```

The pattern lands in your project as source you own. Swap `citation` for any pattern name. Mantine and Ant Design users copy files from the docs site (see [Usage](#usage)).

## Why PatternBase

shapeof.ai catalogues AI interface patterns as design guidance. PatternBase adds working, copy-paste implementations of them.

- **Patterns, not a component kit.** Each item is a UX pattern (citations, disclosure, follow-ups, action plans), not a generic chat widget. Libraries like [Vercel AI Elements](https://ai-sdk.dev/elements), [assistant-ui](https://www.assistant-ui.com) and [prompt-kit](https://www.prompt-kit.com) cover chat primitives well and pair fine with these.
- **You own the code.** Nothing to install at runtime, no upgrade treadmill, no API to fight when you want to restyle.
- **shadcn/ui first.** Installs through the shadcn CLI and follows its theming. Mantine and Ant Design are there if that is your stack, with identical props, so switching libraries only changes the import.
- **Tested for parity.** CI fails if any pattern is missing from any library.

## Overview

PatternBase provides 54 ready-to-use AI UX pattern components, implemented in **shadcn/ui**, **Mantine** and **Ant Design**, sharing one set of prop types so the implementations stay interchangeable.

### AI UX Patterns

All 54 patterns are grouped into 5 categories:

| Category       | Count | Patterns                                                                                                                                                                         |
| -------------- | ----- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Prompt Actions | 13    | open-input, regenerate, expand, transform, inline-action, chained-action, auto-fill, summary, describe, inpainting, madlibs, restructure, restyle                                |
| Wayfinders     | 8     | suggestions, follow-up, templates, gallery, initial-cta, nudges, prompt-details, randomize                                                                                       |
| Tuners         | 10    | parameter-control, model-management, attachments, filters, connectors, modes, preset-styles, prompt-enhancer, saved-styles, voice-and-tone                                       |
| Governors      | 14    | stream-of-thought, citation, variations, cost-estimate, action-plan, synthesis, branches, controls, draft-mode, memory, references, sample-response, shared-vision, verification |
| Trust Builders | 9     | disclosure, caveat, consent, data-ownership, footprints, incognito-mode, watermark, avatar, color                                                                                |

## Monorepo Structure

```
packages/
  core/           @patternbase/core        — Types, hooks, utilities (framework-agnostic)
  antd/           @patternbase/antd        — Ant Design implementations
  mantine/        @patternbase/mantine     — Mantine implementations
  shadcn/         @patternbase/shadcn      — shadcn/ui implementations (Tailwind v4, Radix, vendored primitives)
  eslint-config/  @patternbase/eslint-config — Shared ESLint configs
  vitest-config/  @patternbase/vitest-config — Shared Vitest configuration
apps/
  docs/           @patternbase/docs        — Next.js documentation site with live previews
```

## Getting Started

```bash
pnpm install        # Install all dependencies
pnpm build          # Build all packages
pnpm dev            # Dev mode for all packages
```

### Run the docs site

```bash
pnpm dev --filter=@patternbase/docs
```

Then open [http://localhost:3000](http://localhost:3000).

## Usage

PatternBase ships no npm packages. Patterns are copied into your app as source, so you own the code. Every pattern is available for every UI library, and each one is a self-contained folder with the implementation and its prop types. Every implementation of a pattern accepts the same props, so switching UI library only changes the import.

**Mantine and Ant Design:** open the pattern page, run the `npm install` shown in its Install tab (it lists exactly the packages that pattern needs, for example `npm install "@mantine/core@^9" "@mantine/hooks@^9" "@tabler/icons-react@^3"`), then copy the files from the Source tab into `src/components/patternbase/<pattern>/` (a Copy all files button does it in one go). No Tailwind, `components.json` or CLI is needed, and the folder can be moved anywhere. To update, read the pattern's Recent changes, compare the Source tab with your copy and re-copy the files that changed.

**shadcn/ui:** installs through a [shadcn registry](docs/adr/0001-distribute-via-shadcn-registry.md), with items named `<pattern>-shadcn`. Use `--diff` to review an update and `--overwrite` to apply it:

```bash
npx shadcn@latest add https://pattern-base.netlify.app/r/citation-shadcn.json
```

**Variants as parts:** patterns with a `variant` prop whose Variants render different markup also export each Variant as its own part, named `<Pattern><Variant>`, identically in every UI library. Keep writing `<Disclosure variant="banner" />`, or import `DisclosureBanner` and use, edit or delete it directly (its props are the pattern's props without `variant`). The Variants that only restyle one component are left unsplit on purpose; the list lives in `apps/docs/src/lib/variant-parts-parity.test.ts`.

To check the registry yourself, see the [testing runbook](docs/runbooks/test-the-registry.md).

## Docs Site Architecture

The documentation site (`apps/docs`) is a Next.js 16 app using Mantine UI. It provides live, interactive previews of every pattern in all three frameworks.

### How pattern previews work

Each pattern detail page (e.g. `/patterns/prompt-actions/open-input`) is assembled from these data sources:

1. **Pattern metadata** (`src/data/patterns.ts`) — Arrays of patterns and categories with IDs, slugs, names, descriptions, and tags. Lookup helpers (`getPatternBySlug`, `getCategoryById`) resolve URL params to data.

2. **Preview catalog** (`src/lib/preview-catalog/{antd,mantine,shadcn}.tsx`) — One map per UI library from pattern ID to a component that renders the actual library component with demo data:

   ```ts
   // src/lib/preview-catalog/mantine.tsx
   'open-input': () => <MnOpenInput placeholder="Ask anything..." />,
   ```

3. **Registry sources** (`src/data/registry-sources.ts`) — Generated by `pnpm generate-registry`: the exact files each registry item installs, shown in the Source tab.

The pattern page ties these together with a tabbed UI (Preview / Install / Source) and a UI library toggle (Ant Design / Mantine / shadcn/ui).

### Adding a new pattern to the docs

1. Add pattern metadata to `src/data/patterns.ts`
2. Add demo data to `src/data/demo-data.ts` if needed
3. Add all three framework components with demo data to the preview catalog in `src/lib/preview-catalog/{antd,mantine,shadcn}.tsx`
4. Run `pnpm generate-registry` to regenerate the Install/Source data
5. Add a prop table to `src/data/props-data.ts`

## Scripts

```bash
pnpm build                            # Build all packages
pnpm dev                              # Dev mode for all packages
pnpm dev --filter=@patternbase/docs         # Run docs site
pnpm type-check                       # TypeScript validation
pnpm lint                             # ESLint
pnpm test                             # Run tests (Vitest)
pnpm clean                            # Remove all dist folders
```

## Tech Stack

- **Monorepo:** pnpm workspaces + Turborepo
- **Build:** tsup (CJS + ESM + .d.ts)
- **TypeScript:** Strict mode, ES2020 target
- **Testing:** Vitest + @testing-library/react
- **Docs:** Next.js 16, Mantine UI (v7)
- **Linting:** ESLint, commitlint (conventional commits), husky + lint-staged

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) and the [roadmap](ROADMAP.md). Please follow the [Code of Conduct](CODE_OF_CONDUCT.md).

## Credits

The patterns come from [shapeof.ai](https://www.shapeof.ai). PatternBase is an independent project and is not affiliated with it.

## License

MIT
