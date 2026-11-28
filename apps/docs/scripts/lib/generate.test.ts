// @vitest-environment node
import {
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

import { generateRegistry } from "./generate";
import { buildRegistry } from "./registry";

const registry = buildRegistry([
  { patternId: "citation", uiLibrary: "mantine" },
]);

let docsDir: string;

beforeEach(() => {
  docsDir = mkdtempSync(join(tmpdir(), "pb-generate-"));
  mkdirSync(join(docsDir, "public", "r"), { recursive: true });
  writeFileSync(join(docsDir, "public", "r", "old.json"), "old");
  mkdirSync(join(docsDir, "src", "data"), { recursive: true });
  writeFileSync(join(docsDir, "src", "data", "registry-sources.ts"), "old");
});

afterEach(() => {
  rmSync(docsDir, { recursive: true, force: true });
});

describe("generateRegistry", () => {
  it("keeps the previous output and sources file when the build fails", () => {
    expect(() =>
      generateRegistry({
        docsDir,
        ...registry,
        runBuild: ({ outputDir }) => {
          mkdirSync(outputDir, { recursive: true });
          writeFileSync(join(outputDir, "partial.json"), "partial");
          throw new Error("shadcn build failed");
        },
      }),
    ).toThrow("shadcn build failed");

    expect(
      readFileSync(join(docsDir, "public", "r", "old.json"), "utf-8"),
    ).toBe("old");
    expect(existsSync(join(docsDir, "public", "r", "partial.json"))).toBe(
      false,
    );
    expect(existsSync(join(docsDir, "public", ".r-next"))).toBe(false);
    expect(
      readFileSync(
        join(docsDir, "src", "data", "registry-sources.ts"),
        "utf-8",
      ),
    ).toBe("old");
  });

  it("swaps in the new output and writes the sources file on success", () => {
    generateRegistry({
      docsDir,
      ...registry,
      runBuild: ({ outputDir }) => {
        mkdirSync(outputDir, { recursive: true });
        writeFileSync(join(outputDir, "citation-mantine.json"), "{}");
      },
    });

    expect(existsSync(join(docsDir, "public", "r", "old.json"))).toBe(false);
    expect(
      existsSync(join(docsDir, "public", "r", "citation-mantine.json")),
    ).toBe(true);
    expect(existsSync(join(docsDir, "public", ".r-next"))).toBe(false);
    expect(
      readFileSync(
        join(docsDir, "src", "data", "registry-sources.ts"),
        "utf-8",
      ),
    ).toContain("export const registrySources");
  });
});
