# PatternBase

A multi-framework React component library for AI user experience patterns.

## Overview

PatternBase provides 54 ready-to-use AI UX pattern components (based on [shapeof.ai](https://www.shapeof.ai) patterns), implemented in **Ant Design**, **Mantine**, and **shadcn/ui**, sharing one set of prop types so the implementations stay interchangeable.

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

PatternBase ships no npm packages. Patterns are installed into your app as source through a [shadcn registry](docs/adr/0001-distribute-via-shadcn-registry.md), so you own the code. Every pattern is available for every UI library, with items named `<pattern>-<ui library>`:

```bash
# Mantine
npx shadcn@latest add https://pattern-base.netlify.app/r/citation-mantine.json

# Ant Design
npx shadcn@latest add https://pattern-base.netlify.app/r/citation-antd.json

# shadcn/ui
npx shadcn@latest add https://pattern-base.netlify.app/r/citation-shadcn.json
```

The shadcn CLI is only the installer here. Your Mantine or Ant Design app does not need shadcn/ui, Tailwind or a `components.json`; the CLI writes the files and adds the npm dependencies the item declares.

Each install creates one self-contained folder with the implementation and its prop types, and installs the npm dependencies it needs. Ant Design and Mantine items land in `src/components/patternbase/<pattern>/` and work without Tailwind or `components.json`; the folder can be moved. Every implementation of a pattern accepts the same props, so switching UI library only changes the import. Each pattern page on the docs site shows the exact command, the files installed, and how to update an installed copy (`add --diff`, `add --overwrite`).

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

## License

MIT
