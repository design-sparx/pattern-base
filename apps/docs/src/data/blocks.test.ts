import { describe, expect, it } from "vitest";

import {
  blocks,
  getBlockBySlug,
  getBlocksByUseCase,
  getBlocksUsingPattern,
  getUseCaseById,
  useCases,
} from "./blocks";
import { getPatternBySlug } from "./patterns";

describe("use cases", () => {
  it("declares the four first-release use cases", () => {
    expect(useCases.map((u) => u.id)).toEqual([
      "chat-assistant",
      "agent",
      "writing-tool",
      "research",
    ]);
    for (const useCase of useCases) {
      expect(useCase.name).toBeTruthy();
      expect(useCase.description).toBeTruthy();
      expect(useCase.icon).toBeTruthy();
    }
  });

  it("looks a use case up by id", () => {
    expect(getUseCaseById("chat-assistant")?.name).toBe("Chat assistant");
    expect(getUseCaseById("nope")).toBeUndefined();
  });
});

describe("blocks", () => {
  it("declares the chat composer with its five patterns in order", () => {
    const block = getBlockBySlug("chat-composer");
    expect(block?.useCase).toBe("chat-assistant");
    expect(block?.patterns.map((p) => p.id)).toEqual([
      "open-input",
      "attachments",
      "modes",
      "model-management",
      "prompt-enhancer",
    ]);
  });

  it("returns undefined for an unknown slug", () => {
    expect(getBlockBySlug("nope")).toBeUndefined();
  });

  it("finds blocks by use case", () => {
    expect(getBlocksByUseCase("chat-assistant").map((b) => b.slug)).toContain(
      "chat-composer",
    );
    expect(getBlocksByUseCase("research")).toEqual([]);
  });

  it("lists the blocks that use a pattern, and none for an unused one", () => {
    expect(getBlocksUsingPattern("modes").map((b) => b.slug)).toEqual([
      "chat-composer",
    ]);
    expect(getBlocksUsingPattern("watermark")).toEqual([]);
  });

  describe("referential integrity", () => {
    it("has unique slugs", () => {
      const slugs = blocks.map((b) => b.slug);
      expect(new Set(slugs).size).toBe(slugs.length);
    });

    it("references only existing use cases and patterns, with a role each", () => {
      for (const block of blocks) {
        expect(getUseCaseById(block.useCase), block.slug).toBeDefined();
        expect(block.patterns.length, block.slug).toBeGreaterThanOrEqual(2);
        expect(block.patterns.length, block.slug).toBeLessThanOrEqual(5);
        for (const { id, role } of block.patterns) {
          expect(getPatternBySlug(id), `${block.slug} -> ${id}`).toBeDefined();
          expect(role, `${block.slug} -> ${id}`).toBeTruthy();
        }
      }
    });
  });
});
