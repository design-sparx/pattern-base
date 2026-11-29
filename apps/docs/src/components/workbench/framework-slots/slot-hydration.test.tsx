import { renderToString } from "react-dom/server";
import { beforeEach, describe, expect, it, vi } from "vitest";

let resolvedTheme: string | undefined;

vi.mock("next-themes", () => ({
  useTheme: () => ({ resolvedTheme }),
}));

import { AntdSlot } from "./antd-slot";
import { MantineSlot } from "./mantine-slot";

// Regression: the server has no resolved theme, the client does. If a slot's
// first render depends on it, hydration fails with an attribute mismatch
// (Mantine's injected CSS variables differ between light and dark).
describe.each([
  ["MantineSlot", MantineSlot],
  ["AntdSlot", AntdSlot],
])("%s server render", (_name, Slot) => {
  beforeEach(() => {
    resolvedTheme = undefined;
  });

  it("is identical whether or not the client theme is already resolved", () => {
    resolvedTheme = undefined;
    const serverHtml = renderToString(<Slot patternId="citation" />);

    resolvedTheme = "dark";
    const darkClientFirstRender = renderToString(<Slot patternId="citation" />);

    expect(darkClientFirstRender).toBe(serverHtml);
  });
});
