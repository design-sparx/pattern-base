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
    const html = renderToStaticMarkup(<BlocksIndex initialUseCase="agent" />);
    expect(html).not.toContain("/screens/");
  });
});
