# Contributing to PatternBase

Thanks for helping. PatternBase is maintained by one person, so small, focused PRs get reviewed fastest. By taking part you agree to the [Code of Conduct](CODE_OF_CONDUCT.md).

## Setup

Requires Node 20+ and pnpm.

```bash
pnpm install
pnpm build                              # docs resolves workspace packages from dist
pnpm dev --filter=@patternbase/docs     # http://localhost:3000
```

## Where things live

- `packages/core`: shared prop types, hooks and utils. No UI or framework imports.
- `packages/{shadcn,mantine,antd}`: one implementation of every pattern per UI library.
- `apps/docs`: the Next.js docs site and the generated registry.

[AGENTS.md](AGENTS.md) has the full architecture and gotchas (the Windows path quirks are in there too).

## Adding or changing a pattern

Every pattern must exist in all three UI libraries with identical props, and CI fails on any gap.

1. Add or change the prop interface in `packages/core/src/types/patterns.ts`.
2. Implement it in `packages/{shadcn,mantine,antd}/src/components/<name>/` using only that library's primitives.
3. Register it in the docs: `apps/docs/src/data/patterns.ts`, demo data, the three `src/lib/preview-catalog/*.tsx` files and `props-data.ts`.
4. Run `pnpm generate-registry` inside `apps/docs` and commit the generated files.
5. Prepend an entry to the pattern in `apps/docs/src/data/pattern-changelog.ts` (`version: "unreleased"`).

## Checks

Run one at a time, scoped to the package you touched:

```bash
pnpm lint --filter=@patternbase/shadcn
pnpm type-check --filter=@patternbase/shadcn
pnpm test --filter=@patternbase/shadcn
```

Pre-commit runs prettier on staged files and then `pnpm lint`.

## Commits

[Conventional commits](https://www.conventionalcommits.org), enforced by commitlint: `feat|fix|docs|style|refactor|perf|test|build|ci|chore|revert`, lowercase subject, header up to 100 characters. Example: `fix(shadcn): keep citation popover open on focus`.

## Pull request checklist

- [ ] One concern per PR, with a conventional-commit title
- [ ] All three UI libraries updated, if a pattern changed
- [ ] `pnpm generate-registry` run and the output committed
- [ ] Changelog entry added for user-visible pattern changes
- [ ] Lint, type-check and tests pass for the packages you touched
- [ ] Screenshots for UI changes
- [ ] A Mermaid diagram in the description if the change is non-trivial

## Finding something to work on

Look for the [`good first issue`](https://github.com/design-sparx/pattern-base/labels/good%20first%20issue) and [`help wanted`](https://github.com/design-sparx/pattern-base/labels/help%20wanted) labels, or see the [roadmap](ROADMAP.md). If you want to build something bigger, open an issue first so we can agree on the approach.
