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

/** Where one implementation lives (it may not exist). */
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

/** Pattern ids found on disk for one UI library: one folder per pattern. */
export function listImplementedPatternIds(
  uiLibrary: UiLibrary,
  packagesDir = PACKAGES_DIR,
): string[] {
  return readdirSync(componentsDir(uiLibrary, packagesDir), {
    withFileTypes: true,
  })
    .filter((d) => d.isDirectory() && d.name !== "ui")
    .map((d) => d.name)
    .sort();
}

/** Pattern ids, taken from the Mantine implementations (all libraries have the same set). */
export function listPatternIds(): string[] {
  return listImplementedPatternIds("mantine");
}

/** Reads one implementation's source. Throws when it does not exist. */
export function readImplementationSource(
  uiLibrary: UiLibrary,
  patternId: string,
): string {
  const filePath = implementationFile(uiLibrary, patternId);
  if (!existsSync(filePath)) {
    throw new Error(
      `Missing implementation: ${uiLibrary}/${patternId} (expected ${filePath})`,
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
