import { describe, expect, it } from "vitest";

import {
  blocks,
  filterBlocks,
  getBlockBySlug,
  getBlocksByUseCase,
  getBlocksUsingPattern,
  getScreenBySlug,
  getScreenPatterns,
  getScreenSearchText,
  getScreensByUseCase,
  getScreensUsingBlock,
  getUseCaseById,
  getUsedIn,
  getVisibleUseCases,
  screens,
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

  it("declares the three agent blocks with their patterns in order", () => {
    expect(
      getBlockBySlug("agent-plan-review")?.patterns.map((p) => p.id),
    ).toEqual(["action-plan", "cost-estimate", "consent", "controls"]);
    expect(
      getBlockBySlug("agent-run-progress")?.patterns.map((p) => p.id),
    ).toEqual(["stream-of-thought", "verification", "controls", "footprints"]);
    expect(
      getBlockBySlug("agent-memory-panel")?.patterns.map((p) => p.id),
    ).toEqual(["memory", "data-ownership", "incognito-mode"]);
    expect(getBlocksByUseCase("agent").map((b) => b.slug)).toEqual([
      "agent-plan-review",
      "agent-run-progress",
      "agent-memory-panel",
    ]);
  });

  it("declares the three writing blocks with their patterns in order", () => {
    expect(
      getBlockBySlug("writing-inline-toolbar")?.patterns.map((p) => p.id),
    ).toEqual(["inline-action", "transform", "expand", "summary", "restyle"]);
    expect(
      getBlockBySlug("writing-style-panel")?.patterns.map((p) => p.id),
    ).toEqual(["voice-and-tone", "preset-styles", "saved-styles"]);
    expect(
      getBlockBySlug("writing-draft-compare")?.patterns.map((p) => p.id),
    ).toEqual(["variations", "draft-mode", "branches"]);
    expect(getBlocksByUseCase("writing-tool").map((b) => b.slug)).toEqual([
      "writing-inline-toolbar",
      "writing-style-panel",
      "writing-draft-compare",
    ]);
  });

  it("declares the three research blocks with their patterns in order", () => {
    expect(
      getBlockBySlug("research-query-bar")?.patterns.map((p) => p.id),
    ).toEqual(["open-input", "filters", "connectors", "modes"]);
    expect(
      getBlockBySlug("research-answer")?.patterns.map((p) => p.id),
    ).toEqual(["synthesis", "citation", "caveat", "follow-up"]);
    expect(
      getBlockBySlug("research-sources")?.patterns.map((p) => p.id),
    ).toEqual(["references", "verification", "footprints"]);
    expect(getBlocksByUseCase("research").map((b) => b.slug)).toEqual([
      "research-query-bar",
      "research-answer",
      "research-sources",
    ]);
  });

  it("returns undefined for an unknown slug", () => {
    expect(getBlockBySlug("nope")).toBeUndefined();
  });

  it("finds blocks by use case", () => {
    expect(getBlocksByUseCase("chat-assistant").map((b) => b.slug)).toContain(
      "chat-composer",
    );
    expect(getBlocksByUseCase("no-such-use-case")).toEqual([]);
  });

  it("lists the blocks that use a pattern, and none for an unused one", () => {
    expect(getBlocksUsingPattern("modes").map((b) => b.slug)).toEqual([
      "chat-composer",
      "research-query-bar",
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

describe("screens", () => {
  it("declares the chat assistant screen, built from the three chat blocks", () => {
    const screen = getScreenBySlug("chat-assistant");
    expect(screen?.name).toBe("Chat assistant");
    expect(screen?.useCase).toBe("chat-assistant");
    expect(screen?.description).toBeTruthy();
    expect(screen?.blocks).toEqual([
      "chat-welcome",
      "chat-response",
      "chat-composer",
    ]);
  });

  it("declares the agent workspace screen, built from the three agent blocks", () => {
    const screen = getScreenBySlug("agent-workspace");
    expect(screen?.name).toBe("Agent workspace");
    expect(screen?.useCase).toBe("agent");
    expect(screen?.description).toBeTruthy();
    expect(screen?.blocks).toEqual([
      "agent-plan-review",
      "agent-run-progress",
      "agent-memory-panel",
    ]);
    expect(getScreensByUseCase("agent").map((s) => s.slug)).toEqual([
      "agent-workspace",
    ]);
  });

  it("declares the writing editor screen, built from the three writing blocks", () => {
    const screen = getScreenBySlug("writing-editor");
    expect(screen?.name).toBe("Writing editor");
    expect(screen?.useCase).toBe("writing-tool");
    expect(screen?.description).toBeTruthy();
    expect(screen?.blocks).toEqual([
      "writing-inline-toolbar",
      "writing-draft-compare",
      "writing-style-panel",
    ]);
    expect(getScreensByUseCase("writing-tool").map((s) => s.slug)).toEqual([
      "writing-editor",
    ]);
  });

  it("declares the research assistant screen, built from the three research blocks", () => {
    const screen = getScreenBySlug("research-assistant");
    expect(screen?.name).toBe("Research assistant");
    expect(screen?.useCase).toBe("research");
    expect(screen?.description).toBeTruthy();
    expect(screen?.blocks).toEqual([
      "research-query-bar",
      "research-answer",
      "research-sources",
    ]);
    expect(getScreensByUseCase("research").map((s) => s.slug)).toEqual([
      "research-assistant",
    ]);
  });

  it("returns undefined for an unknown slug", () => {
    expect(getScreenBySlug("nope")).toBeUndefined();
  });

  it("finds screens by use case", () => {
    expect(getScreensByUseCase("chat-assistant").map((s) => s.slug)).toEqual([
      "chat-assistant",
    ]);
    expect(getScreensByUseCase("no-such-use-case")).toEqual([]);
  });

  it("lists the screens that contain a block, and none for an unused one", () => {
    expect(getScreensUsingBlock("chat-composer").map((s) => s.slug)).toEqual([
      "chat-assistant",
    ]);
    expect(getScreensUsingBlock("nope")).toEqual([]);
  });

  it("matches a screen by name, description and use case name", () => {
    const screen = getScreenBySlug("chat-assistant");
    if (!screen) throw new Error("chat-assistant screen is not declared");
    const text = getScreenSearchText(screen).toLowerCase();
    expect(text).toContain("chat assistant");
    expect(text).toContain(screen.description.toLowerCase());
  });

  it("lists every pattern of the screen's blocks once, in block order, with its block", () => {
    const screen = getScreenBySlug("chat-assistant");
    if (!screen) throw new Error("chat-assistant screen is not declared");
    const listed = getScreenPatterns(screen);
    const expected = screen.blocks.flatMap(
      (slug) => getBlockBySlug(slug)?.patterns.map((p) => p.id) ?? [],
    );
    expect(listed.map((p) => p.id)).toEqual([...new Set(expected)]);
    expect(listed[0]).toMatchObject({
      id: "initial-cta",
      blockSlug: "chat-welcome",
    });
    expect(listed.every((p) => p.role.length > 0)).toBe(true);
  });

  it("keeps a pattern shared by two blocks once, under the first", () => {
    const shared = {
      slug: "s",
      name: "S",
      description: "d",
      useCase: "chat-assistant",
      blocks: ["b-one", "b-two"],
    };
    const source = {
      blocks: [
        {
          slug: "b-one",
          name: "One",
          job: "j",
          useCase: "chat-assistant",
          patterns: [
            { id: "x", role: "first" },
            { id: "y", role: "r" },
          ],
        },
        {
          slug: "b-two",
          name: "Two",
          job: "j",
          useCase: "chat-assistant",
          patterns: [
            { id: "x", role: "second" },
            { id: "z", role: "r" },
          ],
        },
      ],
    };
    expect(getScreenPatterns(shared, source)).toEqual([
      { id: "x", role: "first", blockSlug: "b-one" },
      { id: "y", role: "r", blockSlug: "b-one" },
      { id: "z", role: "r", blockSlug: "b-two" },
    ]);
  });

  describe("referential integrity", () => {
    it("has unique slugs that do not collide with a block or pattern", () => {
      const slugs = screens.map((s) => s.slug);
      expect(new Set(slugs).size).toBe(slugs.length);
      for (const slug of slugs) {
        expect(getBlockBySlug(slug), slug).toBeUndefined();
        expect(getPatternBySlug(slug), slug).toBeUndefined();
      }
    });

    it("references only existing use cases and blocks", () => {
      for (const screen of screens) {
        expect(getUseCaseById(screen.useCase), screen.slug).toBeDefined();
        expect(screen.blocks.length, screen.slug).toBeGreaterThan(0);
        for (const slug of screen.blocks) {
          expect(
            getBlockBySlug(slug),
            `${screen.slug} -> ${slug}`,
          ).toBeDefined();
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
    expect(visible.map((u) => u.id)).toEqual([
      "chat-assistant",
      "agent",
      "writing-tool",
      "research",
    ]);
  });

  it("filters by block name, job and use case name", () => {
    expect(filterBlocks(blocks, "composer").map((b) => b.slug)).toEqual([
      "chat-composer",
    ]);
    expect(filterBlocks(blocks, "WITH FILES").map((b) => b.slug)).toEqual([
      "chat-composer",
    ]);
    expect(filterBlocks(blocks, "chat assistant").map((b) => b.slug)).toEqual(
      getBlocksByUseCase("chat-assistant").map((b) => b.slug),
    );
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
      const entries = getUsedIn(id).filter(
        (e) => e.kind === "block" && e.slug === "chat-composer",
      );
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

  it("adds the chat assistant screen to each pattern of its blocks", () => {
    const entries = getUsedIn("citation");
    expect(entries.map((e) => `${e.kind}:${e.slug}`)).toEqual([
      "block:chat-response",
      "block:research-answer",
      "screen:chat-assistant",
      "screen:research-assistant",
    ]);
    const screen = entries.find((e) => e.slug === "chat-assistant");
    expect(screen?.combinedWith).toContain("open-input");
    expect(screen?.combinedWith).not.toContain("citation");
  });

  it("lists both agent blocks and the workspace screen for Controls", () => {
    expect(getUsedIn("controls").map((e) => `${e.kind}:${e.slug}`)).toEqual([
      "block:agent-plan-review",
      "block:agent-run-progress",
      "screen:agent-workspace",
    ]);
  });

  it("lists the draft compare block and the editor screen for Variations", () => {
    expect(getUsedIn("variations").map((e) => `${e.kind}:${e.slug}`)).toEqual([
      "block:writing-draft-compare",
      "screen:writing-editor",
    ]);
  });

  it("lists the answer block and the research screen for Synthesis", () => {
    expect(getUsedIn("synthesis").map((e) => `${e.kind}:${e.slug}`)).toEqual([
      "block:research-answer",
      "screen:research-assistant",
    ]);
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
        description: "d",
        useCase: "chat-assistant",
        blocks: ["b-one", "b-two"],
      },
      {
        slug: "s-agent",
        name: "S agent",
        description: "d",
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

describe("AI SDK guide flag", () => {
  it("is set only on the chat blocks and screens the guide covers", () => {
    expect(blocks.filter((b) => b.aiSdkGuide).map((b) => b.slug)).toEqual([
      "chat-composer",
      "chat-response",
    ]);
    expect(screens.filter((s) => s.aiSdkGuide).map((s) => s.slug)).toEqual([
      "chat-assistant",
    ]);
  });
});
