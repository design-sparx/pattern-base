# Roadmap

Direction, not promises. PatternBase is maintained by one person, so scope stays small. Progress is tracked in [GitHub issues](https://github.com/design-sparx/pattern-base/issues).

## Now

- **Distribution through the shadcn registry.** shadcn/ui is the first-class install path (`npx shadcn add`). See [ADR-0001](docs/adr/0001-distribute-via-shadcn-registry.md).
- **A sharper README and docs.** Lead with shadcn/ui, show every pattern live, make copy-paste the obvious path.
- **Test coverage** for components and hooks ([#30](https://github.com/design-sparx/pattern-base/issues/30)).

## Next

- Listing the `@patternbase` namespace in the shadcn directory ([#70](https://github.com/design-sparx/pattern-base/issues/70)).
- A launch write-up and demo video.
- Accessibility pass across all patterns.

## Later

- More patterns as [shapeof.ai](https://www.shapeof.ai) adds them.
- A custom domain (the Netlify URLs will keep working through redirects).

## Not planned

- Shipping npm packages. Patterns are copied into your app so you own the code (ADR-0001).
- Dropping a UI library. Every pattern keeps full prop parity across shadcn/ui, Mantine and Ant Design, and CI enforces it.
