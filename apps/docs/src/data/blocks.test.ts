import { describe, expect, it } from "vitest";

import {
  blocks,
  filterBlocks,
  getBlockBySlug,
  getBlocksByUseCase,
  getBlocksUsingPattern,
  getUseCaseById,
  getUsedIn,
  getVisibleUseCases,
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

  it("declares the chat welcome and chat response blocks with their patterns in order", () => {
    expect(getBlockBySlug("chat-welcome")?.patterns.map((p) => p.id)).toEqual([
      "initial-cta",
      "suggestions",
      "templates",
      "disclosure",
    ]);
    expect(getBlockBySlug("chat-response")?.patterns.map((p) => p.id)).toEqual([
      "stream-of-thought",
      "citation",
      "regenerate",
      "caveat",
      "follow-up",
    ]);
    expect(getBlockBySlug("chat-response")?.useCase).toBe("chat-assistant");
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

describe("browsing blocks", () => {
  it("shows only use cases that have blocks", () => {
    const visible = getVisibleUseCases();
    expect(visible.length).toBeGreaterThan(0);
    for (const useCase of visible) {
      expect(getBlocksByUseCase(useCase.id).length).toBeGreaterThan(0);
    }
    expect(visible.map((u) => u.id)).not.toContain("research");
  });

  it("filters by block name, job and use case name", () => {
    expect(filterBlocks(blocks, "composer").map((b) => b.slug)).toEqual([
      "chat-composer",
    ]);
    expect(filterBlocks(blocks, "WITH FILES").map((b) => b.slug)).toEqual([
      "chat-composer",
    ]);
    expect(filterBlocks(blocks, "chat assistant")).toHaveLength(blocks.length);
    expect(filterBlocks(blocks, "zzz-no-match")).toEqual([]);
  });

  it("returns every block for an empty query", () => {
    expect(filterBlocks(blocks, "  ")).toEqual(blocks);
  });
});

describe("used in", () => {
  it("lists the chat composer for each of its five patterns, with the others it is combined with", () => {
    for (const id of [
      "open-input",
      "attachments",
      "modes",
      "model-management",
      "prompt-enhancer",
    ]) {
      const entries = getUsedIn(id);
      expect(entries, id).toHaveLength(1);
      expect(entries[0]).toMatchObject({
        kind: "block",
        slug: "chat-composer",
        name: "Chat composer",
        useCase: "chat-assistant",
      });
      expect(entries[0]?.combinedWith, id).toEqual(
        [
          "open-input",
          "attachments",
          "modes",
          "model-management",
          "prompt-enhancer",
        ].filter((p) => p !== id),
      );
    }
  });

  it("is empty for a pattern no block uses", () => {
    expect(getUsedIn("watermark")).toEqual([]);
  });

  describe("with screens declared", () => {
    const fixtureBlocks = [
      {
        slug: "b-one",
        name: "B one",
        job: "j",
        useCase: "chat-assistant",
        patterns: [
          { id: "a", role: "r" },
          { id: "b", role: "r" },
        ],
      },
      {
        slug: "b-two",
        name: "B two",
        job: "j",
        useCase: "chat-assistant",
        patterns: [
          { id: "b", role: "r" },
          { id: "c", role: "r" },
        ],
      },
      {
        slug: "b-other",
        name: "B other",
        job: "j",
        useCase: "agent",
        patterns: [{ id: "d", role: "r" }],
      },
    ];
    const fixtureScreens = [
      {
        slug: "s-chat",
        name: "S chat",
        useCase: "chat-assistant",
        blocks: ["b-one", "b-two"],
      },
      {
        slug: "s-agent",
        name: "S agent",
        useCase: "agent",
        blocks: ["b-other"],
      },
    ];
    const source = { blocks: fixtureBlocks, screens: fixtureScreens };

    it("returns the blocks and the screens that contain them, once each", () => {
      const entries = getUsedIn("b", source);
      expect(entries.map((e) => `${e.kind}:${e.slug}`)).toEqual([
        "block:b-one",
        "block:b-two",
        "screen:s-chat",
      ]);
    });

    it("combines a screen with the other patterns of its blocks", () => {
      const screen = getUsedIn("a", source).find((e) => e.kind === "screen");
      expect(screen?.combinedWith).toEqual(["b", "c"]);
    });

    it("omits screens whose blocks do not use the pattern", () => {
      expect(getUsedIn("d", source).map((e) => e.slug)).toEqual([
        "b-other",
        "s-agent",
      ]);
      expect(getUsedIn("zzz", source)).toEqual([]);
    });
  });
});
