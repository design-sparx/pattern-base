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
    slug: "chat-composer",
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

/** "Used in": the blocks that import a pattern. */
export function getBlocksUsingPattern(patternId: string): BlockMeta[] {
  return blocks.filter((b) => b.patterns.some((p) => p.id === patternId));
}
