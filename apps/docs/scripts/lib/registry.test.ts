// @vitest-environment node
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, posix } from "node:path";
import { registryItemSchema, registrySchema } from "shadcn/schema";
import { afterEach, describe, expect, it } from "vitest";

import { blocks, screens } from "../../src/data/blocks";
import { patterns } from "../../src/data/patterns";
import { REGISTRY_BASE_URL } from "../../src/lib/install-commands";
import {
  buildRegistry,
  listRegistryEntries,
  REGISTRY_ENTRIES,
} from "./registry";
import { UI_LIBRARIES } from "./sources";

describe("REGISTRY_ENTRIES", () => {
  it("has one entry per pattern in the metadata and UI library", () => {
    expect(REGISTRY_ENTRIES).toHaveLength(
      (patterns.length + blocks.length + screens.length) * UI_LIBRARIES.length,
    );
    for (const { id } of patterns) {
      for (const uiLibrary of UI_LIBRARIES) {
        expect(REGISTRY_ENTRIES).toContainEqual({ patternId: id, uiLibrary });
      }
    }
  });
});

describe("buildRegistry (every implementation)", () => {
  const { index, items } = buildRegistry();

  it("emits a schema-valid root registry.json", () => {
    expect(registrySchema.safeParse(index).success).toBe(true);
  });

  it("emits one schema-valid item per implementation, named <pattern>-<ui library>", () => {
    expect(items).toHaveLength(REGISTRY_ENTRIES.length);
    expect(items.map((i) => i.name).sort()).toEqual(
      [
        ...patterns.map((p) => p.id),
        ...blocks.map((b) => b.slug),
        ...screens.map((s) => s.slug),
      ]
        .flatMap((id) => UI_LIBRARIES.map((lib) => `${id}-${lib}`))
        .sort(),
    );
    for (const item of items) {
      const result = registryItemSchema.safeParse(item);
      expect(result.success, item.name).toBe(true);
    }
  });

  it("makes every item self-contained", () => {
    for (const item of items) {
      const paths = new Set(item.files.map((f) => f.path));
      // A block imports patterns, and a screen blocks, from their own
      // `components/patternbase/` folders.
      const composes = [...blocks, ...screens].some((c) =>
        item.name.startsWith(`${c.slug}-`),
      );
      const resolvable = composes
        ? new Set(items.flatMap((i) => i.files.map((f) => f.path)))
        : paths;
      expect(
        [...paths].some((p) => p.endsWith("/types.ts")),
        `${item.name} has no types.ts`,
      ).toBe(true);
      for (const file of item.files) {
        expect(file.content, item.name).not.toContain("@patternbase/");
        const relative = file.content.matchAll(/from "(\.[^"]*)"/g);
        for (const [, specifier] of relative) {
          const resolved = posix.join(posix.dirname(file.path), specifier);
          expect(
            resolvable.has(`${resolved}.ts`) ||
              resolvable.has(`${resolved}.tsx`),
            `${item.name}: "${specifier}" does not resolve inside the item`,
          ).toBe(true);
        }
      }
    }
  });

  it("keeps antd and mantine items universal", () => {
    for (const item of items.filter((i) => !i.name.endsWith("-shadcn"))) {
      expect(item.registryDependencies, item.name).toBeUndefined();
      for (const file of item.files) {
        expect(file.type, item.name).toBe("registry:file");
      }
      expect(
        item.files.find((f) => f.path.endsWith(".tsx"))?.content,
        item.name,
      ).toMatch(/^"use client";/);
    }
  });

  it("emits the chat-composer block in every UI library", () => {
    for (const uiLibrary of UI_LIBRARIES) {
      expect(items.map((i) => i.name)).toContain(`chat-composer-${uiLibrary}`);
    }
  });

  it("lists exactly the 5 pattern items in the shadcn block's registryDependencies", () => {
    const item = items.find((i) => i.name === "chat-composer-shadcn");
    expect([...(item?.registryDependencies ?? [])].sort()).toEqual(
      [
        "open-input",
        "attachments",
        "modes",
        "model-management",
        "prompt-enhancer",
      ]
        .map((id) => `${REGISTRY_BASE_URL}/r/${id}-shadcn.json`)
        .sort(),
    );
  });

  it("emits the chat welcome and chat response blocks in every UI library, listing exactly their pattern items for shadcn", () => {
    const expected = {
      "chat-welcome": ["initial-cta", "suggestions", "templates", "disclosure"],
      "chat-response": [
        "stream-of-thought",
        "citation",
        "regenerate",
        "caveat",
        "follow-up",
      ],
    };
    for (const [slug, patterns] of Object.entries(expected)) {
      for (const uiLibrary of UI_LIBRARIES) {
        expect(items.map((i) => i.name)).toContain(`${slug}-${uiLibrary}`);
      }
      const shadcn = items.find((i) => i.name === `${slug}-shadcn`);
      expect([...(shadcn?.registryDependencies ?? [])].sort()).toEqual(
        patterns.map((id) => `${REGISTRY_BASE_URL}/r/${id}-shadcn.json`).sort(),
      );
    }
  });

  it("targets universal block items at components/patternbase/blocks/<slug>/", () => {
    for (const name of ["chat-composer-antd", "chat-composer-mantine"]) {
      const item = items.find((i) => i.name === name);
      expect(item?.files.map((f) => f.target)).toEqual([
        "~/src/components/patternbase/blocks/chat-composer/chat-composer.tsx",
        "~/src/components/patternbase/blocks/chat-composer/types.ts",
      ]);
    }
  });

  it("emits the chat assistant screen in every UI library, listing exactly its block items for shadcn", () => {
    for (const uiLibrary of UI_LIBRARIES) {
      expect(items.map((i) => i.name)).toContain(`chat-assistant-${uiLibrary}`);
    }
    const shadcn = items.find((i) => i.name === "chat-assistant-shadcn");
    const urls = (shadcn?.registryDependencies ?? []).filter((d) =>
      d.startsWith(REGISTRY_BASE_URL),
    );
    expect([...urls].sort()).toEqual(
      ["chat-welcome", "chat-response", "chat-composer"]
        .map((slug) => `${REGISTRY_BASE_URL}/r/${slug}-shadcn.json`)
        .sort(),
    );
  });

  it("targets universal screen items at components/patternbase/screens/<slug>/", () => {
    for (const name of ["chat-assistant-antd", "chat-assistant-mantine"]) {
      const item = items.find((i) => i.name === name);
      expect(item?.files.map((f) => f.target)).toEqual([
        "~/src/components/patternbase/screens/chat-assistant/chat-assistant.tsx",
        "~/src/components/patternbase/screens/chat-assistant/types.ts",
      ]);
    }
  });

  it("declares the Mantine dropzone package for attachments", () => {
    // Users also need `@mantine/dropzone/styles.css`, like `@mantine/core/styles.css`.
    const item = items.find((i) => i.name === "attachments-mantine");
    expect(item?.dependencies).toContainEqual(
      expect.stringMatching(/^@mantine\/dropzone@/),
    );
  });

  it("never depends on the unpublished npm package cn", () => {
    for (const item of items) {
      expect(item.dependencies ?? [], item.name).not.toContainEqual(
        expect.stringMatching(/^cn@/),
      );
    }
  });
});

describe("implementation parity gate", () => {
  const dirs: string[] = [];
  afterEach(() => {
    for (const dir of dirs.splice(0)) rmSync(dir, { recursive: true });
  });

  /** A packages/ tree holding every implementation of `ids`, minus `omit`. */
  function fakePackages(ids: string[], omit: string[] = []): string {
    const root = mkdtempSync(join(tmpdir(), "pb-parity-"));
    dirs.push(root);
    for (const uiLibrary of UI_LIBRARIES) {
      for (const id of ids) {
        if (omit.includes(`${uiLibrary}/${id}`)) continue;
        const file = join(
          root,
          uiLibrary,
          "src",
          "components",
          id,
          `${id}.tsx`,
        );
        mkdirSync(dirname(file), { recursive: true });
        writeFileSync(file, "export {};\n");
      }
    }
    return root;
  }

  const ids = ["alpha", "beta"];

  it("lists every pattern x UI library when nothing is missing", () => {
    const entries = listRegistryEntries({
      patternIds: ids,
      blocks: [],
      screens: [],
      packagesDir: fakePackages(ids),
    });
    expect(entries).toHaveLength(ids.length * UI_LIBRARIES.length);
  });

  it("fails naming the pattern and UI library when one implementation is removed", () => {
    expect(() =>
      listRegistryEntries({
        patternIds: ids,
        blocks: [],
        screens: [],
        packagesDir: fakePackages(ids, ["antd/beta"]),
      }),
    ).toThrow(/antd\/beta/);
  });

  it("names every gap, not just the first", () => {
    expect(() =>
      listRegistryEntries({
        patternIds: ids,
        blocks: [],
        screens: [],
        packagesDir: fakePackages(ids, ["antd/beta", "shadcn/alpha"]),
      }),
    ).toThrow(/antd\/beta[\s\S]*shadcn\/alpha|shadcn\/alpha[\s\S]*antd\/beta/);
  });

  it("fails when an implementation has no pattern metadata", () => {
    expect(() =>
      listRegistryEntries({
        patternIds: ["alpha"],
        blocks: [],
        screens: [],
        packagesDir: fakePackages(["alpha", "stray"]),
      }),
    ).toThrow(/stray/);
  });

  describe("blocks", () => {
    const blockMeta = [{ slug: "gamma", patterns: [{ id: "alpha" }] }];

    /** `fakePackages` plus a block folder per UI library, minus `omit`. */
    function fakePackagesWithBlocks(
      slugs: string[],
      omit: string[] = [],
    ): string {
      const root = fakePackages(ids);
      for (const uiLibrary of UI_LIBRARIES) {
        for (const slug of slugs) {
          if (omit.includes(`${uiLibrary}/${slug}`)) continue;
          const file = join(
            root,
            uiLibrary,
            "src",
            "components",
            "blocks",
            slug,
            `${slug}.tsx`,
          );
          mkdirSync(dirname(file), { recursive: true });
          writeFileSync(file, "export {};\n");
        }
      }
      return root;
    }

    it("lists every block x UI library, carrying the declared patterns", () => {
      const entries = listRegistryEntries({
        patternIds: ids,
        blocks: blockMeta,
        screens: [],
        packagesDir: fakePackagesWithBlocks(["gamma"]),
      });
      expect(entries).toHaveLength((ids.length + 1) * UI_LIBRARIES.length);
      expect(entries).toContainEqual({
        blockSlug: "gamma",
        patterns: ["alpha"],
        uiLibrary: "antd",
      });
    });

    it("fails naming the block and UI library when one implementation is missing", () => {
      expect(() =>
        listRegistryEntries({
          patternIds: ids,
          blocks: blockMeta,
          screens: [],
          packagesDir: fakePackagesWithBlocks(["gamma"], ["mantine/gamma"]),
        }),
      ).toThrow(/mantine\/gamma/);
    });

    it("fails when a block implementation has no block metadata", () => {
      expect(() =>
        listRegistryEntries({
          patternIds: ids,
          blocks: [],
          screens: [],
          packagesDir: fakePackagesWithBlocks(["stray"]),
        }),
      ).toThrow(/stray/);
    });

    it("fails when a block slug collides with a pattern id", () => {
      expect(() =>
        listRegistryEntries({
          patternIds: ids,
          blocks: [{ slug: "alpha", patterns: [{ id: "beta" }] }],
          screens: [],
          packagesDir: fakePackagesWithBlocks(["alpha"]),
        }),
      ).toThrow(/slug collision: alpha/);
    });
  });
});

describe("screens in the parity gate", () => {
  const dirs: string[] = [];
  afterEach(() => {
    for (const dir of dirs.splice(0)) rmSync(dir, { recursive: true });
  });

  const patternIds = ["alpha"];
  const blockMeta = [{ slug: "gamma", patterns: [{ id: "alpha" }] }];
  const screenMeta = [{ slug: "delta", blocks: ["gamma"] }];

  /** A packages/ tree with one pattern, one block and the given screens, minus `omit`. */
  function fakePackages(screenSlugs: string[], omit: string[] = []): string {
    const root = mkdtempSync(join(tmpdir(), "pb-screens-"));
    dirs.push(root);
    const write = (uiLibrary: string, folder: string[], slug: string) => {
      const file = join(
        root,
        uiLibrary,
        "src",
        "components",
        ...folder,
        slug,
        `${slug}.tsx`,
      );
      mkdirSync(dirname(file), { recursive: true });
      writeFileSync(file, "export {};\n");
    };
    for (const uiLibrary of UI_LIBRARIES) {
      write(uiLibrary, [], "alpha");
      write(uiLibrary, ["blocks"], "gamma");
      for (const slug of screenSlugs) {
        if (!omit.includes(`${uiLibrary}/${slug}`)) {
          write(uiLibrary, ["screens"], slug);
        }
      }
    }
    return root;
  }

  it("lists every screen x UI library, carrying the declared blocks", () => {
    const entries = listRegistryEntries({
      patternIds,
      blocks: blockMeta,
      screens: screenMeta,
      packagesDir: fakePackages(["delta"]),
    });
    expect(entries).toHaveLength(3 * UI_LIBRARIES.length);
    expect(entries).toContainEqual({
      screenSlug: "delta",
      blocks: ["gamma"],
      uiLibrary: "shadcn",
    });
  });

  it("fails naming the screen and UI library when one implementation is missing", () => {
    expect(() =>
      listRegistryEntries({
        patternIds,
        blocks: blockMeta,
        screens: screenMeta,
        packagesDir: fakePackages(["delta"], ["antd/delta"]),
      }),
    ).toThrow(/antd\/delta/);
  });

  it("fails when a screen implementation has no screen metadata", () => {
    expect(() =>
      listRegistryEntries({
        patternIds,
        blocks: blockMeta,
        screens: [],
        packagesDir: fakePackages(["stray"]),
      }),
    ).toThrow(/implementation without screen metadata: \w+\/stray/);
  });

  it("fails when a screen slug collides with a pattern or a block", () => {
    for (const slug of ["alpha", "gamma"]) {
      expect(() =>
        listRegistryEntries({
          patternIds,
          blocks: blockMeta,
          screens: [{ slug, blocks: ["gamma"] }],
          packagesDir: fakePackages([slug]),
        }),
      ).toThrow(new RegExp(`slug collision: ${slug}`));
    }
  });
});

describe("buildRegistry (failure modes)", () => {
  it("fails the build when an entry has no implementation", () => {
    expect(() =>
      buildRegistry([{ patternId: "ghost", uiLibrary: "mantine" }]),
    ).toThrow(/Missing implementation/);
  });
});
