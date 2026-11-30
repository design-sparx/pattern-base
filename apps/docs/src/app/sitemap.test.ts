import { describe, expect, it } from "vitest";

import sitemap from "./sitemap";

import { blocks, getVisibleUseCases, screens } from "@/data/blocks";

describe("sitemap", () => {
  const urls = sitemap().map((entry) => entry.url);

  it("lists every block page", () => {
    for (const block of blocks) {
      expect(urls).toContain(`https://patternbase.dev/blocks/${block.slug}`);
    }
  });

  it("lists the screens index and every screen page", () => {
    expect(urls).toContain("https://patternbase.dev/screens");
    for (const screen of screens) {
      expect(urls).toContain(`https://patternbase.dev/screens/${screen.slug}`);
    }
  });

  it("lists the blocks index and a page per visible use case", () => {
    expect(urls).toContain("https://patternbase.dev/blocks");
    for (const useCase of getVisibleUseCases()) {
      expect(urls).toContain(
        `https://patternbase.dev/blocks/use-case/${useCase.id}`,
      );
    }
  });

  it("lists the AI SDK guide", () => {
    expect(urls).toContain("https://patternbase.dev/blocks/guides/ai-sdk");
  });
});
