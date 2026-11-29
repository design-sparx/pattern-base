import { describe, expect, it } from "vitest";

import { blocks, screens } from "../../src/data/blocks";
import { patterns } from "../../src/data/patterns";
import { registrySources } from "../../src/data/registry-sources";
import { buildRegistry } from "./registry";
import {
  renderRegistrySourcesModule,
  toRegistrySources,
} from "./registry-sources";
import { UI_LIBRARIES } from "./sources";

const { items } = buildRegistry();

describe("docs Source data", () => {
  it("has the registry item files for every pattern and UI library", () => {
    for (const item of items) {
      const [, uiLibrary, patternId] =
        /^registry\/([^/]+)\/(?:(?:blocks|screens)\/)?([^/]+)\//.exec(
          item.files[0].path,
        ) ?? ["", "", ""];
      const shown =
        registrySources[patternId]?.[
          uiLibrary as "mantine" | "antd" | "shadcn"
        ];
      expect(shown, item.name).toBeDefined();
      expect(shown?.files).toEqual(
        item.files.map((file) => ({
          name: file.path.split("/").pop(),
          content: file.content,
        })),
      );
    }
  });

  it("is up to date with the generator output (run pnpm generate-registry)", () => {
    expect(registrySources).toEqual(toRegistrySources(items));
  });

  it("covers every pattern in every UI library and the self-contained types file", () => {
    const files = Object.values(registrySources).flatMap((byLib) =>
      Object.values(byLib),
    );
    expect(files).toHaveLength(
      (patterns.length + blocks.length + screens.length) * UI_LIBRARIES.length,
    );
    expect(files).toHaveLength(items.length);
    for (const { files: shown } of files) {
      expect(shown.map((f) => f.name)).toContain("types.ts");
    }
  });

  it("shows no code importing @patternbase/*", () => {
    for (const byLib of Object.values(registrySources)) {
      for (const { files } of Object.values(byLib)) {
        for (const file of files) {
          expect(file.content).not.toMatch(/@patternbase\//);
        }
      }
    }
  });

  it("shows each item's declared npm dependencies, for every pattern and UI library", () => {
    for (const item of items) {
      const [, uiLibrary, patternId] =
        /^registry\/([^/]+)\/(?:(?:blocks|screens)\/)?([^/]+)\//.exec(
          item.files[0].path,
        ) ?? ["", "", ""];
      const shown =
        registrySources[patternId]?.[
          uiLibrary as "mantine" | "antd" | "shadcn"
        ];
      expect(shown?.dependencies, item.name).toEqual(item.dependencies ?? []);
    }
  });

  it("renders a module that exports registrySources", () => {
    expect(renderRegistrySourcesModule(items)).toContain(
      "export const registrySources",
    );
  });
});
