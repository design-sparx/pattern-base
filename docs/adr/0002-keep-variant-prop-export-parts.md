# Keep the `variant` prop and export each variant as a part

Some patterns offer several variants (Disclosure's badge, banner and inline) through a `variant` prop, and each implementation branches on it. Because developers copy implementations and own the code, we want each structurally different variant available as its own part they can use, edit or delete. We keep `variant` as the public contract and add the parts alongside it, rather than replacing it with compound components (`<Disclosure.Banner />`).

## Considered Options

- **Compound components, `variant` removed** (the original reading of #13): rejected. It breaks every call site for up to 42 patterns in three UI libraries and removes `variant` from prop parity, which the parity gate, docs props tables and previews all assume.
- **Close #13, leave `variant` as the only API**: rejected. Copy-paste users who want one variant must carve it out of a branching file by hand.
- **One file per variant**: rejected for now. It needs registry generator, Source tab and smoke-test changes for files that are only 60 to 200 lines.

## Consequences

- **Scope: structural variants only**, about 20 patterns whose variants render a separate tree. Style-only variants (a ternary that swaps a class) stay as they are.
- **Parts are named exports in the pattern's own file**, named `<Pattern><Variant>` (`DisclosureBanner`). Their props are `Omit<<Pattern>Props, "variant">`, so they cannot drift from the pattern's props, and `@patternbase/core` gains no new types.
- **Each part owns its state** so it works when copied alone. Logic shared by several parts lives in an unexported hook in the same file.
- **Prop parity extends to export names.** antd, Mantine and shadcn must export identical part names, enforced by a new CI test. The parts are also exported from each pattern's `index.ts` and the package barrels.
- **Verification:** shadcn gets a test per split pattern asserting `<Pattern variant="x" />` and `<PatternX />` render identical DOM. antd and Mantine rely on the export-parity test and type-check until component tests exist (#30).
- **Rollout:** a pilot PR (disclosure, regenerate, consent in all three libraries, plus the parity test), then one PR per category.
- **Docs:** no new UI. The Source tab shows the parts automatically and each pattern's changelog gets a line.
