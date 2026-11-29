import { describe, expect, it } from "vitest";

import sitemap from "./sitemap";

import { blocks } from "@/data/blocks";

describe("sitemap", () => {
  const urls = sitemap().map((entry) => entry.url);

  it("lists every block page", () => {
    for (const block of blocks) {
      expect(urls).toContain(`https://patternbase.dev/blocks/${block.slug}`);
    }
  });

  it("lists the AI SDK guide", () => {
    expect(urls).toContain("https://patternbase.dev/blocks/guides/ai-sdk");
  });
});
