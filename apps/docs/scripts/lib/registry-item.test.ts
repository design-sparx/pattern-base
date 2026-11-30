// @vitest-environment node
import { describe, expect, it } from "vitest";

import { REGISTRY_BASE_URL } from "../../src/lib/install-commands";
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

const CHAT_COMPOSER_PATTERNS = [
  "open-input",
  "attachments",
  "modes",
  "model-management",
  "prompt-enhancer",
];

describe.each(["shadcn", "antd", "mantine"] as const)(
  "buildRegistryItem (chat-composer block, %s)",
  (uiLibrary) => {
    const item = buildRegistryItem({
      blockSlug: "chat-composer",
      patterns: CHAT_COMPOSER_PATTERNS,
      uiLibrary,
    });
    const dir = `registry/${uiLibrary}/blocks/chat-composer`;
    const targetRoot =
      uiLibrary === "shadcn"
        ? "components/patternbase/blocks/chat-composer"
        : "~/src/components/patternbase/blocks/chat-composer";

    it("is named <slug>-<ui library>", () => {
      expect(item.name).toBe(`chat-composer-${uiLibrary}`);
    });

    it("installs under blocks/<slug>/, next to the patterns folders", () => {
      expect(item.files.map((f) => [f.path, f.target])).toEqual([
        [`${dir}/chat-composer.tsx`, `${targetRoot}/chat-composer.tsx`],
        [`${dir}/types.ts`, `${targetRoot}/types.ts`],
      ]);
    });

    it("slices the block's prop types from core into types.ts", () => {
      const types = file(item, "types.ts");
      expect(types).toContain("export interface ChatComposerProps");
      expect(types).toContain("export interface AttachmentItem");
      expect(file(item, "chat-composer.tsx")).toContain('from "./types"');
      for (const f of item.files) {
        expect(f.content).not.toContain("@patternbase");
      }
    });

    it("imports each pattern relatively from its components/patternbase folder", () => {
      const impl = file(item, "chat-composer.tsx");
      for (const id of CHAT_COMPOSER_PATTERNS) {
        expect(impl).toContain(`from "../../${id}/${id}"`);
      }
    });
  },
);

describe("buildRegistryItem (chat-composer block) dependencies", () => {
  it("lists exactly the pattern items for shadcn, by full registry URL", () => {
    const item = buildRegistryItem({
      blockSlug: "chat-composer",
      patterns: CHAT_COMPOSER_PATTERNS,
      uiLibrary: "shadcn",
    });
    expect([...(item.registryDependencies ?? [])].sort()).toEqual(
      CHAT_COMPOSER_PATTERNS.map(
        (id) => `${REGISTRY_BASE_URL}/r/${id}-shadcn.json`,
      ).sort(),
    );
  });

  it("keeps universal block items free of registryDependencies", () => {
    const item = buildRegistryItem({
      blockSlug: "chat-composer",
      patterns: CHAT_COMPOSER_PATTERNS,
      uiLibrary: "antd",
    });
    expect(item.registryDependencies).toBeUndefined();
    expect(item.files.every((f) => f.type === "registry:file")).toBe(true);
    expect(item.dependencies).toEqual(["antd@^6"]);
  });

  it("fails when the declared patterns differ from the imports", () => {
    expect(() =>
      buildRegistryItem({
        blockSlug: "chat-composer",
        patterns: CHAT_COMPOSER_PATTERNS.slice(1),
        uiLibrary: "mantine",
      }),
    ).toThrow(/chat-composer[\s\S]*mantine[\s\S]*open-input/);
    expect(() =>
      buildRegistryItem({
        blockSlug: "chat-composer",
        patterns: [...CHAT_COMPOSER_PATTERNS, "suggestions"],
        uiLibrary: "mantine",
      }),
    ).toThrow(/suggestions/);
  });

  it("throws when the block implementation is missing", () => {
    expect(() =>
      buildRegistryItem({
        blockSlug: "no-such-block",
        patterns: [],
        uiLibrary: "shadcn",
      }),
    ).toThrow(/Missing implementation/);
  });
});

const CHAT_ASSISTANT_BLOCKS = [
  "chat-welcome",
  "chat-response",
  "chat-composer",
];

describe.each(["shadcn", "antd", "mantine"] as const)(
  "buildRegistryItem (chat-assistant screen, %s)",
  (uiLibrary) => {
    const item = buildRegistryItem({
      screenSlug: "chat-assistant",
      blocks: CHAT_ASSISTANT_BLOCKS,
      uiLibrary,
    });
    const dir = `registry/${uiLibrary}/screens/chat-assistant`;
    const targetRoot =
      uiLibrary === "shadcn"
        ? "components/patternbase/screens/chat-assistant"
        : "~/src/components/patternbase/screens/chat-assistant";

    it("is named <slug>-<ui library>", () => {
      expect(item.name).toBe(`chat-assistant-${uiLibrary}`);
    });

    it("installs under screens/<slug>/, next to the blocks and patterns folders", () => {
      expect(item.files.map((f) => [f.path, f.target])).toEqual([
        [`${dir}/chat-assistant.tsx`, `${targetRoot}/chat-assistant.tsx`],
        [`${dir}/types.ts`, `${targetRoot}/types.ts`],
      ]);
    });

    it("slices the screen's prop types, with the block props they build on, into types.ts", () => {
      const types = file(item, "types.ts");
      expect(types).toContain("export interface ChatAssistantProps");
      expect(types).toContain("export interface ChatComposerProps");
      expect(file(item, "chat-assistant.tsx")).toContain('from "./types"');
      for (const f of item.files) {
        expect(f.content).not.toContain("@patternbase");
      }
    });

    it("imports each block relatively from its components/patternbase/blocks folder", () => {
      const impl = file(item, "chat-assistant.tsx");
      for (const slug of CHAT_ASSISTANT_BLOCKS) {
        expect(impl).toContain(`from "../../blocks/${slug}/${slug}"`);
      }
    });
  },
);

describe("buildRegistryItem (chat-assistant screen) dependencies", () => {
  it("lists the block items for shadcn, by full registry URL, and no pattern items", () => {
    const item = buildRegistryItem({
      screenSlug: "chat-assistant",
      blocks: CHAT_ASSISTANT_BLOCKS,
      uiLibrary: "shadcn",
    });
    const urls = (item.registryDependencies ?? []).filter((d) =>
      d.startsWith(REGISTRY_BASE_URL),
    );
    // The blocks bring in their patterns; the screen names none itself.
    expect([...urls].sort()).toEqual(
      CHAT_ASSISTANT_BLOCKS.map(
        (slug) => `${REGISTRY_BASE_URL}/r/${slug}-shadcn.json`,
      ).sort(),
    );
  });

  it("keeps universal screen items free of registryDependencies", () => {
    const item = buildRegistryItem({
      screenSlug: "chat-assistant",
      blocks: CHAT_ASSISTANT_BLOCKS,
      uiLibrary: "mantine",
    });
    expect(item.registryDependencies).toBeUndefined();
    expect(item.files.every((f) => f.type === "registry:file")).toBe(true);
    expect(item.dependencies).toEqual(
      expect.arrayContaining([
        expect.stringMatching(/^@mantine\/core@/),
        expect.stringMatching(/^@mantine\/hooks@/),
      ]),
    );
  });

  it("fails when the declared blocks differ from the imports", () => {
    expect(() =>
      buildRegistryItem({
        screenSlug: "chat-assistant",
        blocks: CHAT_ASSISTANT_BLOCKS.slice(1),
        uiLibrary: "antd",
      }),
    ).toThrow(
      /chat-assistant[\s\S]*antd[\s\S]*imported but not declared[\s\S]*chat-welcome/,
    );
    expect(() =>
      buildRegistryItem({
        screenSlug: "chat-assistant",
        blocks: [...CHAT_ASSISTANT_BLOCKS, "ghost-block"],
        uiLibrary: "antd",
      }),
    ).toThrow(/declared but not imported[\s\S]*ghost-block/);
  });

  it("throws when the screen implementation is missing", () => {
    expect(() =>
      buildRegistryItem({
        screenSlug: "no-such-screen",
        blocks: [],
        uiLibrary: "shadcn",
      }),
    ).toThrow(/Missing implementation/);
  });
});
