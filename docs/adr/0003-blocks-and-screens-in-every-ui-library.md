# Ship blocks and screens in every UI library, built on the real patterns

Blocks (one section built from 2 to 5 patterns, e.g. a Chat composer) and screens (a whole page built from blocks) show the patterns working together in real use cases. They have two jobs: help people pick patterns, and give them something to install. We build them in all three UI libraries with prop parity, and a block imports the real pattern implementations and declares them as registry dependencies instead of carrying its own copies.

## Considered Options

- **shadcn/ui only**: rejected. It would cost about a third as much and uses the one advertised CLI path, but it breaks the promise that everything in PatternBase exists in every UI library, and leaves Mantine and Ant Design users with nothing to install.
- **shadcn/ui first, others later**: rejected. Same cost today, but parity becomes optional and the parity gates would need exceptions.
- **Self-contained blocks with inlined pattern code**: rejected. One file to copy, but it duplicates pattern code three times per block, the copies drift from the real patterns, and pattern fixes never reach block users.
- **Blocks wired to an AI SDK**: rejected. It ties every user to one SDK and makes previews need a backend. Blocks and screens are presentational (controlled props plus callbacks), and a docs guide shows wiring to the Vercel AI SDK.

## Consequences

- **Every block and screen costs three implementations.** The first release is 12 blocks and 4 screens across four use cases (Chat assistant, Agent, Writing tool, Research). It rolls out as a pilot PR (plumbing plus Chat assistant), then one PR per use case, with parity holding in every PR.
- **Props live in `@patternbase/core`** (block and screen interfaces next to the pattern ones). Each item's `types.ts` is generated from them, as for patterns.
- **Installing a block installs its patterns.** For shadcn/ui this goes through `registryDependencies`; for copy-paste install, the docs list the block's files and link to each pattern's own Source tab. Blocks install to `components/patternbase/blocks/<slug>/` and import patterns relatively from `../../<pattern>/`, so the folder layout under `components/patternbase/` is part of the contract.
- **Screens are one routing-free component** that fills its container, so they work in Next.js, Vite or anything else.
- **Registry items keep the `<slug>-<ui library>` form.** A test fails if any pattern, block or screen slug collides.
- **The declared "Patterns used" list must match the block's imports**, enforced by a test. That list feeds the registry dependencies, the block page's "Patterns used" section and each pattern page's "Used in" section, so they cannot go stale.
- **A pattern change does not create a block changelog entry.** A block gets an entry only when its own files change. Its page links to the patterns' updates.
