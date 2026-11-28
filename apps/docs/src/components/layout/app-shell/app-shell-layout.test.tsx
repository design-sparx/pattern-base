import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";

import { AppShellLayout } from "./app-shell-layout";

import { TooltipProvider } from "@/components/ui/tooltip";

vi.mock("next/navigation", () => ({
  usePathname: () => "/patterns",
  useRouter: () => ({ push: vi.fn(), prefetch: vi.fn() }),
  useSearchParams: () => new URLSearchParams(),
}));

// Header, footer and nav pull in the spotlight provider and other context;
// they are not what these tests are about.
vi.mock("./header", () => ({ Header: () => null }));
vi.mock("./footer", () => ({ Footer: () => null }));
vi.mock("./sidebar", () => ({ SidebarNav: () => null }));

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

function renderShell() {
  // The root layout mounts TooltipProvider around the whole app.
  return renderToStaticMarkup(
    <TooltipProvider>
      <AppShellLayout>
        <p>content</p>
      </AppShellLayout>
    </TooltipProvider>,
  );
}

describe("AppShellLayout", () => {
  it("never nests a link inside another link (invalid HTML, hydration error)", () => {
    expect(maxAnchorDepth(renderShell())).toBeLessThanOrEqual(1);
  });

  it("keeps exactly one home link in the sidebar header", () => {
    const homeLinks = renderShell().match(/aria-label="PatternBase home"/g);
    expect(homeLinks).toHaveLength(1);
  });
});
