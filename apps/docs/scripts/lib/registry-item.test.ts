// @vitest-environment node
import { describe, expect, it } from "vitest";

import { buildRegistryItem } from "./registry-item";

const file = (item: ReturnType<typeof buildRegistryItem>, name: string) => {
  const found = item.files.find((f) => f.path.endsWith(`/${name}`));
  if (!found) throw new Error(`no ${name} in ${item.name}`);
  return found.content;
};

describe("buildRegistryItem (citation, shadcn)", () => {
  const item = buildRegistryItem({
    patternId: "citation",
    uiLibrary: "shadcn",
  });

  it("is named <pattern>-<ui library>", () => {
    expect(item.name).toBe("citation-shadcn");
  });

  it("ships the implementation and its prop types side by side", () => {
    expect(item.files.map((f) => f.path)).toEqual([
      "registry/shadcn/citation/citation.tsx",
      "registry/shadcn/citation/types.ts",
    ]);
  });

  it("installs into one folder per pattern so patterns never collide", () => {
    expect(item.files.map((f) => f.target)).toEqual([
      "components/patternbase/citation/citation.tsx",
      "components/patternbase/citation/types.ts",
    ]);
  });

  it("slices the pattern's prop types from core into types.ts", () => {
    const types = file(item, "types.ts");
    for (const name of [
      "CitationItem",
      "CitationProps",
      "CitationsListProps",
      "InlineCitationProps",
    ]) {
      expect(types).toContain(`export interface ${name}`);
    }
    expect(types).not.toContain("StarterPrompt");
  });

  it("rewrites core imports to ./types and leaves no @patternbase import", () => {
    const impl = file(item, "citation.tsx");
    expect(impl).toContain('from "./types"');
    for (const f of item.files) expect(f.content).not.toContain("@patternbase");
  });

  it("emits LF line endings regardless of checkout settings", () => {
    for (const f of item.files) expect(f.content).not.toContain("\r");
  });

  it("marks the implementation as a client component", () => {
    expect(file(item, "citation.tsx").startsWith('"use client";')).toBe(true);
  });

  it("declares shadcn primitives as registryDependencies, not the cn util", () => {
    expect([...(item.registryDependencies ?? [])].sort()).toEqual([
      "badge",
      "button",
      "card",
    ]);
  });

  it("declares npm dependencies from imports, excluding react", () => {
    expect(item.dependencies ?? []).toEqual([]);
  });

  it("resolves every relative import inside the item", () => {
    const names = new Set(item.files.map((f) => f.path.split("/").pop()));
    const impl = file(item, "citation.tsx");
    for (const m of impl.matchAll(/from "\.\/([^"]+)"/g)) {
      expect(names.has(`${m[1]}.ts`) || names.has(`${m[1]}.tsx`)).toBe(true);
    }
  });
});

describe("buildRegistryItem dependencies from imports", () => {
  it("lists lucide-react with the range the shadcn package pins for a pattern that uses icons", () => {
    const item = buildRegistryItem({
      patternId: "action-plan",
      uiLibrary: "shadcn",
    });
    expect(item.dependencies).toContain("lucide-react@^0.454.0");
  });
});

describe.each([
  { uiLibrary: "antd", deps: ["@ant-design/icons@^6", "antd@^6"] },
  { uiLibrary: "mantine", deps: ["@mantine/core@^9"] },
] as const)(
  "buildRegistryItem (citation, $uiLibrary) universal item",
  ({ uiLibrary, deps }) => {
    const item = buildRegistryItem({ patternId: "citation", uiLibrary });
    const dir = `registry/${uiLibrary}/citation`;

    it("is named <pattern>-<ui library>", () => {
      expect(item.name).toBe(`citation-${uiLibrary}`);
    });

    it("is a universal item whose files all land in one movable folder", () => {
      expect(item.type).toBe("registry:item");
      expect(item.files.map((f) => [f.path, f.type, f.target])).toEqual([
        [
          `${dir}/citation.tsx`,
          "registry:file",
          "~/src/components/patternbase/citation/citation.tsx",
        ],
        [
          `${dir}/types.ts`,
          "registry:file",
          "~/src/components/patternbase/citation/types.ts",
        ],
      ]);
    });

    it("ships sliced prop types and imports them relatively", () => {
      const types = file(item, "types.ts");
      expect(types).toContain("export interface CitationProps");
      expect(types).not.toContain("StarterPrompt");
      expect(file(item, "citation.tsx")).toContain('from "./types"');
      for (const f of item.files) {
        expect(f.content).not.toContain("@patternbase");
      }
    });

    it("marks the implementation as a client component", () => {
      expect(file(item, "citation.tsx").startsWith('"use client";')).toBe(true);
    });

    it("pins npm dependencies to a major and never uses registryDependencies", () => {
      expect(item.dependencies).toEqual(deps);
      expect(item.registryDependencies).toBeUndefined();
    });

    it("imports only its own files, declared packages and react", () => {
      const declared = new Set(deps.map((d) => d.slice(0, d.lastIndexOf("@"))));
      const source = item.files.map((f) => f.content).join("\n");
      for (const [, spec] of source.matchAll(/from "([^"]+)"/g)) {
        expect(
          spec.startsWith("./") || spec === "react" || declared.has(spec),
        ).toBe(true);
      }
    });
  },
);

describe("buildRegistryItem failures", () => {
  it("throws when the implementation is missing", () => {
    expect(() =>
      buildRegistryItem({ patternId: "no-such-pattern", uiLibrary: "shadcn" }),
    ).toThrow(/Missing implementation/);
  });
});
