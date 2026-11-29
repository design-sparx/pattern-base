import { mkdirSync, renameSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

import type { buildRegistry } from "./registry";
import { renderRegistrySourcesModule } from "./registry-sources";

type Registry = ReturnType<typeof buildRegistry>;

export interface GenerateRegistryOptions extends Registry {
  /** apps/docs: holds .registry-build/, public/r/ and src/data/. */
  docsDir: string;
  /** Runs `shadcn build`, writing static JSON into `outputDir`. */
  runBuild: (args: {
    registryFile: string;
    outputDir: string;
    cwd: string;
  }) => void;
}

/**
 * Stages the item sources, builds into a sibling temp dir, then swaps it over
 * `public/r` and writes the tracked sources module last, so a failed build
 * leaves the previous published output and sources file untouched.
 */
export function generateRegistry({
  docsDir,
  index,
  items,
  runBuild,
}: GenerateRegistryOptions): void {
  const stagingDir = join(docsDir, ".registry-build");
  const registryFile = join(stagingDir, "registry.json");
  const outputDir = join(docsDir, "public", "r");
  const nextOutputDir = join(docsDir, "public", ".r-next");
  const sourcesFile = join(docsDir, "src", "data", "registry-sources.ts");

  rmSync(stagingDir, { recursive: true, force: true });
  rmSync(nextOutputDir, { recursive: true, force: true });
  mkdirSync(stagingDir, { recursive: true });
  for (const item of items) {
    for (const file of item.files) {
      const target = join(stagingDir, file.path);
      mkdirSync(dirname(target), { recursive: true });
      writeFileSync(target, file.content, "utf-8");
    }
  }
  writeFileSync(registryFile, `${JSON.stringify(index, null, 2)}\n`, "utf-8");

  try {
    runBuild({ registryFile, outputDir: nextOutputDir, cwd: stagingDir });
  } catch (error) {
    rmSync(nextOutputDir, { recursive: true, force: true });
    throw error;
  }

  rmSync(outputDir, { recursive: true, force: true });
  renameSync(nextOutputDir, outputDir);
  mkdirSync(dirname(sourcesFile), { recursive: true });
  writeFileSync(sourcesFile, renderRegistrySourcesModule(items), "utf-8");
}
