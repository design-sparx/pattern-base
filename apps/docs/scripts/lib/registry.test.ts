// @vitest-environment node
import { registryItemSchema, registrySchema } from "shadcn/schema";
import { describe, expect, it } from "vitest";

import { buildRegistry, REGISTRY_ENTRIES } from "./registry";

describe("buildRegistry", () => {
  const { index, items } = buildRegistry();

  it("emits a schema-valid root registry.json", () => {
    expect(registrySchema.safeParse(index).success).toBe(true);
  });

  it("emits schema-valid items, one per entry, with unique names", () => {
    expect(items).toHaveLength(REGISTRY_ENTRIES.length);
    expect(new Set(items.map((i) => i.name)).size).toBe(items.length);
    for (const item of items) {
      expect(registryItemSchema.safeParse(item).success).toBe(true);
    }
  });

  it("lists citation-shadcn", () => {
    expect(index.items.map((i) => i.name)).toContain("citation-shadcn");
  });

  it("lists citation for antd and mantine too", () => {
    expect(index.items.map((i) => i.name)).toEqual(
      expect.arrayContaining(["citation-antd", "citation-mantine"]),
    );
  });

  it("fails the build when an entry has no implementation", () => {
    expect(() =>
      buildRegistry([{ patternId: "ghost", uiLibrary: "mantine" }]),
    ).toThrow(/Missing implementation/);
  });
});
