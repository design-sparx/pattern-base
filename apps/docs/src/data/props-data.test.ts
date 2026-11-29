import { describe, expect, it } from "vitest";

import { blocks, screens } from "./blocks";
import { propsData } from "./props-data";

describe("props data", () => {
  it("documents every block and screen", () => {
    for (const { slug } of [...blocks, ...screens]) {
      expect(propsData[slug]?.length, slug).toBeGreaterThan(0);
    }
  });

  it("documents the chat assistant screen's callbacks and its blocks' props", () => {
    const names = propsData["chat-assistant"]?.map((p) => p.name);
    expect(names).toEqual(
      expect.arrayContaining([
        "conversations",
        "activeConversationId",
        "onSelectConversation",
        "onNewConversation",
        "messages",
        "welcome",
        "composer",
        "onRegenerate",
        "onSelectFollowUp",
      ]),
    );
  });
});
