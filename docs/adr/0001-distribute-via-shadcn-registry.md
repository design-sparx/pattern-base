# Distribute patterns through a shadcn-style registry, not npm

PatternBase ships no npm packages. Developers copy implementations into their own projects with `npx shadcn add`, so they own the code and take no runtime dependency on us. The `packages/*` workspaces stay the single source we write, test and preview. The registry served at `pattern-base.netlify.app/r/` is generated from them at build time and is never edited by hand.

## Considered Options

- **npm packages** (`@patternbase/antd`, `/mantine`, `/shadcn`, `/core`): rejected. They tie users to our release cadence and make the patterns hard to customise, which is the opposite of what UI patterns need.
- **npm and a registry**: rejected. That means two delivery pipelines for a solo maintainer.
- **A shared `core` item for prop types**: rejected. Universal items are copied verbatim with relative imports, so cross-folder imports break when users move files. Each registry item instead carries a generated `types.ts` sliced from `@patternbase/core`.

## Consequences

- **Every pattern has an implementation in every UI library (full prop parity), and CI fails on any gap.** A gap is a missing implementation, registry item or preview catalog entry.
- **shadcn implementations are normal registry items.** The CLI rewrites aliases for them.
- **antd and Mantine implementations are universal items** (`registry:item`, explicit `target` of `~/src/components/patternbase/<pattern>/`, relative imports only), because those apps usually have no Tailwind or `components.json`. If universal items can't install their npm dependencies, antd and Mantine fall back to copy-paste from the docs until that's solved. Launch doesn't wait.
- **Items are named `<pattern>-<ui library>`** (e.g. `citation-mantine`). The registry is listed in shadcn's directory as `@patternbase` at launch.
- **Installed code never updates itself.** Each pattern page carries a changelog and documents `add --diff` and `add --overwrite`.
- **The Netlify URL is permanent.** If a custom domain is added later, the Netlify URLs must keep working through redirects.
