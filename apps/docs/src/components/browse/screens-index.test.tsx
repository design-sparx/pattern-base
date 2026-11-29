import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { ScreensIndex } from "./screens-index";

import { getUseCaseById, screens, useCases } from "@/data/blocks";

describe("ScreensIndex", () => {
  it("shows a card per use case that has screens, linking to each screen", () => {
    const html = renderToStaticMarkup(<ScreensIndex />);
    for (const screen of screens) {
      const useCase = getUseCaseById(screen.useCase);
      expect(html).toContain(useCase?.name);
      expect(html).toContain(`href="/screens/${screen.slug}"`);
      expect(html).toContain(screen.description);
    }
  });

  it("names the blocks each screen is built from", () => {
    const html = renderToStaticMarkup(<ScreensIndex />);
    expect(html).toContain("Chat welcome");
    expect(html).toContain("Chat response");
    expect(html).toContain("Chat composer");
  });

  it("hides use cases without screens", () => {
    const html = renderToStaticMarkup(<ScreensIndex />);
    for (const useCase of useCases) {
      const hasScreens = screens.some((s) => s.useCase === useCase.id);
      if (!hasScreens) {
        expect(html).not.toContain(useCase.description);
      }
    }
  });
});
