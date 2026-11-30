import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

export type UiLibrary = "mantine" | "antd" | "shadcn";

/** Order matches the docs UI (mantine, antd, shadcn). */
export const UI_LIBRARIES: readonly UiLibrary[] = ["mantine", "antd", "shadcn"];

export const ROOT_DIR = join(import.meta.dirname, "..", "..", "..", "..");
export const PACKAGES_DIR = join(ROOT_DIR, "packages");
export const CORE_TYPES_FILE = join(
  PACKAGES_DIR,
  "core",
  "src",
  "types",
  "patterns.ts",
);

function componentsDir(uiLibrary: UiLibrary, packagesDir = PACKAGES_DIR) {
  return join(packagesDir, uiLibrary, "src", "components");
}

/** Folders under `components/` that hold something other than patterns. */
const NON_PATTERN_DIRS = new Set(["ui", "blocks", "screens"]);

/** Where one pattern implementation lives (it may not exist). */
export function implementationFile(
  uiLibrary: UiLibrary,
  patternId: string,
  packagesDir = PACKAGES_DIR,
): string {
  return join(
    componentsDir(uiLibrary, packagesDir),
    patternId,
    `${patternId}.tsx`,
  );
}

/** Where one block implementation lives (it may not exist). */
export function blockImplementationFile(
  uiLibrary: UiLibrary,
  blockSlug: string,
  packagesDir = PACKAGES_DIR,
): string {
  return join(
    componentsDir(uiLibrary, packagesDir),
    "blocks",
    blockSlug,
    `${blockSlug}.tsx`,
  );
}

/** Where one screen implementation lives (it may not exist). */
export function screenImplementationFile(
  uiLibrary: UiLibrary,
  screenSlug: string,
  packagesDir = PACKAGES_DIR,
): string {
  return join(
    componentsDir(uiLibrary, packagesDir),
    "screens",
    screenSlug,
    `${screenSlug}.tsx`,
  );
}

function listDirectories(dir: string): string[] {
  if (!existsSync(dir)) return [];
  return readdirSync(dir, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => d.name)
    .sort();
}

/** Pattern ids found on disk for one UI library: one folder per pattern. */
export function listImplementedPatternIds(
  uiLibrary: UiLibrary,
  packagesDir = PACKAGES_DIR,
): string[] {
  return listDirectories(componentsDir(uiLibrary, packagesDir)).filter(
    (name) => !NON_PATTERN_DIRS.has(name),
  );
}

/** Block slugs found on disk for one UI library: one folder per block. */
export function listImplementedBlockSlugs(
  uiLibrary: UiLibrary,
  packagesDir = PACKAGES_DIR,
): string[] {
  return listDirectories(join(componentsDir(uiLibrary, packagesDir), "blocks"));
}

/** Screen slugs found on disk for one UI library: one folder per screen. */
export function listImplementedScreenSlugs(
  uiLibrary: UiLibrary,
  packagesDir = PACKAGES_DIR,
): string[] {
  return listDirectories(
    join(componentsDir(uiLibrary, packagesDir), "screens"),
  );
}

/** Reads one implementation's source. Throws when it does not exist. */
export function readImplementationSource(
  uiLibrary: UiLibrary,
  id: string,
  kind: "pattern" | "block" | "screen" = "pattern",
): string {
  const filePath = {
    pattern: implementationFile,
    block: blockImplementationFile,
    screen: screenImplementationFile,
  }[kind](uiLibrary, id);
  if (!existsSync(filePath)) {
    throw new Error(
      `Missing implementation: ${uiLibrary}/${id} (expected ${filePath})`,
    );
  }
  return readSource(filePath);
}

export function readCoreTypesSource(): string {
  return readSource(CORE_TYPES_FILE);
}

/** Reads a source file with LF endings, whatever the checkout's autocrlf is. */
function readSource(filePath: string): string {
  return readFileSync(filePath, "utf-8").replace(/\r\n/g, "\n");
}

/** Reads `dependencies`/`peerDependencies`/`devDependencies` of a UI library package. */
export function readPackageDependencyRanges(
  uiLibrary: UiLibrary,
): Record<string, string> {
  const pkg = JSON.parse(
    readFileSync(join(PACKAGES_DIR, uiLibrary, "package.json"), "utf-8"),
  ) as Record<string, Record<string, string> | undefined>;
  return {
    ...pkg.devDependencies,
    ...pkg.peerDependencies,
    ...pkg.dependencies,
  };
}
