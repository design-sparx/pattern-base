import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { UsedInScreens } from "./used-in-screens";

import { screens } from "@/data/blocks";

describe("UsedInScreens", () => {
  it("links each screen to its page with its name and description", () => {
    const html = renderToStaticMarkup(<UsedInScreens screens={screens} />);
    expect(html).toContain("Used in screens");
    for (const screen of screens) {
      expect(html).toContain(`href="/screens/${screen.slug}"`);
      expect(html).toContain(screen.name);
      expect(html).toContain(screen.description);
    }
  });
});
