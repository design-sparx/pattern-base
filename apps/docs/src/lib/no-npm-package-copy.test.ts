import { readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";

import { describe, expect, it } from "vitest";

// Per ADR-0001 PatternBase ships no npm packages: user-facing copy must not
// tell people to install, depend on, or render from `@patternbase/*`.
const SRC = path.resolve(__dirname, "..");
const COPY_DIRS = ["app", "components", "lib"];

function sourceFiles(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const full = path.join(dir, name);
    if (statSync(full).isDirectory()) return sourceFiles(full);
    if (!/\.tsx?$/.test(name) || /\.test\.tsx?$/.test(name)) return [];
    return [full];
  });
}

function userFacingText(file: string): string {
  // Module imports from workspace packages are build wiring, not copy.
  return readFileSync(file, "utf8").replace(
    /from\s+["']@patternbase\/[^"']+["']/g,
    "",
  );
}

const files = COPY_DIRS.flatMap((dir) => sourceFiles(path.join(SRC, dir)));

describe("docs copy reflects registry-only distribution", () => {
  it.each(files.map((f) => [path.relative(SRC, f), f]))(
    "%s does not mention @patternbase packages or npm packages",
    (_name, file) => {
      const text = userFacingText(file);
      expect(text).not.toMatch(/@patternbase\//);
      expect(text).not.toMatch(/npm packages?/i);
    },
  );
});
