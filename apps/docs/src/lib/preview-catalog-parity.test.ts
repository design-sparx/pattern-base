// @vitest-environment node
import { describe, expect, it } from "vitest";

import { buildRegistry } from "../../scripts/lib/registry";
import {
  listImplementedBlockSlugs,
  listImplementedPatternIds,
  listImplementedScreenSlugs,
  UI_LIBRARIES,
  type UiLibrary,
} from "../../scripts/lib/sources";
import { blocks, screens } from "../data/blocks";
import { patterns } from "../data/patterns";
import { antdPreviewCatalog } from "./preview-catalog/antd";
import { mantinePreviewCatalog } from "./preview-catalog/mantine";
import { shadcnPreviewCatalog } from "./preview-catalog/shadcn";

const previewCatalogs: Record<UiLibrary, Record<string, unknown>> = {
  mantine: mantinePreviewCatalog,
  antd: antdPreviewCatalog,
  shadcn: shadcnPreviewCatalog,
};

const patternIds = patterns.map((p) => p.id);
const blockSlugs = blocks.map((b) => b.slug);
const screenSlugs = screens.map((s) => s.slug);
/** Patterns, blocks and screens share one preview catalog and one registry. */
const itemIds = [...patternIds, ...blockSlugs, ...screenSlugs];
const registryItemNames = buildRegistry().items.map((i) => i.name);

/** Ids in `expected` that `actual` lacks, and the other way round, as one readable gap. */
function gap(what: string, expected: string[], actual: string[]): string {
  const missing = expected.filter((id) => !actual.includes(id));
  const extra = actual.filter((id) => !expected.includes(id));
  return [
    missing.length ? `${what} missing: ${missing.join(", ")}` : "",
    extra.length ? `${what} without pattern metadata: ${extra.join(", ")}` : "",
  ]
    .filter(Boolean)
    .join("; ");
}

describe("pattern, block and screen parity across implementations, registry and previews", () => {
  it("has pattern metadata to check against", () => {
    expect(patternIds.length).toBeGreaterThan(0);
  });

  describe.each(UI_LIBRARIES)("%s", (uiLibrary) => {
    it("implements every pattern", () => {
      const implemented = listImplementedPatternIds(uiLibrary);
      expect(gap(`${uiLibrary} implementations`, patternIds, implemented)).toBe(
        "",
      );
    });

    it("implements every block", () => {
      const implemented = listImplementedBlockSlugs(uiLibrary);
      expect(
        gap(`${uiLibrary} block implementations`, blockSlugs, implemented),
      ).toBe("");
    });

    it("implements every screen", () => {
      const implemented = listImplementedScreenSlugs(uiLibrary);
      expect(
        gap(`${uiLibrary} screen implementations`, screenSlugs, implemented),
      ).toBe("");
    });

    it("has a preview catalog entry for every pattern, block and screen", () => {
      const keys = Object.keys(previewCatalogs[uiLibrary]);
      expect(gap(`${uiLibrary} preview catalog`, itemIds, keys)).toBe("");
    });

    it("publishes a registry item for every pattern, block and screen", () => {
      const names = registryItemNames
        .filter((name) => name.endsWith(`-${uiLibrary}`))
        .map((name) => name.slice(0, -`-${uiLibrary}`.length));
      expect(gap(`${uiLibrary} registry items`, itemIds, names)).toBe("");
    });
  });

  it("keeps consistent preview entry order across frameworks", () => {
    const mantineKeys = Object.keys(mantinePreviewCatalog);
    expect(Object.keys(antdPreviewCatalog)).toEqual(mantineKeys);
    expect(Object.keys(shadcnPreviewCatalog)).toEqual(mantineKeys);
  });
});
