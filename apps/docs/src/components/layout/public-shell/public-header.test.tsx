import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";

import { PublicHeader } from "./public-header";

vi.mock("next-themes", () => ({
  useTheme: () => ({ setTheme: vi.fn(), resolvedTheme: "dark" }),
}));
vi.mock("@/components/layout/spotlight-provider", () => ({
  useSpotlight: () => ({ open: vi.fn() }),
}));
// The nav menus are not what these tests are about.
vi.mock("./main-nav", () => ({ MainNav: () => null }));
vi.mock("./mobile-nav", () => ({ MobileNav: () => null }));

/** Deepest `<a>` nesting in an HTML string (1 = fine, 2 = an anchor inside an anchor). */
function maxAnchorDepth(html: string) {
  let depth = 0;
  let max = 0;
  for (const match of html.matchAll(/<a[\s>]|<\/a>/g)) {
    depth += match[0] === "</a>" ? -1 : 1;
    max = Math.max(max, depth);
  }
  return max;
}

describe("PublicHeader", () => {
  it("never nests a link inside another link (invalid HTML, hydration error)", () => {
    expect(maxAnchorDepth(renderToStaticMarkup(<PublicHeader />))).toBe(1);
  });

  it("keeps exactly one home link", () => {
    const homeLinks = renderToStaticMarkup(<PublicHeader />).match(
      /aria-label="PatternBase home"/g,
    );
    expect(homeLinks).toHaveLength(1);
  });
});
