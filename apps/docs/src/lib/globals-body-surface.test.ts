import { readFileSync } from "node:fs";
import path from "node:path";

import { describe, expect, it } from "vitest";

const css = readFileSync(path.resolve(__dirname, "../app/globals.css"), "utf8");

// Regression: @mantine/core/styles.css sets an un-layered
// `body { background-color: var(--mantine-color-body) }`, which beats the
// `@layer base` body rule. Where no MantineProvider is mounted (home, index)
// that variable is undefined, so the body painted nothing and the page showed
// the browser's default canvas instead of --background (and axe measured text
// against white). An un-layered `html body` rule outranks both.
describe("globals.css body surface", () => {
  it("paints --background and --foreground with an un-layered html body rule", () => {
    const unlayered = css.replace(/@layer base\s*\{[\s\S]*?\n\}\n/, "");
    const rule = /html\s+body\s*\{([^}]*)\}/.exec(unlayered)?.[1] ?? "";

    expect(rule).toMatch(/background-color:\s*var\(--background\)/);
    expect(rule).toMatch(/color:\s*var\(--foreground\)/);
  });
});
