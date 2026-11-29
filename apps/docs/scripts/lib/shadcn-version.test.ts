import { readFileSync } from "node:fs";
import path from "node:path";

import { describe, expect, it } from "vitest";

import { readShadcnVersion } from "../../../../scripts/lib/shadcn-version.mjs";

describe("readShadcnVersion", () => {
  it("matches the shadcn package the docs app has installed", () => {
    const installed = JSON.parse(
      readFileSync(
        path.resolve(__dirname, "../../node_modules/shadcn/package.json"),
        "utf-8",
      ),
    ) as { version: string };

    expect(readShadcnVersion()).toBe(installed.version);
  });

  it("reads the apps/docs entry, not another importer's", () => {
    const lockfile = [
      "importers:",
      "",
      "  apps/docs:",
      "    dependencies:",
      "      shadcn:",
      "        specifier: ^4.21.0",
      "        version: 4.21.0(typescript@5.9.3)",
      "",
      "  apps/other:",
      "    dependencies:",
      "      shadcn:",
      "        specifier: ^3.0.0",
      "        version: 3.0.0",
      "",
    ].join("\n");

    expect(readShadcnVersion(lockfile)).toBe("4.21.0");
  });

  it("throws when the docs app does not depend on shadcn", () => {
    expect(() => readShadcnVersion("importers:\n\n  apps/docs:\n")).toThrow();
  });
});
