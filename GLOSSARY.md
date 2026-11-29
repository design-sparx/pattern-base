# PatternBase

A library of AI user-experience patterns, each implemented in several React UI libraries with identical props, that developers copy into their own apps.

## Language

### Patterns

**Pattern**:
A reusable solution to a recurring AI interface problem, such as Citation or Stream of Thought, taken from the shapeof.ai catalogue.
_Avoid_: Component (for the abstract idea), widget

**Category**:
One of the five groups that every pattern belongs to: Prompt Actions, Wayfinders, Tuners, Governors, Trust Builders.
_Avoid_: Group, section

**Variant**:
One of the alternative presentations a pattern offers, chosen with its `variant` prop, e.g. Disclosure's badge, banner and inline. The same variants exist in every implementation.
_Avoid_: Implementation (a different thing), mode, flavour

### Compositions

**Block**:
One section of an AI interface built from several patterns for a real use case, e.g. a Chat composer made of Open input, Attachments and Modes.
_Avoid_: Recipe, composite, widget

**Screen**:
A whole AI interface page built from blocks, e.g. a Chat assistant screen with a thread, a composer and a sidebar.
_Avoid_: Template (that is a Wayfinders pattern), page, example, app

**Use case**:
A kind of AI product that blocks and screens are grouped by: Chat assistant, Agent, Writing tool, or Research.
_Avoid_: Scenario, vertical

### UI libraries and implementations

**UI library**:
A React component library that PatternBase targets: Ant Design, Mantine, or shadcn/ui.
_Avoid_: Framework (React and Next.js are the frameworks), design system

**Implementation**:
One pattern, block or screen built in one UI library, e.g. the Mantine implementation of Citation.
_Avoid_: Variant, flavour, version

**Prop parity**:
The rule that every implementation of a pattern, block or screen accepts the same props, so switching UI libraries needs no prop changes. Every pattern, block and screen has an implementation in every UI library.
_Avoid_: API compatibility

### Distribution

**Registry**:
The published set of installable items through which developers copy implementations into their own projects.
_Avoid_: Package, catalog

**Registry item**:
One installable unit in the registry. Each implementation is exactly one registry item, named `<slug>-<ui library>`, e.g. `citation-mantine` or `chat-composer-shadcn`. A block's item depends on the items of the patterns it uses.
_Avoid_: Package, component (for the installable unit)

**Copy-paste install**:
How Mantine and Ant Design users get a pattern: `npm install` its dependencies, then copy the Source tab files into their project. No shadcn command is shown to them; shadcn/ui users install through the registry.
_Avoid_: Manual install, fallback

**Preview catalog**:
The docs site's lookup from each pattern to its live preview in every UI library. It is unrelated to the registry.
_Avoid_: Registry (for this concept), component map
