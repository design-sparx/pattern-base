import { registrySchema } from "shadcn/schema";

import {
  buildRegistryItem,
  type RegistryItem,
  type RegistryItemFile,
  type RegistryItemRequest,
} from "./registry-item";

/**
 * Implementations published to the registry. #64 shipped Citation for shadcn,
 * #65 adds antd and Mantine. #66 widens this list, nothing else changes.
 */
export const REGISTRY_ENTRIES: readonly RegistryItemRequest[] = [
  { patternId: "citation", uiLibrary: "shadcn" },
  { patternId: "citation", uiLibrary: "antd" },
  { patternId: "citation", uiLibrary: "mantine" },
];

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
    homepage: "https://pattern-base.netlify.app",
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
