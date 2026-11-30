import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { describe, expect, it } from "vitest";

import { getItemChangelog, itemChangelog } from "./item-changelog";

import { blocks, screens } from "@/data/blocks";
import { patterns } from "@/data/patterns";
import { FRAMEWORKS } from "@/lib/workbench-params";

const repoRoot = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "../../../..",
);
/** Version headings look like `## <small>0.3.4 (2026-09-15)</small>`. */
const releasedVersions = new Set(
  readFileSync(path.join(repoRoot, "CHANGELOG.md"), "utf-8")
    .split("\n")
    .filter((line) => line.startsWith("## "))
    .map((line) => line.replace(/^##\s+(?:<small>)?/, "").split(/[\s(]/)[0]),
);

const entries = Object.entries(itemChangelog);

describe("item changelog source", () => {
  it("can read the released versions from CHANGELOG.md", () => {
    expect(releasedVersions.has("0.3.4")).toBe(true);
  });

  it("is keyed only by real item slugs", () => {
    // Patterns, blocks and screens share one slug space.
    const slugs = new Set([
      ...patterns.map((p) => p.id),
      ...blocks.map((b) => b.slug),
      ...screens.map((s) => s.slug),
    ]);
    for (const [id] of entries) {
      expect(slugs.has(id), `unknown item slug "${id}"`).toBe(true);
    }
  });

  it("has well-formed entries", () => {
    for (const [id, list] of entries) {
      expect(list.length, `${id} has an empty list`).toBeGreaterThan(0);
      for (const entry of list) {
        expect(entry.date, `${id} date`).toMatch(/^\d{4}-\d{2}-\d{2}$/);
        expect(Number.isNaN(Date.parse(entry.date)), `${id} date`).toBe(false);
        expect(entry.summary.trim().length, `${id} summary`).toBeGreaterThan(0);
        expect(entry.uiLibraries.length, `${id} uiLibraries`).toBeGreaterThan(
          0,
        );
        for (const lib of entry.uiLibraries) {
          expect(FRAMEWORKS).toContain(lib);
        }
      }
    }
  });

  it("references a released version in CHANGELOG.md or 'unreleased'", () => {
    for (const [id, list] of entries) {
      for (const { version } of list) {
        expect(
          version === "unreleased" || releasedVersions.has(version),
          `${id}: version "${version}" is not in CHANGELOG.md`,
        ).toBe(true);
      }
    }
  });

  it("lists entries newest first", () => {
    for (const [id, list] of entries) {
      for (let i = 1; i < list.length; i++) {
        const newer = list[i - 1]?.date ?? "";
        const older = list[i]?.date ?? "";
        expect(
          newer >= older,
          `${id} is not newest-first at index ${String(i)}`,
        ).toBe(true);
      }
    }
  });
});

describe("getItemChangelog", () => {
  it("returns the entries recorded for a pattern", () => {
    for (const [id, list] of entries) {
      expect(getItemChangelog(id)).toBe(list);
    }
  });

  it("returns an empty list for an item with no changes since release", () => {
    expect(getItemChangelog("an-item-with-no-entries")).toEqual([]);
  });
});
