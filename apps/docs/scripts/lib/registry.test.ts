// @vitest-environment node
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, posix } from "node:path";
import { registryItemSchema, registrySchema } from "shadcn/schema";
import { afterEach, describe, expect, it } from "vitest";

import { patterns } from "../../src/data/patterns";
import {
  buildRegistry,
  listRegistryEntries,
  REGISTRY_ENTRIES,
} from "./registry";
import { UI_LIBRARIES } from "./sources";

describe("REGISTRY_ENTRIES", () => {
  it("has one entry per pattern in the metadata and UI library", () => {
    expect(REGISTRY_ENTRIES).toHaveLength(
      patterns.length * UI_LIBRARIES.length,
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
      patterns
        .flatMap(({ id }) => UI_LIBRARIES.map((lib) => `${id}-${lib}`))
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
            paths.has(`${resolved}.ts`) || paths.has(`${resolved}.tsx`),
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
      packagesDir: fakePackages(ids),
    });
    expect(entries).toHaveLength(ids.length * UI_LIBRARIES.length);
  });

  it("fails naming the pattern and UI library when one implementation is removed", () => {
    expect(() =>
      listRegistryEntries({
        patternIds: ids,
        packagesDir: fakePackages(ids, ["antd/beta"]),
      }),
    ).toThrow(/antd\/beta/);
  });

  it("names every gap, not just the first", () => {
    expect(() =>
      listRegistryEntries({
        patternIds: ids,
        packagesDir: fakePackages(ids, ["antd/beta", "shadcn/alpha"]),
      }),
    ).toThrow(/antd\/beta[\s\S]*shadcn\/alpha|shadcn\/alpha[\s\S]*antd\/beta/);
  });

  it("fails when an implementation has no pattern metadata", () => {
    expect(() =>
      listRegistryEntries({
        patternIds: ["alpha"],
        packagesDir: fakePackages(["alpha", "stray"]),
      }),
    ).toThrow(/stray/);
  });
});

describe("buildRegistry (failure modes)", () => {
  it("fails the build when an entry has no implementation", () => {
    expect(() =>
      buildRegistry([{ patternId: "ghost", uiLibrary: "mantine" }]),
    ).toThrow(/Missing implementation/);
  });
});
