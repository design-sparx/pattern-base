import { registrySchema } from "shadcn/schema";

import {
  blocks as blockMetadata,
  screens as screenMetadata,
} from "../../src/data/blocks";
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
  listImplementedScreenSlugs,
  PACKAGES_DIR,
  screenImplementationFile,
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
  /** Screens to publish, with their declared blocks. Defaults to the docs screen metadata. */
  screens?: readonly { slug: string; blocks: readonly string[] }[];
  packagesDir?: string;
}

/**
 * One entry per pattern, block or screen x UI library. The parity gate:
 * throws, naming every gap, when an item lacks an implementation in any UI
 * library, when an implementation has no metadata, or when a slug is used by
 * more than one pattern, block or screen (items would overwrite each other).
 */
export function listRegistryEntries({
  patternIds = patterns.map((p) => p.id),
  blocks = blockMetadata,
  screens = screenMetadata,
  packagesDir = PACKAGES_DIR,
}: RegistryEntryOptions = {}): RegistryItemRequest[] {
  const gaps: string[] = [];
  const entries: RegistryItemRequest[] = [];
  const slugs = [
    ...patternIds,
    ...blocks.map((b) => b.slug),
    ...screens.map((s) => s.slug),
  ];
  for (const slug of new Set(slugs)) {
    if (slugs.indexOf(slug) !== slugs.lastIndexOf(slug)) {
      gaps.push(`  slug collision: ${slug}`);
    }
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

    const implementedScreens = new Set(
      listImplementedScreenSlugs(uiLibrary, packagesDir),
    );
    for (const { slug, blocks: used } of screens) {
      if (implementedScreens.delete(slug)) {
        entries.push({ screenSlug: slug, blocks: used, uiLibrary });
      } else {
        gaps.push(
          `  missing implementation: ${uiLibrary}/${slug} (${screenImplementationFile(uiLibrary, slug, packagesDir)})`,
        );
      }
    }
    for (const slug of implementedScreens) {
      gaps.push(
        `  implementation without screen metadata: ${uiLibrary}/${slug}`,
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

/** Every implementation, published to the registry as `<slug>-<ui library>`. */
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
