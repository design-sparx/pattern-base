import type { Framework } from "./workbench-params";

/**
 * Where the registry is served. Single source for the base URL and the
 * command form: #70 swaps the URL form for the registry
 * namespace form by editing only `installCommand`.
 */
export const REGISTRY_BASE_URL = "https://pattern-base.netlify.app";

/**
 * Only shadcn/ui users install through the shadcn CLI. antd and Mantine users
 * copy the files (ADR-0001 addendum): the CLI is never shown to them.
 */
export function usesShadcnCli(uiLibrary: Framework): uiLibrary is "shadcn" {
  return uiLibrary === "shadcn";
}

/** The registry item name for one pattern in one UI library. */
export function registryItemName(patternId: string, uiLibrary: Framework) {
  return `${patternId}-${uiLibrary}`;
}

/** The shadcn CLI install command. shadcn/ui only. */
export function installCommand(patternId: string, uiLibrary: "shadcn") {
  return `npx shadcn@latest add ${REGISTRY_BASE_URL}/r/${registryItemName(patternId, uiLibrary)}.json`;
}

/**
 * Installed code never updates itself (ADR-0001). To pick up a change, re-run
 * the install command with `--diff` to review it, then `--overwrite` to apply.
 * Both flags are `shadcn add` options, so this is shadcn/ui only.
 */
export function updateCommands(patternId: string) {
  const command = installCommand(patternId, "shadcn");
  return {
    review: `${command} --diff`,
    apply: `${command} --overwrite`,
  };
}

/**
 * One npm command for exactly the packages the pattern needs. Each spec is
 * quoted: `^` is an escape character in Windows cmd.
 */
export function dependencyInstallCommand(dependencies: readonly string[]) {
  if (dependencies.length === 0) return undefined;
  return `npm install ${dependencies.map((dep) => `"${dep}"`).join(" ")}`;
}

interface ShownSource {
  files: readonly { name: string; content: string }[];
  dependencies: readonly string[];
}

/** Every file in one block, each under a filename header, to paste in one go. */
export function copyAllText(files: ShownSource["files"]) {
  return files.map((file) => `// ${file.name}\n${file.content}`).join("\n");
}

/**
 * What the Install tab shows antd and Mantine users: no CLI, just copy.
 * A block installs next to the patterns, under `blocks/<slug>/`.
 */
export function copyPasteInstall(
  slug: string,
  shown: ShownSource,
  kind: "pattern" | "block" = "pattern",
) {
  return {
    dependencyCommand: dependencyInstallCommand(shown.dependencies),
    folder: `src/components/patternbase/${kind === "block" ? "blocks/" : ""}${slug}/`,
    copyAll: copyAllText(shown.files),
  };
}

/**
 * How antd and Mantine users pick up a change: read Recent changes, compare the
 * Source tab with their copy, re-copy what changed.
 */
export function copyPasteUpdateGuidance(patternId: string) {
  return `Read Recent changes above. If a change matters to you, compare the files in the Source tab with your copy in src/components/patternbase/${patternId}/ and copy over the files that changed. Copying replaces a file, so commit your own edits first.`;
}

/**
 * Setup notes shown under the install steps: host-app setup. Passing
 * `usedPatterns` (the patterns a block imports) makes these a block's notes.
 */
export function installNotes(
  slug: string,
  uiLibrary: Framework,
  usedPatterns: readonly string[] = [],
) {
  if (uiLibrary === "shadcn") {
    return usedPatterns.length > 0
      ? [
          `Files land in components/patternbase/blocks/${slug}/ (per your components.json). The ${String(usedPatterns.length)} patterns it uses are installed too, reusing any you already have.`,
        ]
      : [
          `Files land in components/patternbase/${slug}/ (per your components.json) and the shadcn primitives it needs are added too.`,
        ];
  }
  if (uiLibrary === "antd") return [];
  const notes = [
    "Mantine needs <MantineProvider> and @mantine/core/styles.css in your app, as in any Mantine setup.",
  ];
  if (slug === "attachments" || usedPatterns.includes("attachments")) {
    notes.push("Also import @mantine/dropzone/styles.css.");
  }
  return notes;
}
