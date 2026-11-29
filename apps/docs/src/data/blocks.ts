/**
 * Block metadata: the single source of truth for use cases and blocks (see
 * GLOSSARY.md, ADR-0003). Pages, registry, nav and search all read this.
 * A test checks each block's declared `patterns` against what its
 * implementation imports in every UI library.
 */

export interface UseCase {
  id: string;
  name: string;
  description: string;
  icon: string;
}

/** A pattern a block uses, and what it does there. */
export interface BlockPattern {
  /** A pattern id from `data/patterns.ts`. */
  id: string;
  role: string;
}

export interface BlockMeta {
  /** Install name stem and URL segment: `/blocks/<slug>`, `<slug>-<ui library>`. */
  slug: string;
  name: string;
  /** One line on what the block does. */
  job: string;
  /** A use case id. */
  useCase: string;
  /** Ordered as they appear in the block. */
  patterns: BlockPattern[];
  /** True when the AI SDK guide covers this block (chat composer and response). */
  aiSdkGuide?: boolean;
}

export interface ScreenMeta {
  /** Install name stem and URL segment: `/screens/<slug>`, `<slug>-<ui library>`. */
  slug: string;
  name: string;
  /** One line on what the screen is. */
  description: string;
  /** A use case id. */
  useCase: string;
  /** Slugs of the blocks the screen is built from, in the order they appear. */
  blocks: string[];
  /** True when the AI SDK guide covers this screen's blocks. */
  aiSdkGuide?: boolean;
}

export const useCases: UseCase[] = [
  {
    id: "chat-assistant",
    name: "Chat assistant",
    description: "Conversational assistants that answer and act on a prompt",
    icon: "💬",
  },
  {
    id: "agent",
    name: "Agent",
    description: "Agents that plan, run tasks and remember context",
    icon: "🤖",
  },
  {
    id: "writing-tool",
    name: "Writing tool",
    description: "Editors that draft, transform and restyle text",
    icon: "✍️",
  },
  {
    id: "research",
    name: "Research",
    description: "Tools that search, synthesize and cite sources",
    icon: "🔬",
  },
];

export const blocks: BlockMeta[] = [
  {
    slug: "chat-welcome",
    name: "Chat welcome",
    job: "Greet a new user and get the first message started",
    useCase: "chat-assistant",
    patterns: [
      {
        id: "initial-cta",
        role: "The greeting and the main ways to begin",
      },
      { id: "suggestions", role: "Starter prompts to pick from" },
      { id: "templates", role: "Reusable prompts with blanks to fill in" },
      {
        id: "disclosure",
        role: "Says the assistant is an AI, and which model",
      },
    ],
  },
  {
    slug: "chat-composer",
    aiSdkGuide: true,
    name: "Chat composer",
    job: "Write a prompt with files, a mode and a model, and send it",
    useCase: "chat-assistant",
    patterns: [
      { id: "open-input", role: "The prompt field and send button" },
      {
        id: "attachments",
        role: "Adds and removes files sent with the prompt",
      },
      { id: "modes", role: "Switches how the assistant answers" },
      { id: "model-management", role: "Picks the model that answers" },
      {
        id: "prompt-enhancer",
        role: "Rewrites the prompt before it is sent",
      },
    ],
  },
  {
    slug: "chat-response",
    aiSdkGuide: true,
    name: "Chat response",
    job: "Show one assistant answer with its reasoning, sources and next steps",
    useCase: "chat-assistant",
    patterns: [
      {
        id: "stream-of-thought",
        role: "Shows the reasoning behind the answer",
      },
      { id: "citation", role: "Lists the sources the answer draws on" },
      { id: "regenerate", role: "Asks for another answer" },
      { id: "caveat", role: "Warns about the limits of the answer" },
      { id: "follow-up", role: "Suggests what to ask next" },
    ],
  },
  {
    slug: "agent-plan-review",
    name: "Agent plan review",
    job: "Review what the agent will do, what it costs and what it may touch, then approve",
    useCase: "agent",
    patterns: [
      { id: "action-plan", role: "Lists the steps the agent plans to take" },
      { id: "cost-estimate", role: "Shows what running the plan will cost" },
      {
        id: "consent",
        role: "Asks the user to allow what the agent needs, then approves",
      },
      { id: "controls", role: "Switches what the agent may do while it runs" },
    ],
  },
  {
    slug: "agent-run-progress",
    name: "Agent run progress",
    job: "Watch a running task, check its claims and change what the agent may do",
    useCase: "agent",
    patterns: [
      {
        id: "stream-of-thought",
        role: "Shows what the agent is thinking and doing now",
      },
      { id: "verification", role: "Checks the claims the agent makes" },
      { id: "controls", role: "Lets the user change permissions mid-run" },
      { id: "footprints", role: "Records the actions the agent has taken" },
    ],
  },
  {
    slug: "agent-memory-panel",
    name: "Agent memory panel",
    job: "See what the agent remembers and stores, and keep it private",
    useCase: "agent",
    patterns: [
      {
        id: "memory",
        role: "Lists what the agent remembers and lets users edit it",
      },
      {
        id: "data-ownership",
        role: "Shows the data kept about the user, with export and delete",
      },
      {
        id: "incognito-mode",
        role: "Runs the agent without saving anything",
      },
    ],
  },
  {
    slug: "writing-inline-toolbar",
    name: "Writing inline toolbar",
    job: "Act on selected text: quick actions, rewrite, expand, summarise and restyle",
    useCase: "writing-tool",
    patterns: [
      {
        id: "inline-action",
        role: "Offers quick actions on the selection, such as copy or delete",
      },
      {
        id: "transform",
        role: "Rewrites the selection, for example shorter or more formal",
      },
      { id: "expand", role: "Grows the selection into fuller text" },
      { id: "summary", role: "Condenses the selection into a short summary" },
      {
        id: "restyle",
        role: "Rewrites the selection in another writing style",
      },
    ],
  },
  {
    slug: "writing-style-panel",
    name: "Writing style panel",
    job: "Set how the tool writes: voice, preset styles and styles you saved",
    useCase: "writing-tool",
    patterns: [
      {
        id: "voice-and-tone",
        role: "Sets the voice with sliders such as formality and warmth",
      },
      {
        id: "preset-styles",
        role: "Applies a ready-made style in one click",
      },
      {
        id: "saved-styles",
        role: "Keeps the user's own styles to reuse later",
      },
    ],
  },
  {
    slug: "writing-draft-compare",
    name: "Writing draft compare",
    job: "Compare versions of a text and pick the one to keep",
    useCase: "writing-tool",
    patterns: [
      {
        id: "variations",
        role: "Shows alternative takes side by side to choose from",
      },
      {
        id: "draft-mode",
        role: "Lists saved drafts, to open, revert to or branch from",
      },
      {
        id: "branches",
        role: "Tracks the lines of editing the document has split into",
      },
    ],
  },
  {
    slug: "research-query-bar",
    name: "Research query bar",
    job: "Ask a research question and set its scope: depth, filters and where to search",
    useCase: "research",
    patterns: [
      { id: "open-input", role: "The question field and search button" },
      {
        id: "filters",
        role: "Narrows the search by date, source type or topic",
      },
      {
        id: "connectors",
        role: "Connects and syncs the places the research can search",
      },
      {
        id: "modes",
        role: "Switches between a quick answer and deeper research",
      },
    ],
  },
  {
    slug: "research-answer",
    name: "Research answer",
    job: "Read a sourced answer, see what backs it and dig further",
    useCase: "research",
    patterns: [
      {
        id: "synthesis",
        role: "Combines the sources into findings, each linked to its sources",
      },
      {
        id: "citation",
        role: "Quotes the passages the answer relies on",
      },
      {
        id: "caveat",
        role: "Warns about gaps, bias or low confidence in the answer",
      },
      {
        id: "follow-up",
        role: "Suggests questions that go deeper into the answer",
      },
    ],
  },
  {
    slug: "research-sources",
    name: "Research sources",
    job: "Inspect the sources, check the claims and see how the answer was found",
    useCase: "research",
    patterns: [
      {
        id: "references",
        role: "Lists the sources to open, select or drop",
      },
      {
        id: "verification",
        role: "Shows how well each claim is backed, and re-checks on request",
      },
      {
        id: "footprints",
        role: "Records the searches and lookups behind the answer",
      },
    ],
  },
];

export const screens: ScreenMeta[] = [
  {
    slug: "chat-assistant",
    aiSdkGuide: true,
    name: "Chat assistant",
    description:
      "A conversation list, the thread and the composer in one responsive screen",
    useCase: "chat-assistant",
    blocks: ["chat-welcome", "chat-response", "chat-composer"],
  },
  {
    slug: "agent-workspace",
    name: "Agent workspace",
    description:
      "Review the plan, watch the run and manage memory in one responsive screen",
    useCase: "agent",
    blocks: ["agent-plan-review", "agent-run-progress", "agent-memory-panel"],
  },
  {
    slug: "writing-editor",
    name: "Writing editor",
    description:
      "Write, act on a selection, set the style and compare drafts in one responsive screen",
    useCase: "writing-tool",
    blocks: [
      "writing-inline-toolbar",
      "writing-draft-compare",
      "writing-style-panel",
    ],
  },
  {
    slug: "research-assistant",
    name: "Research assistant",
    description:
      "Ask a question, read a sourced answer and check the sources in one responsive screen",
    useCase: "research",
    blocks: ["research-query-bar", "research-answer", "research-sources"],
  },
];

export function getUseCaseById(id: string): UseCase | undefined {
  return useCases.find((u) => u.id === id);
}

export function getBlockBySlug(slug: string): BlockMeta | undefined {
  return blocks.find((b) => b.slug === slug);
}

export function getBlocksByUseCase(useCaseId: string): BlockMeta[] {
  return blocks.filter((b) => b.useCase === useCaseId);
}

export function getScreenBySlug(slug: string): ScreenMeta | undefined {
  return screens.find((s) => s.slug === slug);
}

export function getScreensByUseCase(useCaseId: string): ScreenMeta[] {
  return screens.filter((s) => s.useCase === useCaseId);
}

/** The screens built from a block. */
export function getScreensUsingBlock(blockSlug: string): ScreenMeta[] {
  return screens.filter((s) => s.blocks.includes(blockSlug));
}

/** A pattern in a screen's pattern list, with the block that brings it in. */
export interface ScreenPattern extends BlockPattern {
  blockSlug: string;
}

/**
 * Every pattern of the screen's blocks, in block order. A pattern two blocks
 * share is listed once, under the first block.
 */
export function getScreenPatterns(
  screen: ScreenMeta,
  source: { blocks: BlockMeta[] } = { blocks },
): ScreenPattern[] {
  const seen = new Set<string>();
  return screen.blocks.flatMap((slug) => {
    const block = source.blocks.find((b) => b.slug === slug);
    return (block?.patterns ?? []).flatMap(({ id, role }) => {
      if (seen.has(id)) return [];
      seen.add(id);
      return [{ id, role, blockSlug: slug }];
    });
  });
}

/** Text a search matches a screen against: name, description and use case name. */
export function getScreenSearchText(screen: ScreenMeta): string {
  const useCase = getUseCaseById(screen.useCase);
  return [screen.name, screen.description, useCase?.name ?? ""].join(" ");
}

/** Use cases that have at least one block; empty ones are not shown. */
export function getVisibleUseCases(): UseCase[] {
  return useCases.filter((u) => getBlocksByUseCase(u.id).length > 0);
}

/** Text a search matches a block against: name, job and use case name. */
export function getBlockSearchText(block: BlockMeta): string {
  const useCase = getUseCaseById(block.useCase);
  return [block.name, block.job, useCase?.name ?? ""].join(" ");
}

export function filterBlocks(
  blocksToFilter: BlockMeta[],
  query: string,
): BlockMeta[] {
  const q = query.trim().toLowerCase();
  if (q === "") return blocksToFilter;
  return blocksToFilter.filter((b) =>
    getBlockSearchText(b).toLowerCase().includes(q),
  );
}

/** The blocks that import a pattern. */
export function getBlocksUsingPattern(
  patternId: string,
  source: { blocks: BlockMeta[] } = { blocks },
): BlockMeta[] {
  return source.blocks.filter((b) =>
    b.patterns.some((p) => p.id === patternId),
  );
}

/** A block or screen a pattern appears in, as a "Used in" card needs it. */
export interface UsedInEntry {
  kind: "block" | "screen";
  slug: string;
  name: string;
  useCase: string;
  /**
   * Ids of the other patterns it brings together with this one (for a
   * screen, those of all its blocks).
   */
  combinedWith: string[];
}

/**
 * Where a pattern is used: the blocks that import it, then the screens that
 * contain those blocks. Empty when nothing uses the pattern.
 */
export function getUsedIn(
  patternId: string,
  source: { blocks: BlockMeta[]; screens: ScreenMeta[] } = {
    blocks,
    screens,
  },
): UsedInEntry[] {
  const withoutSelf = (ids: string[]) => [
    ...new Set(ids.filter((id) => id !== patternId)),
  ];
  const usingBlocks = getBlocksUsingPattern(patternId, source);
  const blockEntries = usingBlocks.map((b) => ({
    kind: "block" as const,
    slug: b.slug,
    name: b.name,
    useCase: b.useCase,
    combinedWith: withoutSelf(b.patterns.map((p) => p.id)),
  }));
  const usingSlugs = new Set(usingBlocks.map((b) => b.slug));
  const screenEntries = source.screens
    .filter((s) => s.blocks.some((slug) => usingSlugs.has(slug)))
    .map((s) => ({
      kind: "screen" as const,
      slug: s.slug,
      name: s.name,
      useCase: s.useCase,
      combinedWith: withoutSelf(
        source.blocks
          .filter((b) => s.blocks.includes(b.slug))
          .flatMap((b) => b.patterns.map((p) => p.id)),
      ),
    }));
  return [...blockEntries, ...screenEntries];
}
