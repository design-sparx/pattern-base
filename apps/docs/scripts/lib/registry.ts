import { registrySchema } from "shadcn/schema";

import { blocks as blockMetadata } from "../../src/data/blocks";
import { patterns } from "../../src/data/patterns";
import { REGISTRY_BASE_URL } from "../../src/lib/install-commands";
import {
  buildRegistryItem,
  type RegistryItem,
  type RegistryItemFile,
  type RegistryItemRequest,
} from "./registry-item";
import {
  blockImplementationFile,
  implementationFile,
  listImplementedBlockSlugs,
  listImplementedPatternIds,
  PACKAGES_DIR,
  UI_LIBRARIES,
} from "./sources";

export interface RegistryEntryOptions {
  /** Pattern ids to publish. Defaults to the docs pattern metadata. */
  patternIds?: readonly string[];
  /** Blocks to publish, with their declared patterns. Defaults to the docs block metadata. */
  blocks?: readonly {
    slug: string;
    patterns: readonly { id: string }[];
  }[];
  packagesDir?: string;
}

/**
 * One entry per pattern or block x UI library. The parity gate: throws,
 * naming every gap, when a pattern or block lacks an implementation in any UI
 * library, when an implementation has no metadata, or when a slug is used
 * by both a pattern and a block (items would overwrite each other).
 */
export function listRegistryEntries({
  patternIds = patterns.map((p) => p.id),
  blocks = blockMetadata,
  packagesDir = PACKAGES_DIR,
}: RegistryEntryOptions = {}): RegistryItemRequest[] {
  const gaps: string[] = [];
  const entries: RegistryItemRequest[] = [];
  for (const { slug } of blocks) {
    if (patternIds.includes(slug)) gaps.push(`  slug collision: ${slug}`);
  }
  for (const uiLibrary of UI_LIBRARIES) {
    const implementedBlocks = new Set(
      listImplementedBlockSlugs(uiLibrary, packagesDir),
    );
    for (const { slug, patterns: used } of blocks) {
      if (implementedBlocks.delete(slug)) {
        entries.push({
          blockSlug: slug,
          patterns: used.map((p) => p.id),
          uiLibrary,
        });
      } else {
        gaps.push(
          `  missing implementation: ${uiLibrary}/${slug} (${blockImplementationFile(uiLibrary, slug, packagesDir)})`,
        );
      }
    }
    for (const slug of implementedBlocks) {
      gaps.push(
        `  implementation without block metadata: ${uiLibrary}/${slug}`,
      );
    }

    const implemented = new Set(
      listImplementedPatternIds(uiLibrary, packagesDir),
    );
    for (const patternId of patternIds) {
      if (implemented.delete(patternId)) {
        entries.push({ patternId, uiLibrary });
      } else {
        gaps.push(
          `  missing implementation: ${uiLibrary}/${patternId} (${implementationFile(uiLibrary, patternId, packagesDir)})`,
        );
      }
    }
    for (const patternId of implemented) {
      gaps.push(
        `  implementation without pattern metadata: ${uiLibrary}/${patternId}`,
      );
    }
  }
  if (gaps.length > 0) {
    throw new Error(`Registry parity gap:\n${gaps.join("\n")}`);
  }
  return entries;
}

/** Every implementation, published to the registry as `<pattern>-<ui library>`. */
export const REGISTRY_ENTRIES: readonly RegistryItemRequest[] =
  listRegistryEntries();

export interface BuiltRegistry {
  /** Root `registry.json` content (files carry paths only, no content). */
  index: {
    $schema: "https://ui.shadcn.com/schema/registry.json";
    name: string;
    homepage: string;
    items: (Omit<RegistryItem, "files"> & {
      files: Omit<RegistryItemFile, "content">[];
    })[];
  };
  /** Full items, with file content, to stage on disk for `shadcn build`. */
  items: RegistryItem[];
}

export function buildRegistry(
  entries: readonly RegistryItemRequest[] = REGISTRY_ENTRIES,
): BuiltRegistry {
  const items = entries.map(buildRegistryItem);
  const index = {
    $schema: "https://ui.shadcn.com/schema/registry.json" as const,
    name: "patternbase",
    homepage: REGISTRY_BASE_URL,
    items: items.map((item) => ({
      ...item,
      files: item.files.map(({ path, type, target }) => ({
        path,
        type,
        ...(target ? { target } : {}),
      })),
    })),
  };
  registrySchema.parse(index);
  return { index, items };
}
