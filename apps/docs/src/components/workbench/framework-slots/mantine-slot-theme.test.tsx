import { act } from "react";
import { hydrateRoot } from "react-dom/client";
import { renderToString } from "react-dom/server";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";

vi.mock("next-themes", () => ({
  useTheme: () => ({ resolvedTheme: "dark" }),
}));

import { MantineSlot } from "./mantine-slot";

// Required by React's act() outside a test renderer.
(
  globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }
).IS_REACT_ACT_ENVIRONMENT = true;

beforeAll(() => {
  // jsdom has no matchMedia; MantineProvider reads it on mount.
  window.matchMedia = vi.fn().mockImplementation((query: string) => ({
    matches: false,
    media: query,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    addListener: vi.fn(),
    removeListener: vi.fn(),
    onchange: null,
    dispatchEvent: vi.fn(),
  }));
});

afterEach(() => {
  document.documentElement.removeAttribute("data-mantine-color-scheme");
  window.localStorage.clear();
});

// Regression: the slot renders "light" on its first (hydration-safe) render and
// switches to the resolved theme right after hydration. MantineProvider ignores changes
// to defaultColorScheme after mount, so the preview stayed light in a dark docs
// theme. The scheme must follow the docs theme once it is known.
describe("MantineSlot theme", () => {
  it("applies the dark scheme once the docs theme resolves to dark", async () => {
    const container = document.createElement("div");
    container.innerHTML = renderToString(<MantineSlot patternId="citation" />);
    document.body.append(container);
    let root!: ReturnType<typeof hydrateRoot>;

    await act(async () => {
      root = hydrateRoot(container, <MantineSlot patternId="citation" />);
    });

    expect(
      document.documentElement.getAttribute("data-mantine-color-scheme"),
    ).toBe("dark");

    await act(async () => {
      root.unmount();
    });
    container.remove();
  });
});
