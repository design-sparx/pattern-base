import type { Framework } from "./workbench-params";

/**
 * Where the registry is served. Single source for the base URL and the
 * command form: #70 swaps the URL form for the registry
 * namespace form by editing only `installCommand`.
 */
export const REGISTRY_BASE_URL = "https://pattern-base.netlify.app";

/** The registry item name for one pattern in one UI library. */
export function registryItemName(patternId: string, uiLibrary: Framework) {
  return `${patternId}-${uiLibrary}`;
}

export function installCommand(patternId: string, uiLibrary: Framework) {
  return `npx shadcn@latest add ${REGISTRY_BASE_URL}/r/${registryItemName(patternId, uiLibrary)}.json`;
}

/** Setup notes shown under the command: where files land, and host-app setup. */
export function installNotes(patternId: string, uiLibrary: Framework) {
  if (uiLibrary === "shadcn") {
    return [
      `Files land in components/patternbase/${patternId}/ (per your components.json) and the shadcn primitives it needs are added too.`,
    ];
  }
  const notes = [
    `Files land in src/components/patternbase/${patternId}/ and can be moved anywhere in your project.`,
  ];
  if (uiLibrary === "mantine") {
    notes.push(
      "Mantine needs <MantineProvider> and @mantine/core/styles.css in your app, as in any Mantine setup.",
    );
    if (patternId === "attachments") {
      notes.push("Also import @mantine/dropzone/styles.css.");
    }
  }
  return notes;
}
