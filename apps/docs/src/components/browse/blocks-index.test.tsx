import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { BlocksIndex } from "./blocks-index";

import { screens } from "@/data/blocks";

describe("BlocksIndex", () => {
  it("links each use case to the screen its blocks compose into", () => {
    const html = renderToStaticMarkup(<BlocksIndex />);
    for (const screen of screens) {
      expect(html).toContain(`href="/screens/${screen.slug}"`);
      expect(html).toContain(`Composed into the ${screen.name} screen`);
    }
  });

  it("omits the link when a filter hides every block of the use case", () => {
    const html = renderToStaticMarkup(
      <BlocksIndex initialUseCase="no-such-use-case" />,
    );
    expect(html).not.toContain("/screens/");
  });

  it("shows only the research assistant link when filtered to the Research use case", () => {
    const html = renderToStaticMarkup(
      <BlocksIndex initialUseCase="research" />,
    );
    expect(html).toContain('href="/screens/research-assistant"');
    expect(html).not.toContain('href="/screens/writing-editor"');
  });

  it("shows only the agent workspace link when filtered to the Agent use case", () => {
    const html = renderToStaticMarkup(<BlocksIndex initialUseCase="agent" />);
    expect(html).toContain('href="/screens/agent-workspace"');
    expect(html).not.toContain('href="/screens/chat-assistant"');
  });

  it("shows only the writing editor link when filtered to the Writing tool use case", () => {
    const html = renderToStaticMarkup(
      <BlocksIndex initialUseCase="writing-tool" />,
    );
    expect(html).toContain('href="/screens/writing-editor"');
    expect(html).not.toContain('href="/screens/agent-workspace"');
  });
});
